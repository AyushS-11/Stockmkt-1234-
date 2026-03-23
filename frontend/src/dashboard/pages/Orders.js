import React from "react";

function Orders({ orders }) {
  if (!orders.length) {
    return (
      <div className="orders-container">
        <div className="orders-empty">
          <p className="orders-empty-text">You haven't placed any orders yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="positions-container">
      <h5 className="positions-title">Orders ({orders.length})</h5>
      <div className="positions-table-wrapper">
        <table className="positions-table">
          <thead>
            <tr>
              <th>Side</th>
              <th>Symbol</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className={(order.side || order.mode) === "BUY" ? "positive" : "negative"}>
                  {order.side || order.mode || "BUY"}
                </td>
                <td>{order.symbol || order.name}</td>
                <td>{order.product}</td>
                <td>{order.qty}</td>
                <td>{Number(order.price || 0).toFixed(2)}</td>
                <td>{Number(order.total || Number(order.qty || 0) * Number(order.price || 0)).toFixed(2)}</td>
                <td>{order.status || "COMPLETE"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
