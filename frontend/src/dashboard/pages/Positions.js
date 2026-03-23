import React from "react";

function Positions({ positions }) {
  return (
    <div className="positions-container">
      <h5 className="positions-title">Positions ({positions.length})</h5>
      <div className="positions-table-wrapper">
        <table className="positions-table">
          <thead>
            <tr>
              <th>Side</th>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty</th>
              <th>Avg</th>
              <th>LTP</th>
              <th>P&amp;L</th>
              <th>Chg</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos) => {
              const pnl = (Number(pos.price || 0) - Number(pos.avg || 0)) * Number(pos.qty || 0);

              return (
                <tr key={pos._id || `${pos.name}-${pos.createdAt}`}>
                  <td className={pos.side === "BUY" ? "positive" : "negative"}>{pos.side || "BUY"}</td>
                  <td>{pos.product}</td>
                  <td><strong>{pos.name}</strong></td>
                  <td>{pos.qty}</td>
                  <td>{Number(pos.avg || 0).toFixed(2)}</td>
                  <td>{Number(pos.price || 0).toFixed(2)}</td>
                  <td className={pnl >= 0 ? "positive" : "negative"}>
                    {pnl >= 0 ? "+" : ""}
                    {pnl.toFixed(2)}
                  </td>
                  <td className={String(pos.day || "").includes("+") ? "positive" : "negative"}>
                    {pos.day || "0.00%"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!positions.length ? (
        <p className="table-empty-text">No positions yet. Your executed trades will show here.</p>
      ) : null}
    </div>
  );
}

export default Positions;
