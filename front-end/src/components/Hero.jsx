import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-wrapper animate-fade">
        <div className="hero-content">
          <span className="hero-badge">🚀 Faster than your hunger</span>
          <h1>Crave it? <span>Fleet it.</span> Delivered in Minutes.</h1>
          <p>Discover the best food from over 1,000 top-rated local restaurants. Your favorite flavors are just a click away.</p>
          
          <div className="hero-search glass">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search for sushi, pizza, burgers..." />
            <button className="btn-primary">Search</button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">50k+</span>
              <span className="stat-label">Daily Orders</span>
            </div>
            <div className="stat">
              <span className="stat-value">4.8★</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" alt="Delicious Food" />
          <div className="floating-card glass top-right">
            <span>⭐</span> 4.9 (2k+ Reviews)
          </div>
          <div className="floating-card glass bottom-left">
            <span>🔥</span> Fast Delivery
          </div>
        </div>
      </div>
    </section>
  );
}
