const express = require("express");
const router = express.Router();
const Watchlist = require("../models/watchlist.model");
const Holding = require("../models/holding.model");
const Position = require("../models/position.model");
const Order = require("../models/order.model");
const User = require("../models/user.model");
const crypto = require("crypto");

function formatPercent(value) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

function buildHoldingMetrics(avg, price) {
  const percent = avg > 0 ? ((price - avg) / avg) * 100 : 0;

  return {
    net: formatPercent(percent),
    day: formatPercent(percent),
    isLoss: price < avg,
  };
}

function normalizeTradePayload(body) {
  return {
    side: String(body.side || "").trim().toUpperCase(),
    symbol: String(body.symbol || "").trim().toUpperCase(),
    product: String(body.product || "CNC").trim().toUpperCase(),
    qty: Number(body.qty),
    price: Number(body.price),
  };
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

router.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

router.post("/signup", async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || "");

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Enter a valid email address" });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ error: "Email is already registered" });
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = hashPassword(password, salt);

    const user = await User.create({
      email,
      passwordHash,
      passwordSalt: salt,
    });

    return res.status(201).json({
      message: "Signup successful",
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: "Failed to create account" });
  }
});

router.get("/watchlist", async (req, res) => {
  try {
    const items = await Watchlist.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: "Failed to load watchlist" });
  }
});

router.get("/holdings", async (req, res) => {
  try {
    const items = await Holding.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: "Failed to load holdings" });
  }
});

router.get("/positions", async (req, res) => {
  try {
    const items = await Position.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: "Failed to load positions" });
  }
});

router.get("/orders", async (req, res) => {
  try {
    const items = await Order.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: "Failed to load orders" });
  }
});

router.post("/trades", async (req, res) => {
  const { side, symbol, product, qty, price } = normalizeTradePayload(req.body);

  if (!["BUY", "SELL"].includes(side)) {
    return res.status(400).json({ error: "side must be BUY or SELL" });
  }

  if (!symbol) {
    return res.status(400).json({ error: "symbol is required" });
  }

  if (!Number.isFinite(qty) || qty <= 0) {
    return res.status(400).json({ error: "qty must be greater than 0" });
  }

  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: "price must be greater than 0" });
  }

  try {
    const existingHolding = await Holding.findOne({ name: symbol });

    if (side === "SELL") {
      if (!existingHolding) {
        return res.status(400).json({ error: `No holdings found for ${symbol}` });
      }

      if (existingHolding.qty < qty) {
        return res.status(400).json({
          error: `Sell quantity exceeds holding quantity for ${symbol}`,
        });
      }
    }

    let updatedHolding = null;

    if (side === "BUY") {
      if (existingHolding) {
        const nextQty = existingHolding.qty + qty;
        const nextAvg =
          (existingHolding.avg * existingHolding.qty + price * qty) / nextQty;
        const metrics = buildHoldingMetrics(nextAvg, price);

        existingHolding.qty = nextQty;
        existingHolding.avg = Number(nextAvg.toFixed(2));
        existingHolding.price = price;
        existingHolding.net = metrics.net;
        existingHolding.day = metrics.day;
        existingHolding.isLoss = metrics.isLoss;

        updatedHolding = await existingHolding.save();
      } else {
        const metrics = buildHoldingMetrics(price, price);
        updatedHolding = await Holding.create({
          name: symbol,
          qty,
          avg: price,
          price,
          net: metrics.net,
          day: metrics.day,
          isLoss: metrics.isLoss,
        });
      }
    } else {
      const nextQty = existingHolding.qty - qty;

      if (nextQty === 0) {
        await Holding.deleteOne({ _id: existingHolding._id });
      } else {
        const metrics = buildHoldingMetrics(existingHolding.avg, price);
        existingHolding.qty = nextQty;
        existingHolding.price = price;
        existingHolding.net = metrics.net;
        existingHolding.day = metrics.day;
        existingHolding.isLoss = metrics.isLoss;

        updatedHolding = await existingHolding.save();
      }
    }

    const total = Number((qty * price).toFixed(2));

    const [position, order] = await Promise.all([
      Position.create({
        side,
        product,
        name: symbol,
        qty,
        avg: price,
        price,
        net: "+0.00%",
        day: "+0.00%",
        isLoss: false,
      }),
      Order.create({
        symbol,
        side,
        product,
        qty,
        price,
        total,
        status: "COMPLETE",
      }),
    ]);

    return res.status(201).json({
      message: `${side} order placed successfully`,
      holding: updatedHolding,
      position,
      order,
    });
  } catch (error) {
    return res.status(500).json({ error: "Failed to execute trade" });
  }
});

module.exports = router;
