import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCustomerDetails } from '../../api/api';
import { getUserId } from '../../utils/auth';

export default function ProfileCustomer() {
  const [form, setForm] = useState({ customerId: getUserId(), name: '', email: '', phone: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  // useNavigate is kept in case you need it for other non-refreshing navigation
  const navigate = useNavigate(); 

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await addCustomerDetails(form);
      setSuccess('Profile updated successfully! Redirecting...');
      
      // After 1.5 seconds, redirect with a hard refresh
      setTimeout(() => {
        // This forces a full page load of the dashboard
        window.location.href = '/customer'; 
      }, 1500);

    } catch (err) {
      setError(err.message || 'Update failed. Please try again.');
    }
  };

  return (
    <div className="container pt-5 mt-4">
      {/* Professional Header */}
      <div className="mb-4">
        <div className="d-flex align-items-center mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#754641" className="bi bi-person-circle me-3" viewBox="0 0 16 16">
            <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
            <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
          </svg>
          <div>
            <h1 className="h2 mb-1" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>My Profile</h1>
            <p className="text-muted mb-0">Update your personal information</p>
          </div>
        </div>
      </div>
      
      {/* Profile Form Card */}
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm rounded-3" style={{backgroundColor: '#FFFBF2', border: '1px solid #e9ecef'}}>
            <div className="card-header bg-transparent border-0 pt-4">
              <div className="text-center">
                <div className="mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="#AF5C43" className="bi bi-person-fill-add" viewBox="0 0 16 16">
                    <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm.5-5v1h1a.5.5 0 0 1 0 1h-1v1a.5.5 0 0 1-1 0v-1h-1a.5.5 0 0 1 0-1h1v-1a.5.5 0 0 1 1 0Zm-2-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                    <path d="M2 13c0 1 1 1 1 1h5.256A4.493 4.493 0 0 1 8 12.5a4.49 4.49 0 0 1 1.544-3.393C9.077 9.038 8.564 9 8 9c-5 0-6 3-6 4Z"/>
                  </svg>
                </div>
                <h4 className="mb-1" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Profile Information</h4>
                <p className="text-muted small mb-0">Keep your details up to date</p>
              </div>
            </div>
            <div className="card-body p-4">
              {error && (
                <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-exclamation-triangle-fill me-2" viewBox="0 0 16 16">
                    <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                  </svg>
                  {error}
                </div>
              )}
              {success && (
                <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill me-2" viewBox="0 0 16 16">
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.061L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                  </svg>
                  {success}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label fw-semibold d-flex align-items-center" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person me-2" viewBox="0 0 16 16"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4Zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10Z"/></svg>
                    Full Name
                  </label>
                  <input name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Enter your full name" style={{fontFamily: 'Inter, sans-serif'}} required />
                </div>
                
                <div className="mb-4">
                  <label className="form-label fw-semibold d-flex align-items-center" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-envelope me-2" viewBox="0 0 16 16"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/></svg>
                    Email Address
                  </label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="form-control" placeholder="Enter your email address" style={{fontFamily: 'Inter, sans-serif'}} required />
                </div>
                
                <div className="mb-4">
                  <label className="form-label fw-semibold d-flex align-items-center" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-telephone me-2" viewBox="0 0 16 16"><path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122L9.98 10.8a6.056 6.056 0 0 1-1.78-.122l-2.307 1.794a.678.678 0 0 0-.58.122l-.063 1.015z"/></svg>
                    Phone Number
                  </label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} className="form-control" placeholder="Enter your phone number" style={{fontFamily: 'Inter, sans-serif'}} required />
                </div>
                
                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <button type="button" className="btn btn-outline-secondary me-md-2" style={{fontFamily: 'Inter, sans-serif'}} onClick={() => setForm({ customerId: getUserId(), name:'', email:'', phone:'' })}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-clockwise me-2" viewBox="0 0 16 16"><path fillRule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/></svg>
                    Reset
                  </button>
                  <button type="submit" className="btn" style={{backgroundColor: '#AF5C43', borderColor: '#AF5C43', color: 'white', fontFamily: 'Inter, sans-serif'}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check2 me-2" viewBox="0 0 16 16"><path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/></svg>
                    Save Profile
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}