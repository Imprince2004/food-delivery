import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";

export default function Order() {
  const { id } = useParams();
  const { state } = useLocation();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:5000/orders/${id}`, {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setOrder(data);
      })
      .catch(err => console.error("Invoice generation failed:", err));
  }, [id]);

  if (!order) return <div className="loading">Generating your invoice...</div>;

  return (
    <div className="container order-success-page animate-fade">
      <div className="order-layout">
        
        {/* Tracking Map Simulation */}
        <div className="tracking-section glass">
          <div className="tracking-header">
            <h3>Live Tracking</h3>
            <span className="status-live">● Live</span>
          </div>
          <div className="map-simulation">
            <div className="map-bg"></div>
            <div className="courier-path"></div>
            <div className="courier-icon">🛵</div>
            <div className="destination-icon">📍</div>
          </div>
          <div className="tracking-info">
            <p>Arriving in <strong>18 mins</strong></p>
            <small>Your FlavorFleet partner is at the restaurant.</small>
          </div>
        </div>

        {/* Professional Invoice */}
        <div className="invoice-section glass">
          <div className="invoice-header">
            <div className="brand-invoice">
              <img src="/logo.png" alt="Logo" />
              <span>FlavorFleet</span>
            </div>
            <div className="invoice-id">
              <p>Invoice #: <strong>{order.invoiceId}</strong></p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="invoice-details">
            <div className="detail-group">
              <label>Delivery To</label>
              <p><strong>{order.customerName}</strong></p>
              <p>{order.address}</p>
            </div>
            <div className="detail-group">
              <label>Payment Mode</label>
              <p>{state?.method || "Digital Payment"}</p>
            </div>
          </div>

          <div className="invoice-items">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="invoice-total-section">
            <div className="row"><span>Subtotal</span><span>₹{order.total}</span></div>
            <div className="row"><span>Delivery Fee</span><span>₹40</span></div>
            <div className="row"><span>Tax (GST 5%)</span><span>₹{(order.total * 0.05).toFixed(2)}</span></div>
            <div className="row final"><span>Total Amount</span><span>₹{(order.total + 40 + order.total * 0.05).toFixed(2)}</span></div>
          </div>

          <div className="invoice-footer">
            <button className="btn-print" onClick={() => window.print()}>🖨️ Print Receipt</button>
            <p>Thank you for choosing FlavorFleet!</p>
          </div>
        </div>

      </div>
    </div>
  );
}
