import React, { useState, useEffect } from 'react';
import { getCustomerProfile } from '../../api/api';
import { getUserId } from '../../utils/auth';

// The import for './MyBookings.css' has been removed as it's no longer needed.

export default function ProfileCustomerView() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getCustomerProfile(getUserId());
        setProfile(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading profile...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!profile) return <p className="text-center mt-5">No profile found.</p>;

  // ✨ Inline style object for dimensions not covered by Bootstrap classes
  const imageStyle = {
    width: '120px',
    height: '120px',
    objectFit: 'cover',
  };

  return (
    <div className="container pt-5 mt-4">
      {/* ✨ Using Bootstrap classes for styling the card */}
      <div className="card shadow-sm p-4 mx-auto bg-light rounded-3" style={{ maxWidth: '400px' }}>
        <h2 className="text-center mb-4">My Profile</h2>
        
        <div className="text-center mb-3">
          {profile.profileImage ? (
            <img
              src={`data:image/png;base64,${profile.profileImage}`}
              alt="Profile"
              // ✨ Replaced custom class with Bootstrap utility classes and the inline style
              className="rounded-circle border border-primary border-2"
              style={imageStyle}
            />
          ) : (
            // ✨ Placeholder for when there's no image, styled consistently
            <div 
              className="rounded-circle border border-primary border-2 bg-secondary d-flex align-items-center justify-content-center" 
              style={imageStyle}
            >
               <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="white" className="bi bi-person-fill" viewBox="0 0 16 16">
                <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
              </svg>
            </div>
          )}
        </div>
        
        {/* ✨ Using Bootstrap typography and spacing classes */}
        <div className="text-center">
          <p className="fs-5 mb-2"><strong>Name:</strong> {profile.name}</p>
          <p className="fs-5 mb-2"><strong>Email:</strong> {profile.email}</p>
          <p className="fs-5 mb-2"><strong>Phone:</strong> {profile.phone}</p>
        </div>
      </div>
    </div>
  );
}
