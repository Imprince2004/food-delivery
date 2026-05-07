import { useState, useEffect } from "react";
import FoodItem from "../components/FoodItem";
import Hero from "../components/Hero";

export default function Home({ addToCart }) {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5000/foods")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = ["All", "Pizza", "Burger", "Japanese", "Indian", "Healthy", "Dessert", "Beverage"];
  const filteredFoods = category === "All" ? foods : foods.filter(f => f.category === category);

  if (loading) return <div className="loading">Loading deliciousness...</div>;

  return (
    <div className="home-page">
      <Hero />
      
      <section className="container categories-section" id="explore">
        <h2 className="section-title">Explore by <span>Category</span></h2>
        <div className="category-list">
          {categories.map(c => (
            <button 
              key={c} 
              className={`category-item ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="container menu-section">
        <div className="menu-header">
          <h2 className="section-title">Popular Items 🔥</h2>
          <p className="section-subtitle">Hand-picked flavors just for you</p>
        </div>
        
        <div className="food-grid animate-fade">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <FoodItem key={food._id} food={food} addToCart={addToCart} />
            ))
          ) : (
            <p className="no-items">No items found in this category.</p>
          )}
        </div>
      </section>
    </div>
  );
}

