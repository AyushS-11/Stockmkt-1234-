import React from "react";

function Holdings({ holdings }) {
  return (
    <div className="holdings-container">
      <h5 className="holdings-title">Holdings ({holdings.length})</h5>
      <div className="holdings-table-wrapper">
        <table className="holdings-table">
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((stock) => {
              const currentValue = Number(stock.price || 0) * Number(stock.qty || 0);
              const pnl = currentValue - Number(stock.avg || 0) * Number(stock.qty || 0);

              return (
                <tr key={stock._id || stock.name}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{Number(stock.avg || 0).toFixed(2)}</td>
                  <td>{Number(stock.price || 0).toFixed(2)}</td>
                  <td>{currentValue.toFixed(2)}</td>
                  <td className={pnl >= 0 ? "positive" : "negative"}>
                    {pnl >= 0 ? "+" : ""}
                    {pnl.toFixed(2)}
                  </td>
                  <td className={String(stock.net || "").includes("+") ? "positive" : "negative"}>
                    {stock.net || "0.00%"}
                  </td>
                  <td className={String(stock.day || "").includes("+") ? "positive" : "negative"}>
                    {stock.day || "0.00%"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!holdings.length ? (
        <p className="table-empty-text">No holdings yet. Place a buy order from the watchlist.</p>
      ) : null}
    </div>
  );
}

export default Holdings;
