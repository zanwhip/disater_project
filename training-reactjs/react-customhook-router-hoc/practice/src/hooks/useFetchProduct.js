import { useEffect, useState } from 'react';

const URL = 'https://fakestoreapi.com/products';

export default function useFetchProduct(query) {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setLoading(true);
    fetch(URL)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((p) =>
          p.title.toLowerCase().includes(query.toLowerCase())
        );
        setProducts(filtered);
        setLoading(false);
      });
  }, [query]);

  return { loading, products };
}
