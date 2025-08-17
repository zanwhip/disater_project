import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import styles from '../styles/ProductDetail.module.css';

export default function ProductDetail() {
  const { id } = useParams();
  const descriptionRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    descriptionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className={styles.container}>
      <img
        src={`https://fakestoreapi.com/img/${id}.jpg`}
        alt={`Product ${id}`}
        className={styles.image}
      />
      <h1 className={styles.title}>Product #{id}</h1>
      <p ref={descriptionRef} className={styles.description}>
        This is a detailed description of product #{id}. It includes great features, excellent quality, and amazing value for your money. Perfect for daily use or gifting.
      </p>
      <div className={styles.price}>$ {(10 + Number(id) * 2).toFixed(2)}</div>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>
    </div>
  );
}
