import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '100px' }}>Loading...</h2>;
  if (!product) return <h2 style={{ textAlign: 'center', marginTop: '100px' }}>Product not found</h2>;

  return (
    <div className="container animate-fade-in" style={{ padding: '80px 40px' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '40px', color: 'var(--text-main)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
        <FiArrowLeft /> Back to Catalog
      </Link>

      <div className="grid grid-cols-2" style={{ gap: '64px', alignItems: 'center' }}>
        <div style={{ background: '#F5F5F5', padding: '40px', display: 'flex', justifyContent: 'center' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', maxWidth: '500px', boxShadow: '0 20px 60px rgba(0,0,0,0.08)' }} />
        </div>

        <div>
          <div style={{ color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px', fontSize: '0.85rem' }}>
            {product.brand}
          </div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>{product.name}</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: '1.8' }}>
            {product.description}
          </p>
          
          <div style={{ display: 'flex', gap: '48px', marginBottom: '48px' }}>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>Price</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, fontFamily: "'Inter', sans-serif" }}>₹{product.price}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>Status</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 600, color: product.countInStock > 0 ? '#10b981' : '#ef4444', marginTop: '16px' }}>
                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
              </div>
            </div>
          </div>

          <button 
            className="btn-primary" 
            style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px' }}
            disabled={product.countInStock === 0}
            onClick={() => {
              addToCart(product);
              alert('Added to cart!');
            }}
          >
            <FiShoppingCart size={20} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
