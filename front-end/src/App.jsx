import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Payment from "./pages/Payment";
import "./App.css";

// Protected Route Component with Defensive Parsing
const ProtectedRoute = ({ children, role }) => {
  let user = null;
  try {
    const saved = localStorage.getItem('user');
    user = saved ? JSON.parse(saved) : null;
  } catch (e) {
    console.error("Auth parsing error", e);
    localStorage.removeItem('user');
  }

  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const itemId = item._id || item.id;
    const existing = cart.find((food) => (food._id === itemId || food.id === itemId));
    if (existing) {
      setCart(
        cart.map((food) =>
          (food._id === itemId || food.id === itemId) ? { ...food, quantity: food.quantity + 1 } : food
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1, id: itemId }]);
    }
  };

  const increaseQty = (id) =>
    setCart(
      cart.map((item) =>
        (item.id === id || item._id === id) ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

  const decreaseQty = (id) =>
    setCart(
      cart
        .map((item) =>
          (item.id === id || item._id === id) ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );

  const removeFromCart = (id) =>
    setCart(cart.filter((item) => (item.id !== id && item._id !== id)));

  const clearCart = () => setCart([]);

  return (
    <AuthProvider>
      <div className="App">
        <Navbar cartCount={cart.reduce((sum, i) => sum + (i.quantity || 0), 0)} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />
            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  increaseQty={increaseQty}
                  decreaseQty={decreaseQty}
                  removeFromCart={removeFromCart}
                />
              }
            />
            <Route path="/payment" element={<Payment />} />
            <Route path="/order/:id" element={<ProtectedRoute><Order /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            {/* Catch all redirect */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </AuthProvider>
  );
}
