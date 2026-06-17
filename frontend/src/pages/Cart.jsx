import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiTrash2 } from 'react-icons/fi';

const Cart = () => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '32px' }}>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="glass" style={{ padding: '40px', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '16px' }}>Your cart is empty</h2>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>Go Back</Link>
        </div>
      ) : (
        <div className="grid grid-cols-4" style={{ gap: '32px' }}>
          <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {cartItems.map((item) => (
              <div key={item._id} className="glass" style={{ display: 'flex', alignItems: 'center', padding: '16px', gap: '24px' }}>
                <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                <div style={{ flexGrow: 1 }}>
                  <Link to={`/product/${item._id}`} style={{ fontSize: '1.2rem', fontWeight: 600 }}>{item.name}</Link>
                  <div style={{ color: 'var(--text-muted)' }}>{item.brand}</div>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>₹{item.price}</div>
                <div style={{ padding: '0 16px' }}>Qty: {item.qty}</div>
                <button onClick={() => removeFromCart(item._id)} style={{ background: 'transparent', color: '#ef4444', padding: '8px' }}>
                  <FiTrash2 size={24} />
                </button>
              </div>
            ))}
          </div>

          <div className="glass" style={{ gridColumn: 'span 1', padding: '24px', height: 'fit-content', position: 'sticky', top: '100px' }}>
            <h2 style={{ marginBottom: '24px' }}>Subtotal</h2>
            <div style={{ fontSize: '1.2rem', marginBottom: '16px' }}>
              Items: {cartItems.reduce((acc, item) => acc + item.qty, 0)}
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '32px' }} className="text-gradient">
              ₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
            </div>
            <button 
              className="btn-primary" 
              style={{ width: '100%' }}
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
