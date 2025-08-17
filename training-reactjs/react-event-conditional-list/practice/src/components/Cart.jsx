import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import styles from "../styles/Cart.module.css";

export default function Cart() {
  const { cartItems, clearCart } = useCart();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={styles.container}>
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p className={styles.empty}>No items in cart.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <p className={styles.total}>Tổng tiền: {total.toLocaleString()}đ</p>
          <button className={styles.checkoutButton} onClick={clearCart}>Payment</button>
        </>
      )}
    </div>
  );
}
