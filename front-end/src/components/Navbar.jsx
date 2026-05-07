import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ cartCount }) {
  const { user, logout } = useAuth();

  return (
    <header className="navbar glass">
      <div className="container nav-wrapper">
        <Link to="/" className="brand">
          <img src="/logo.png" alt="FlavorFleet" className="brand-logo" />
          <span className="brand-text">Flavor<span>Fleet</span></span>
        </Link>
        
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/#explore">Menu</Link>
          <Link to="/#about">About</Link>
        </nav>

        <div className="nav-actions">
          {user ? (
            <div className="user-profile">
              {user.role === 'admin' && <Link to="/admin" className="admin-badge">Admin</Link>}
              <span className="user-name">Hi, {user.name.split(' ')[0]}</span>
              <Link to="/cart" className="cart-link">
                <span className="icon">🛒</span>
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </Link>
              <button className="btn-logout" onClick={logout}>Logout</button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="login-link">Login</Link>
              <Link to="/signup" className="btn-signup">Sign Up</Link>
              <Link to="/cart" className="cart-link">
                <span className="icon">🛒</span>
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
