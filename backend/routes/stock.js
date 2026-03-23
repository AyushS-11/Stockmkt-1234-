const express = require("express");
const axios = require("axios");

const router = express.Router();

// Example using Alpha Vantage API
router.get("/:symbol", async (req, res) => {
  const symbol = req.params.symbol;

  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query`,
      {
        params: {
          function: "OVERVIEW",
          symbol: symbol,
          apikey: process.env.API_KEY
        }
      }
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stock data" });
  }
});

module.exports = router;