import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const submitHandler = (e) => {
    e.preventDefault();
    // Simulate API call and mock payment processing
    setTimeout(() => {
      alert('Payment Successful! Order has been placed.');
      clearCart();
      navigate('/');
    }, 1500);
  };

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '32px', textAlign: 'center' }}>Checkout</h1>

      <div className="glass" style={{ padding: '40px' }}>
        <form onSubmit={submitHandler}>
          <h2 style={{ marginBottom: '24px' }}>Shipping Address</h2>
          
          <div className="input-group">
            <label>Address</label>
            <input type="text" name="address" required value={shippingAddress.address} onChange={handleChange} placeholder="123 Ecstatic St" />
          </div>
          
          <div className="grid grid-cols-2" style={{ gap: '16px' }}>
            <div className="input-group">
              <label>City</label>
              <input type="text" name="city" required value={shippingAddress.city} onChange={handleChange} placeholder="Techville" />
            </div>
            <div className="input-group">
              <label>Postal Code</label>
              <input type="text" name="postalCode" required value={shippingAddress.postalCode} onChange={handleChange} placeholder="10001" />
            </div>
          </div>
          
          <div className="input-group">
            <label>Country</label>
            <input type="text" name="country" required value={shippingAddress.country} onChange={handleChange} placeholder="United States" />
          </div>

          <h2 style={{ margin: '40px 0 24px' }}>Payment Method</h2>
          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.2rem', cursor: 'pointer' }}>
              <input 
                type="radio" 
                name="paymentMethod" 
                value="PayPal" 
                checked={paymentMethod === 'PayPal'} 
                onChange={(e) => setPaymentMethod(e.target.value)} 
                style={{ width: 'auto' }}
              />
              PayPal or Credit Card (Mock)
            </label>
          </div>

          <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '1.2rem', fontWeight: 600 }}>
              <span>Total Amount:</span>
              <span className="text-gradient">₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
            </div>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', fontSize: '1.2rem', padding: '16px' }}>
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
