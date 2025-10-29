import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuth, getRole, getUserId } from '../utils/auth';
import { getCustomerProfile, getBadminProfile } from '../api/api';

export default function Navbar() {
  const navigate = useNavigate();
  const role = getRole();
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Fetch profile data only if the user is a customer or branch admin
    if (role === 'CUSTOMER' || role === 'BADMIN') {
      const fetchProfile = async () => {
        try {
          let data;
          if (role === 'CUSTOMER') {
            data = await getCustomerProfile(getUserId());
          } else if (role === 'BADMIN') {
            data = await getBadminProfile(getUserId());
          }
          setProfile(data);
        } catch (err) {
          console.error(`Failed to fetch ${role} profile for navbar`, err);
        }
      };
      fetchProfile();
    }
  }, [role]);

  // Effect to handle clicks outside the dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    clearAuth();
    // Use window.location.href for a hard refresh to clear all state
    window.location.href = '/login'; 
  };

  const getInitials = (name) => {
    if (!name) return '';
    const nameParts = name.split(' ');
    // Handle names with middle names or multiple parts
    if (nameParts.length > 1) {
      return `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase();
    }
    // Handle single-word names
    return name.substring(0, 2).toUpperCase();
  };

  const navbarStyle = {
    backgroundColor: '#754641',
    boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
    borderBottom: '3px solid #AF5C43',
    fontFamily: 'Inter, sans-serif'
  };

  const profileButtonStyle = {
    width: '42px',
    height: '42px',
    backgroundColor: '#AF5C43',
    border: '2px solid #FFFBF2',
    color: '#ffffff',
    fontSize: '0.95rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    fontFamily: 'Inter, sans-serif'
  };

  const dropdownStyle = {
    position: 'absolute',
    top: '55px',
    right: '0',
    width: '320px',
    zIndex: 1050,
    backgroundColor: '#ffffff',
    border: '1px solid #e9ecef',
    borderRadius: '12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    padding: '1.5rem',
    color: '#212529',
    fontFamily: 'Inter, sans-serif'
  };
  
  const navLinkStyle = {
      color: '#FFFBF2', 
      fontWeight: '500', 
      transition: 'all 0.3s ease'
  };

  const navLinkHoverStyle = {
      backgroundColor: '#AF5C43', 
      color: '#ffffff'
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top" style={navbarStyle}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="me-2" style={{fontSize: '1.8rem', fontWeight: '700'}}>🚗</div>
          <span style={{fontSize: '1.8rem', fontWeight: '700', color: '#FFFBF2'}}>OVB</span>
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navContent" 
          aria-controls="navContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
          style={{borderColor: '#FFFBF2'}}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {role === 'ADMIN' && (
              <>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/admin" 
                        style={{color: '#FFFBF2', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = '#AF5C43'; e.target.style.color = '#ffffff';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#FFFBF2';}}>Dashboard</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/admin/pending-users"
                  style={{color: '#FFFBF2', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = '#AF5C43'; e.target.style.color = '#ffffff';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#FFFBF2';}}>Pending Users</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/admin/users"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>All Users</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/admin/vehicles"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Vehicles</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/admin/vehicle-requests"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Requests</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/admin/stocks"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Stocks</Link>
                </li>
              </>
            )}
            {/* Branch Admin Links */}
            {role === 'BADMIN' && (
              <>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/badmin"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Dashboard</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/badmin/home"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Home</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/badmin/my-vehicles"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>My Vehicles</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/badmin/stock"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Stocks</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/badmin/bookings"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Bookings</Link>
                </li>
              </>
            )}
            {/* Customer Links */}
            {role === 'CUSTOMER' && (
              <>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/customer"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>Dashboard</Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className="nav-link px-3 py-2 rounded-pill" to="/customer/bookings"
                        style={{color: 'var(--cream)', fontWeight: '500', transition: 'all 0.3s ease'}}
                        onMouseEnter={e => {e.target.style.backgroundColor = 'var(--primary-light)'; e.target.style.color = 'var(--white)';}}
                        onMouseLeave={e => {e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--cream)';}}>My Bookings</Link>
                </li>
              </>
            )}
          </ul>
          
          <div className="d-flex gap-3 align-items-center">
            {/* Profile and Auth buttons appear on the right */}
            {role === 'ADMIN' ? (
              <button className="btn btn-outline-light px-4 py-2 rounded-pill fw-semibold" onClick={handleLogout}>
                Logout
              </button>
            ) : role === 'CUSTOMER' || role === 'BADMIN' ? (
              <div ref={dropdownRef} style={{ position: 'relative' }}>
                <button 
                  className="btn rounded-circle d-flex align-items-center justify-content-center p-0" 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  style={profileButtonStyle}
                >
                  {/* UPDATED: Check role to display correct initials */}
                  {profile ? (role === 'BADMIN' ? 'BA' : getInitials(profile.name)) : '...'}
                </button>

                {isProfileOpen && profile && (
                  <div style={dropdownStyle}>
                    <div className="text-center mb-3">
                      <div 
                        className="mx-auto rounded-circle d-flex align-items-center justify-content-center mb-2" 
                        style={{ width: '60px', height: '60px', backgroundColor: '#AF5C43', color: 'white', fontSize: '1.5rem', fontWeight: '600' }}
                      >
                        {/* UPDATED: Check role to display correct initials in dropdown */}
                        {role === 'BADMIN' ? 'BA' : getInitials(profile.name)}
                      </div>
                      <h5 className="mb-2" style={{color: '#754641', fontWeight: '600'}}>
                        {/* UPDATED: Display correct name based on role */}
                        {role === 'BADMIN' ? profile.branchName : profile.name}
                      </h5>
                      {role === 'CUSTOMER' ? (
                        <>
                          <p className="mb-1 text-muted" style={{fontSize: '0.9rem'}}>{profile.email}</p>
                          <p className="mb-3 text-muted" style={{fontSize: '0.9rem'}}>{profile.phone}</p>
                        </>
                      ) : (
                        <>
                          <p className="mb-3 text-muted" style={{fontSize: '0.9rem'}}>{profile.location}</p>
                        </>
                      )}
                    </div>
                    <button className="btn w-100 py-2 rounded-pill fw-semibold" onClick={handleLogout} style={{ backgroundColor: '#754641', color: 'white' }}>
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-light px-4 py-2 rounded-pill fw-semibold" to="/login">Login</Link>
                <Link className="btn px-4 py-2 rounded-pill fw-semibold" to="/register" style={{backgroundColor: '#FFFBF2', color: '#754641'}}>Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}