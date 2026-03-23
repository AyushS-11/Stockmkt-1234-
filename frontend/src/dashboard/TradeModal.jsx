import React, { useEffect, useState } from "react";

function TradeModal({ isOpen, trade, onClose, onSubmit, isSubmitting, errorMessage }) {
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState("");
  const [product, setProduct] = useState("CNC");

  useEffect(() => {
    if (!trade) {
      return;
    }

    setQty(1);
    setPrice(trade.price ? String(trade.price) : "");
    setProduct("CNC");
  }, [trade]);

  if (!isOpen || !trade) {
    return null;
  }

  const sideLabel = trade.side === "BUY" ? "Buy" : "Sell";

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      side: trade.side,
      symbol: trade.symbol,
      qty,
      price,
      product,
    });
  };

  return (
    <div className="trade-modal-backdrop" onClick={onClose}>
      <div
        className="trade-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="trade-modal-header">
          <div>
            <p className="trade-modal-label">{sideLabel} Order</p>
            <h3 className="trade-modal-title">{trade.symbol}</h3>
          </div>
          <button type="button" className="trade-modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form className="trade-form" onSubmit={handleSubmit}>
          <label className="trade-field">
            <span>Product</span>
            <select value={product} onChange={(event) => setProduct(event.target.value)}>
              <option value="CNC">CNC</option>
              <option value="MIS">MIS</option>
            </select>
          </label>

          <label className="trade-field">
            <span>Quantity</span>
            <input
              type="number"
              min="1"
              step="1"
              value={qty}
              onChange={(event) => setQty(event.target.value)}
              required
            />
          </label>

          <label className="trade-field">
            <span>Price</span>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              required
            />
          </label>

          <div className="trade-summary-row">
            <span>Total</span>
            <strong>₹{(Number(qty || 0) * Number(price || 0)).toFixed(2)}</strong>
          </div>

          {errorMessage ? <p className="trade-error">{errorMessage}</p> : null}

          <div className="trade-actions-row">
            <button type="button" className="trade-secondary-btn" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className={trade.side === "BUY" ? "trade-primary-btn buy" : "trade-primary-btn sell"}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Placing..." : `${sideLabel} ${trade.symbol}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TradeModal;
