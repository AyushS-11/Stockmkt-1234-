import React, { useMemo, useState } from "react";

function Watchlist({ stocks, onTrade, isLoading }) {
  const [hoveredStock, setHoveredStock] = useState(null);

  const marketStats = useMemo(() => {
    return stocks.reduce(
      (accumulator, stock) => {
        if (stock.isDown) {
          accumulator.losers += 1;
        } else {
          accumulator.gainers += 1;
        }

        return accumulator;
      },
      { gainers: 0, losers: 0 }
    );
  }, [stocks]);

  return (
    <div className="watchlist">
      <div className="market-indices">
        <div className="index">
          <span className="index-name">Watchlist</span>
          <span className="index-value">{stocks.length}</span>
          <span className="index-change">
            {marketStats.gainers} up / {marketStats.losers} down
          </span>
        </div>
        <div className="index">
          <span className="index-name">Status</span>
          <span className="index-value">{isLoading ? "Syncing" : "Live"}</span>
          <span className="index-change">Mongo-backed dashboard</span>
        </div>
      </div>

      <div className="search-box">
        <input type="text" placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx" />
        <span className="search-count">{stocks.length} / 50</span>
      </div>

      <div className="stock-list">
        {!stocks.length && !isLoading ? (
          <div className="empty-state">No watchlist stocks found.</div>
        ) : null}

        {stocks.map((stock, index) => (
          <div
            key={stock._id || stock.name}
            className="stock-item"
            onMouseEnter={() => setHoveredStock(index)}
            onMouseLeave={() => setHoveredStock(null)}
          >
            <span className={`stock-name ${stock.isDown ? "negative" : "positive"}`}>
              {stock.name}
            </span>

            {hoveredStock === index ? (
              <div className="stock-actions">
                <button type="button" className="btn-buy" onClick={() => onTrade("BUY", stock)}>
                  B
                </button>
                <button type="button" className="btn-sell" onClick={() => onTrade("SELL", stock)}>
                  S
                </button>
                <button type="button" className="btn-chart">
                  📊
                </button>
                <button type="button" className="btn-percent">
                  %
                </button>
                <button type="button" className="btn-delete">
                  🗑️
                </button>
              </div>
            ) : (
              <>
                <span className={`stock-change ${stock.isDown ? "negative" : "positive"}`}>
                  <span style={{ marginRight: "3px" }}>{stock.isDown ? "▼" : "▲"}</span>
                  {stock.percent}
                </span>
                <span className="stock-price">{Number(stock.price || 0).toFixed(2)}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Watchlist;
