import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/ProductItem.module.css";
import { useCart } from "../context/CartContext";

const ProductItem = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.title} className={styles.image} />
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>${product.price}</p>

      <div className={styles.actions}>
        <Link to={`/products/${product.id}`} className={styles.button}>
          View Details
        </Link>
        <button onClick={handleAddToCart} className={styles.cartButton}>
          🛒
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
