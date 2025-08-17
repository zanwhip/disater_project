import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  const { cartItems } = useCart();

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link to="/">🛍️ Shop</Link>
      </div>
      <div className={styles.links}>
        <Link to="/">HOME</Link>
        <Link to="/cart">CART ({totalQuantity})</Link>
      </div>
    </nav>
  );
}
