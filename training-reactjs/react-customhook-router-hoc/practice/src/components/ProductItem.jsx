import { memo } from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/ProductItem.module.css';

function ProductItem({ product }) {
  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <img src={product.image} alt={product.title} className={styles.image} />
      <h2 className={styles.title}>{product.title}</h2>
    </Link>
  );
}

export default memo(ProductItem);
