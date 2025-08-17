import { useState } from 'react';
import useDebouncedValue from '../hooks/useDebouncedValue';
import ProductItem from '../components/ProductItem';
import MyInput from '../components/MyInput';
import useFetchProduct from '../hooks/useFetchProduct';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [search, setSearch] = useState('');
  const debounced = useDebouncedValue(search, 500);
  const { loading, products } = useFetchProduct(debounced);

  return (
  <div className={styles.container}>
    <div className={styles.header}>
      <h1 className={styles.title}>🛍️ Product Search</h1>
      <MyInput
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>

    <div className={styles.grid}>
      {loading ? (
        <p>Loading...</p>
      ) : (
        products.map((p) => <ProductItem key={p.id} product={p} />)
      )}
    </div>
  </div>
);
}
