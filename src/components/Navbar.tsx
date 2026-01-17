import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <div style={styles.logo}>ShopLite</div>

        <div style={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart ({cart.length})</Link>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    padding: "1rem 2rem",
    backgroundColor: "#111827",
    color: "white"
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "2rem"
  },
  logo: {
    fontSize: "1.3rem",
    fontWeight: "bold"
  },
  links: {
    display: "flex",
    gap: "1.5rem",
    fontSize: "1rem"
  }
};

export default Navbar;
