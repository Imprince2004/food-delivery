import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  setOrderInfo,
}) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleProceedToPayment = async () => {
    if (!user) {
      alert("Please login to proceed with the order!");
      navigate("/login");
      return;
    }
    if (cart.length === 0) {
      alert("Please order at least one item!");
      return;
    }
    if (!name || !address) {
      alert("Please enter your name and address!");
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          items: cart,
          total,
          address,
          customerName: name
        })
      });

      if (res.ok) {
        const orderData = await res.json();
        // Pass a snapshot of data for instant UI fallback on the next page
        navigate("/payment", { 
          state: { 
            orderId: orderData._id, 
            total,
            items: cart,
            address,
            customerName: name
          } 
        });
        clearCart();
      } else {
        alert("Failed to create order. Please try again.");
      }
    } catch (err) {
      console.error("Order creation failed:", err);
    }
  };

  return (
    <div className="cart animate-fade">
      <h2>Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p className="empty">Your cart is empty! 🍽️</p>
          <button onClick={() => navigate("/")}>Go Back to Home</button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item._id || item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="price">₹{item.price} × {item.quantity}</p>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => decreaseQty(item._id || item.id)}>-</button>
                  <span className="qty">{item.quantity}</span>
                  <button onClick={() => increaseQty(item._id || item.id)}>+</button>
                  <button className="remove-btn" onClick={() => removeFromCart(item._id || item.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout">
            <div className="order-total">
               <span>Total Amount:</span>
               <h3>₹{total}</h3>
            </div>
            
            <div className="checkout-form">
              <h4>Delivery Details</h4>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Delivery Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <button className="confirm-btn" onClick={handleProceedToPayment}>Proceed to Payment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


