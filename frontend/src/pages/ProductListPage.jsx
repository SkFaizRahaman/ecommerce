import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useCart, CartProvider, } from '../context/CartContext';

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    const apiUrl = process.env.REACT_APP_API_URL;
    console.log("API URL:", apiUrl);
    fetch(`${apiUrl}/api/products`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(data => { if (mounted) setProducts(data); })
      .catch(err => { if (mounted) setError(err.message); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => mounted = false;
  }, []);



  if (loading) return <div className="container">Loading products...</div>;
  if (error) return <div className="container">Error: {error}</div>;

  return (

      <div className="container">
        <div className="grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} 
            onAdd={addToCart} 
            /> 
          ))}
        </div>
      </div>

  );
}
