import { useCart } from "../context/CartContext";
import styles from "../styles/CartItem.module.css";

export default function CartItem({ item }) {
  const { removeFromCart, changeQuantity } = useCart();

  return (
    <li className={styles.item}>
      <div className={styles.info}>
        {item.name} - {item.price.toLocaleString()}đ x {item.quantity}
      </div>
      <div className={styles.actions}>

        <button onClick={() => changeQuantity(item.id, 1)}>+</button>
        <button onClick={() => changeQuantity(item.id, -1)}>-</button>
        <button onClick={() => removeFromCart(item.id)}>Xóa</button>
      </div>
    </li>
  );
}
