import React, { useMemo, useState } from "react";
import TradingViewChart from "./TradingViewChart";

function Summary({ holdings }) {
  const [selectedSymbol, setSelectedSymbol] = useState("RELIANCE");

  const portfolio = useMemo(() => {
    return holdings.reduce(
      (accumulator, holding) => {
        const investment = Number(holding.avg || 0) * Number(holding.qty || 0);
        const currentValue = Number(holding.price || 0) * Number(holding.qty || 0);

        accumulator.investment += investment;
        accumulator.currentValue += currentValue;
        return accumulator;
      },
      { investment: 0, currentValue: 0 }
    );
  }, [holdings]);

  const pnl = portfolio.currentValue - portfolio.investment;
  const pnlPercent = portfolio.investment ? (pnl / portfolio.investment) * 100 : 0;

  return (
    <div className="summary">
      <h2 className="greeting">Hi, User!</h2>

      <div className="section">
        <h3><i className="fa fa-circle-o"></i> Equity</h3>
        <div className="equity-grid">
          <div className="metric">
            <span className="metric-value">{portfolio.currentValue.toFixed(2)}</span>
            <span className="metric-label">Current value</span>
          </div>
          <div className="metric">
            <span className="metric-label">Investment</span>
            <span className="metric-value">{portfolio.investment.toFixed(2)}</span>
          </div>
          <div className="metric">
            <span className="metric-label">Open holdings</span>
            <span className="metric-value">{holdings.length}</span>
          </div>
        </div>
      </div>

      <div className="section">
        <h3><i className="fa fa-briefcase"></i> Holdings ({holdings.length})</h3>
        <div className="holdings-summary">
          <div className="pnl">
            <span className={pnl >= 0 ? "pnl-value positive" : "pnl-value negative"}>
              {pnl.toFixed(2)}
            </span>
            <span className="pnl-label">P&amp;L</span>
            <span className={pnl >= 0 ? "pnl-percent positive" : "pnl-percent negative"}>
              {pnl >= 0 ? "+" : ""}
              {pnlPercent.toFixed(2)}%
            </span>
          </div>
          <div className="holdings-details">
            <div className="detail">
              <span className="detail-label">Current Value</span>
              <span className="detail-value">{portfolio.currentValue.toFixed(2)}</span>
            </div>
            <div className="detail">
              <span className="detail-label">Investment</span>
              <span className="detail-value">{portfolio.investment.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section chart-section">
        <div className="chart-toolbar">
          <div>
            <h3>Market Chart</h3>
            <p className="chart-subtitle">
              Responsive TradingView Advanced Chart embedded into the dashboard.
            </p>
          </div>
          <div className="chart-symbols">
            {["RELIANCE", "TCS", "INFY"].map((symbol) => (
              <button
                key={symbol}
                type="button"
                className={selectedSymbol === symbol ? "symbol-chip active" : "symbol-chip"}
                onClick={() => setSelectedSymbol(symbol)}
              >
                {symbol}
              </button>
            ))}
          </div>
        </div>
        <TradingViewChart symbol={selectedSymbol} />
      </div>
    </div>
  );
}

export default Summary;
