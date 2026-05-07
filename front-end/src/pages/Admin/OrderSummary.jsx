import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function OrderSummary() {
  const [orders, setOrders] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    fetch("http://localhost:5000/admin/orders", {
      headers: { "Authorization": `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setOrders(data));
  }, []);

  return (
    <div className="order-summary-admin">
      <h2>All Invoices & Orders</h2>
      <div className="food-list-table glass">
        <table>
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o._id}>
                <td><strong>{o.invoiceId}</strong></td>
                <td>{o.customerName}<br/><small>{o.address}</small></td>
                <td>₹{o.total}</td>
                <td><span className={`status-badge ${o.paymentStatus}`}>{o.paymentStatus}</span></td>
                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
