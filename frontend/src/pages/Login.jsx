import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '80px 40px', display: 'flex', justifyContent: 'center' }}>
      <div className="glass" style={{ padding: '60px 40px', width: '100%', maxWidth: '450px', borderRadius: '0' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '32px', textAlign: 'center' }}>Sign In</h1>
        {error && <div style={{ background: '#FFF0F0', color: '#E62E5C', padding: '16px', border: '1px solid #E62E5C', marginBottom: '24px', fontSize: '0.9rem' }}>{error}</div>}
        <form onSubmit={submitHandler}>
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com" />
          </div>
          <div className="input-group" style={{ marginBottom: '32px' }}>
            <label>Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password123" />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
