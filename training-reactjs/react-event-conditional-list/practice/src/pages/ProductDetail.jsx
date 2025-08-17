import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetcher } from "../utils/fetcher";
import { Url } from "../utils/url";
import { API_PATHS } from "../constants/api";
import { useCart } from "../context/CartContext";
import styles from "../styles/ProductDetail.module.css";
import { toast } from "react-toastify";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      const url = Url(API_PATHS.PRODUCT_DETAIL(id));
      fetcher(url)
        .then(setProduct)
        .catch((err) => {
          toast.error(`${ERROR_MESSAGES.FETCH_ERROR}: ${err?.message || "Unknown error"}`);
        });
    }
  }, [id]);

  if (!product)
    return <p style={{ textAlign: "center" }}>Loading product...</p>;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src={product.image} alt={product.title} className={styles.image} />
        <div className={styles.info}>
          <h2 className={styles.title}>{product.title}</h2>
          <p className={styles.price}>
            <strong>Price:</strong> ${product.price}
          </p>
          <p className={styles.description}>{product.description}</p>
          <button className={styles.button} onClick={() => addToCart(product)}>
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
