import React, { useEffect, useState } from "react";
import { fetcher } from "../utils/fetcher";
import { Url } from "../utils/url";
import { API_PATHS } from "../constants/api";
import ProductItem from "./ProductItem";
import styles from "../styles/ProductList.module.css";
import { toast } from "react-toastify";

const ProductList = () => {
  const [products, setProducts] = useState([]);

useEffect(() => {
  const url = Url(API_PATHS.PRODUCTS);
  fetcher(url)
    .then(setProducts)
    .catch((err) => {
      toast.error(`${ERROR_MESSAGES.LOAD_PRODUCTS}: ${err?.message || "Unknown error"}`);
    });
}, []);

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
