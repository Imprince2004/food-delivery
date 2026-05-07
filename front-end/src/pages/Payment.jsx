import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Payment() {
  const { state } = useLocation();
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [method, setMethod] = useState("upi");
  const [qrGenerated, setQrGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // Priority: Setup a local sync of the order if state is available 
    // while we wait for the network fetch
    const fetchOrder = async () => {
      const authToken = token || localStorage.getItem('token');
      if (state?.orderId && authToken) {
        try {
          const res = await fetch(`http://localhost:5000/orders/${state.orderId}`, {
            headers: { "Authorization": `Bearer ${authToken}` }
          });
          if (res.ok) {
            const data = await res.json();
            setOrder(data);
          }
        } catch (err) {
          console.error("Payment sidebar fetch failed:", err);
        }
      }
    };

    fetchOrder();
  }, [state, token]);

  if (!state || !state.orderId) {
    return (
      <div className="container payment-error">
        <h2>Invalid Session</h2>
        <p>Please checkout from your cart to complete the payment.</p>
        <button className="btn-primary" onClick={() => navigate('/cart')}>Go to Cart</button>
      </div>
    );
  }

  // Determine display values (Prefer order from DB, fallback to navigation state/user)
  const displayName = order?.customerName || state?.customerName || user?.name;
  const displayAddress = order?.address || state?.address || "Address details loading...";
  const displayItems = order?.items || state?.items || [];

  const handlePayment = async () => {
    setLoading(true);
    const authToken = token || localStorage.getItem('token');
    
    if (method === 'cod') {
      navigate(`/order/${state.orderId}`, { state: { method: 'COD' } });
      return;
    }

    const res = await fetch(`http://localhost:5000/orders/${state.orderId}/pay`, {
      method: "PUT",
      headers: { "Authorization": `Bearer ${authToken}` }
    });

    if (res.ok) {
      navigate(`/order/${state.orderId}`, { state: { method: method.toUpperCase() } });
    }
    setLoading(false);
  };

  return (
    <div className="payment-page-v2 animate-fade">
      <div className="container payment-layout">
        
        {/* Left: Payment Method Selection */}
        <div className="payment-methods-section">
          <div className="payment-method-header">
            <h2>Select Payment Method</h2>
          </div>

          <div className="upi-section">
            <div className={`upi-header row-between ${method === 'upi' ? 'active-header' : ''}`} onClick={() => setMethod('upi')}>
               <div className="row-gap-1">
                 <span className="method-icon">📱</span>
                 <div className="method-text">
                   <strong>UPI</strong>
                   <p>Scan QR to pay with any app</p>
                 </div>
               </div>
               <input type="radio" checked={method === 'upi'} readOnly />
            </div>

            {method === 'upi' && (
              <div className="qr-container animate-fade">
                <p>Use any UPI app on your phone to scan and pay</p>
                <div className="upi-apps-icons">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" />
                  <img src="https://phonepe.com/en/assets/images/logo.svg" alt="PhonePe" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo_%28standalone%29.svg" alt="Paytm" />
                  <span className="it-others">or others</span>
                </div>
                
                <div className="qr-placeholder">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=FlavorFleet" alt="QR" />
                  {!qrGenerated && (
                    <button className="btn-generate-qr" onClick={() => setQrGenerated(true)}>
                      Generate QR
                    </button>
                  )}
                  {qrGenerated && <div className="qr-overlay-success">✅ Scan Now</div>}
                </div>
              </div>
            )}

            <div className="divider-h"></div>

            <div className="other-methods">
              <div className={`method-row ${method === 'card' ? 'active' : ''}`} onClick={() => setMethod('card')}>
                 <span className="method-icon">💳</span>
                 <strong>Credit or Debit Card</strong>
                 <input type="radio" checked={method === 'card'} readOnly />
              </div>
              <div className={`method-row ${method === 'cod' ? 'active' : ''}`} onClick={() => setMethod('cod')}>
                 <span className="method-icon">💵</span>
                 <strong>Cash on Delivery</strong>
                 <input type="radio" checked={method === 'cod'} readOnly />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Sticky Sidebar Summary */}
        <div className="order-sidebar">
          <div className="sidebar-card">
            <h4>Delivery Address</h4>
            <div className="address-preview">
              <p><strong>{displayName}</strong></p>
              <p>{displayAddress}</p>
            </div>
          </div>

          <div className="sidebar-card">
            <h4>My Cart ({displayItems.length || '...'}) Items</h4>
            <div className="cart-mini-summary">
              {displayItems.map((item, idx) => (
                <div key={idx} className="cart-mini-item">
                  <span>{item.quantity} x {item.name}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="divider-h"></div>
              <div className="cart-mini-item total-row">
                <strong>Total Amount</strong>
                <strong>₹{state.total}</strong>
              </div>
            </div>
          </div>

          <button 
            className="btn-pay-now btn-primary" 
            disabled={(method === 'upi' && !qrGenerated) || loading}
            onClick={handlePayment}
          >
            {loading ? "Processing..." : `Pay ₹${state.total}`}
          </button>
        </div>

      </div>
    </div>
  );
}
