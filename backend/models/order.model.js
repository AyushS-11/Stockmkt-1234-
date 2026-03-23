const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true },
    side: { type: String, enum: ["BUY", "SELL"], required: true },
    product: { type: String, default: "CNC" },
    qty: { type: Number, required: true },
    price: { type: Number, required: true },
    total: { type: Number, required: true },
    status: { type: String, default: "COMPLETE" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
