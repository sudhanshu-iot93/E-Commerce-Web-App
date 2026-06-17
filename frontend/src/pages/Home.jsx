import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container animate-fade-in" style={{ padding: '80px 40px' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '24px' }}>
          Discover <span className="text-gradient">Premium</span> Gear
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '650px', margin: '0 auto', fontFamily: "'Playfair Display', serif" }}>
          Elevate your lifestyle with our curated collection of ecstatic, high-end electronics.
        </p>
      </div>

      {loading ? (
        <h2 style={{ textAlign: 'center' }}>Loading ecstatic products...</h2>
      ) : (
        <div className="grid grid-cols-4">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <div style={{ height: '250px', overflow: 'hidden', marginBottom: '16px', background: '#F5F5F5' }}>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                  {product.brand}
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                  <Link to={`/product/${product._id}`}>{product.name}</Link>
                </h3>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: "'Inter', sans-serif" }}>₹{product.price}</span>
                  <Link to={`/product/${product._id}`} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.75rem' }}>
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
