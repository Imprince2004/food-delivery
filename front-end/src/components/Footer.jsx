import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-v2">
      <div className="footer-top-accent"></div>
      <div className="container-full footer-content">
        <div className="footer-main-grid">
          {/* Brand Section */}
          <div className="footer-brand-section">
            <Link to="/" className="f-logo">
              <img src="/logo.png" alt="FlavorFleet" />
              <span className="f-brand-text">Flavor<span>Fleet</span></span>
            </Link>
            <p className="f-tagline">
              Elevating the way you dine. We bring curated culinary experiences from the city's best kitchens straight to your doorstep.
            </p>
            <div className="app-download-badges">
              <div className="app-badge glass">
                <span className="badge-icon">🍎</span>
                <div className="badge-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </div>
              </div>
              <div className="app-badge glass">
                <span className="badge-icon">🤖</span>
                <div className="badge-text">
                  <small>Get it on</small>
                  <strong>Google Play</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          <div className="footer-links-group">
            <div className="f-link-col">
              <h4>Discover</h4>
              <Link to="/#explore">Trending Now</Link>
              <Link to="/#explore">New on Fleet</Link>
              <Link to="/#explore">Healthy Choice</Link>
              <Link to="/#explore">Corporate Office</Link>
            </div>
            <div className="f-link-col">
              <h4>Our Service</h4>
              <Link to="/">Help & Support</Link>
              <Link to="/">Partner with Us</Link>
              <Link to="/">Ride with Us</Link>
              <Link to="/">Fleet for Business</Link>
            </div>
            <div className="f-link-col">
              <h4>Experience</h4>
              <Link to="/login">Account</Link>
              <Link to="/cart">Plate Summary</Link>
              <Link to="/admin">Admin Hub</Link>
              <Link to="/signup">Join the Fleet</Link>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="f-newsletter">
            <h4>Stay Flavorful</h4>
            <p>Join 50,000+ foodies getting weekly secret deals.</p>
            <form className="f-news-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Your gourmet email" required />
              <button type="submit">Subscribe</button>
            </form>
            <div className="f-socials">
              <a href="#" className="f-social-btn">Instagram</a>
              <a href="#" className="f-social-btn">Twitter</a>
              <a href="#" className="f-social-btn">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-legal-bar">
          <div className="f-legal-info">
            <p>&copy; 2026 FlavorFleet Inc. All flavors reserved.</p>
            <div className="f-legal-links">
              <Link to="/">Privacy</Link>
              <Link to="/">Terms</Link>
              <Link to="/">Cookies</Link>
            </div>
          </div>
          <button className="back-to-top" onClick={scrollToTop}>
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
