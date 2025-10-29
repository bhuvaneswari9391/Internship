import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api/api';

export default function Register() {
  const [form, setForm] = useState({
    userId: '',
    password: '',
    role: 'CUSTOMER',
    status: 'PENDING'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      if (form.role === 'ADMIN') {
        setError('Admin accounts cannot be self-registered.');
        return;
      }
      await registerUser(form);
      setSuccess('Registered successfully! Waiting for admin approval.');
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      if (err.response && err.response.status === 409) {
        setError('User already exists. Please try a different User ID.');
      } else {
        setError(err.message || 'Registration failed');
      }
    }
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

  const optionStyle = {
    backgroundColor: 'white',
    color: '#754641',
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
        <h2 style={{color: '#754641', fontFamily: 'Inter, sans-serif', fontWeight: '600', marginBottom: '10px'}}>Create Account</h2>
      </div>
      
      {!success && (
        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="mb-4">
            <label className="form-label" style={{color: '#754641', fontWeight: '500', marginBottom: '8px'}}>User ID</label>
            <input
              name="userId"
              placeholder="Enter your user ID"
              value={form.userId}
              onChange={handleChange}
              className="form-control"
              style={inputStyle}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label" style={{color: '#754641', fontWeight: '500', marginBottom: '8px'}}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="form-control"
              style={inputStyle}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label" style={{color: '#754641', fontWeight: '500', marginBottom: '8px'}}>Register as</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="form-select"
              style={inputStyle}
            >
              <option style={optionStyle} value="CUSTOMER">Customer</option>
              <option style={optionStyle} value="BADMIN">Branch Admin</option>
            </select>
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
          >
            Create Account
          </button>
        </form>
      )}

      {success && <div className="alert alert-success text-center">{success}</div>}

      <div className="text-center mt-4">
        <small style={{color: '#754641'}}>
          Already a user? <Link to="/login" style={{color: '#AF5C43', textDecoration: 'none', fontWeight: '500'}}>Login here</Link>
        </small>
      </div>
    </div>
  );
}
