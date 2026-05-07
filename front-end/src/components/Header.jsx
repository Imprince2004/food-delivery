export default function Header({ cartCount, onCartClick }) {
  return (
    <header style={styles.header}>
      <h1>🍔 Foodie Express</h1>
      <button onClick={onCartClick} style={styles.cartBtn}>
        🛒 Cart ({cartCount})
      </button>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#ff4d4d",
    color: "white",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: "bold",
  },
  cartBtn: {
    backgroundColor: "white",
    color: "#ff4d4d",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
