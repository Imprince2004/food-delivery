export default function FoodItem({ food, addToCart }) {
  return (
    <div className="food-card animate-fade">
      <div className="food-image-wrapper">
        <img src={food.image} alt={food.name} className="food-image" />
        <span className="food-category-label">{food.category}</span>
      </div>
      <div className="food-info">
        <div className="food-title-row">
          <h3>{food.name}</h3>
          <span className="food-price">₹{food.price}</span>
        </div>
        <p className="food-desc">{food.description || "Fresh and delicious meal prepared with the finest ingredients."}</p>
        <button 
          className="add-to-cart-btn" 
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(food);
          }}
        >
          <span className="plus">+</span> Add to Plate
        </button>
      </div>
    </div>
  );
}
