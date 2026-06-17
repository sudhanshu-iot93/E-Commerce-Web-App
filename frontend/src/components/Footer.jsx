import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      marginTop: 'auto',
      padding: '40px 24px',
      textAlign: 'center',
      borderTop: '1px solid var(--border)',
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(10px)',
    }}>
      <div className="container">
        <h3 className="text-gradient" style={{ marginBottom: '16px' }}>EcstaticStore</h3>
        <p style={{ color: 'var(--text-muted)' }}>
          Experience the premium way of shopping. Designed with passion.
        </p>
        <p style={{ marginTop: '24px', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.4)' }}>
          &copy; {new Date().getFullYear()} EcstaticStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
