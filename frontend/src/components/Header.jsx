import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { user } = useAuth();
  const { cartItems } = useCart();

  return (
    <header className="glass" style={{
      position: 'sticky',
      top: '0',
      zIndex: 100,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: 'var(--secondary)',
          color: 'var(--surface)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontWeight: 'bold',
          fontSize: '1.2rem',
          fontFamily: "'Playfair Display', serif"
        }}>
          E
        </div>
        <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
          Ecstatic<span className="text-gradient">Store</span>
        </h2>
      </Link>
      
      <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
        <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
          <FiShoppingCart size={20} />
          <span>Cart {cartItems?.length > 0 && `(${cartItems.length})`}</span>
        </Link>
        {user ? (
          <Link to="/profile" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.85rem' }}>
            <FiUser size={18} />
            <span>{user.name}</span>
          </Link>
        ) : (
          <Link to="/login" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.85rem' }}>
            <FiUser size={18} />
            <span>Sign In</span>
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
