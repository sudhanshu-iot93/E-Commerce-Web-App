import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/orders/myorders', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        const data = await res.json();
        setOrders(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem' }}>My Profile</h1>
        <button className="btn-secondary" onClick={handleLogout}>Logout</button>
      </div>

      <div className="grid grid-cols-3" style={{ gap: '32px' }}>
        <div className="glass" style={{ gridColumn: 'span 1', padding: '24px', height: 'fit-content' }}>
          <h2>User Info</h2>
          <div style={{ marginTop: '16px' }}>
            <p style={{ color: 'var(--text-muted)' }}>Name</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>{user.name}</p>
          </div>
          <div style={{ marginTop: '16px' }}>
            <p style={{ color: 'var(--text-muted)' }}>Email</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>{user.email}</p>
          </div>
          {user.isAdmin && (
            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '8px', border: '1px solid var(--primary)' }}>
              <p style={{ fontWeight: 'bold', color: 'var(--primary)', marginBottom: '12px' }}>Admin Account</p>
              <button 
                className="btn-primary" 
                onClick={() => navigate('/admin/dashboard')}
                style={{ width: '100%', padding: '8px', fontSize: '1rem' }}
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </div>

        <div className="glass" style={{ gridColumn: 'span 2', padding: '24px' }}>
          <h2>My Orders</h2>
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', marginTop: '16px' }}>You have no orders yet.</p>
          ) : (
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {orders.map((order) => (
                <div key={order._id} style={{ padding: '16px', border: '1px solid var(--border)', borderRadius: '8px', background: 'rgba(0,0,0,0.2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span style={{ fontWeight: 600 }}>Order ID: {order._id}</span>
                    <span style={{ color: order.isPaid ? '#10b981' : '#ef4444' }}>
                      {order.isPaid ? 'Paid' : 'Not Paid'}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-muted)' }}>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                  <p style={{ color: 'var(--text-muted)' }}>Total: <span style={{ fontWeight: 'bold', color: 'var(--text-main)' }}>₹{order.totalPrice}</span></p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
