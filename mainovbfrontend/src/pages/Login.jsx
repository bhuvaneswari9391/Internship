import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, validateToken, hasCustomerProfile, hasBadminProfile } from '../api/api';
import { saveAuth } from '../utils/auth';

export default function Login() {
  const [form, setForm] = useState({ userId: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, role } = await loginUser(form);
      saveAuth(token, role, form.userId);
      await validateToken(token);

      if (role === 'ADMIN') navigate('/admin');
      else if (role === 'BADMIN') {
        const profileExists = await hasBadminProfile(form.userId);
        if (profileExists) navigate('/badmin');
        else navigate('/badmin/profile');
      } else if (role === 'CUSTOMER') {
        const profileExists = await hasCustomerProfile(form.userId);
        if (profileExists) navigate('/customer');
        else navigate('/customer/profile');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    }
    setLoading(false);
  };

  const formContainerStyle = {
    backgroundColor: 'rgba(255, 251, 242, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    border: '2px solid rgba(117, 70, 65, 0.3)',
    padding: '50px 40px',
    width: '100%',
    maxWidth: '450px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Inter, sans-serif',
    position: 'relative'
  };

  const inputStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    border: '2px solid rgba(117, 70, 65, 0.2)',
    borderRadius: '8px',
    color: '#754641',
    padding: '12px 16px',
    fontFamily: 'Inter, sans-serif',
    fontSize: '16px',
  };

  return (
    <div style={formContainerStyle}>
      {/* Close button */}
      <Link 
        to="/" 
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          fontSize: "22px",
          color: "#AF5C43",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        ×
      </Link>

      <div className="text-center mb-4">
        <h2 style={{color: '#754641', fontFamily: 'Inter, sans-serif', fontWeight: '600', marginBottom: '10px'}}>Welcome Back</h2>
        <p style={{color: '#AF5C43', fontSize: '14px', margin: 0}}>Sign in to your account</p>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            name="userId"
            placeholder='User ID'
            value={form.userId}
            onChange={handleChange}
            className="form-control"
            style={inputStyle}
            required
          />
        </div>
        <div className="mb-4">
          <input
            type="password"
            name="password"
            placeholder='Password'
            value={form.password}
            onChange={handleChange}
            className="form-control"
            style={inputStyle}
            required
          />
        </div>
        <button 
          className="btn w-100"
          style={{ 
            backgroundColor: '#AF5C43', 
            borderColor: '#AF5C43',
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            fontWeight: '500',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '16px'
          }} 
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="text-center mt-4">
        <small style={{color: '#754641'}}>
          New user? <Link to="/register" style={{color: '#AF5C43', textDecoration: 'none', fontWeight: '500'}}>Register here</Link>
        </small>
      </div>
    </div>
  );
}
