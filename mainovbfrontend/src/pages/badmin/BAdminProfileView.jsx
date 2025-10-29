import React, { useState, useEffect } from 'react';
import { getBadminProfile } from '../../api/api'; // Make sure you have this API function
import { getUserId } from '../../utils/auth';

export default function BAdminProfileView() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBadminProfile = async () => {
      try {
        const data = await getBadminProfile(getUserId());
        setProfile(data);
      } catch (err){
        console.error(err);
        setError('Failed to load branch admin profile');
      } finally {
        setLoading(false);
      }
    };
    fetchBadminProfile();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading Profile...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!profile) return <p className="text-center mt-5">No profile found.</p>;

  const getInitials = (name) => {
    if (!name) return 'BA';
    const nameParts = name.split(' ');
    if (nameParts.length > 1) {
      return `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="container pt-5 mt-4">
      {/* Professional Header */}
      <div className="mb-4">
        <div className="d-flex align-items-center mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#754641" className="bi bi-building me-3" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M14.763.075A.5.5 0 0 1 15 .5v15a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V14h-1v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V10a.5.5 0 0 1 .342-.474L6 7.64V4.5a.5.5 0 0 1 .276-.447l8-4a.5.5 0 0 1 .487.022ZM6 8.694 1 10.36V15h5V8.694ZM7 15h2v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V15h2V1.309l-7 3.5V15Z"/>
            <path d="M2 11h1v1H2v-1Zm2 0h1v1H4v-1Zm-2 2h1v1H2v-1Zm2 0h1v1H4v-1Zm4-4h1v1H8V9Zm2 0h1v1h-1V9Zm-2 2h1v1H8v-1Zm2 0h1v1h-1v-1Zm2-2h1v1h-1V9Zm0 2h1v1h-1v-1ZM8 7h1v1H8V7Zm2 0h1v1h-1V7Zm2 0h1v1h-1V7ZM8 5h1v1H8V5Zm2 0h1v1h-1V5Zm2 0h1v1h-1V5Zm0-2h1v1h-1V3Z"/>
          </svg>
          <div>
            <h1 className="h2 mb-1" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Branch Profile</h1>
            <p className="text-muted mb-0">Your branch information</p>
          </div>
        </div>
      </div>
      
      {/* Profile Display Card */}
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm rounded-3" style={{backgroundColor: '#FFFBF2', border: '1px solid #e9ecef'}}>
            <div className="card-header bg-transparent border-0 pt-4">
              <div className="text-center">
                <div className="mb-3">
                  <div 
                    className="mx-auto rounded-circle d-flex align-items-center justify-content-center" 
                    style={{
                      width: '80px', 
                      height: '80px', 
                      backgroundColor: '#AF5C43',
                      color: '#ffffff',
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    {getInitials(profile.branchName)}
                  </div>
                </div>
                <h4 className="mb-1" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>{profile.branchName || 'Branch Name'}</h4>
                <p className="text-muted small mb-0">Branch Administrator</p>
              </div>
            </div>
            <div className="card-body p-4">
              <div className="row g-3">
                <div className="col-12">
                  <div className="d-flex align-items-center p-3 rounded-2" style={{backgroundColor: 'rgba(117, 70, 65, 0.1)'}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#754641" className="bi bi-building me-3" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M14.763.075A.5.5 0 0 1 15 .5v15a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V14h-1v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V10a.5.5 0 0 1 .342-.474L6 7.64V4.5a.5.5 0 0 1 .276-.447l8-4a.5.5 0 0 1 .487.022ZM6 8.694 1 10.36V15h5V8.694ZM7 15h2v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V15h2V1.309l-7 3.5V15Z"/>
                      <path d="M2 11h1v1H2v-1Zm2 0h1v1H4v-1Zm-2 2h1v1H2v-1Zm2 0h1v1H4v-1Zm4-4h1v1H8V9Zm2 0h1v1h-1V9Zm-2 2h1v1H8v-1Zm2 0h1v1h-1v-1Zm2-2h1v1h-1V9Zm0 2h1v1h-1v-1ZM8 7h1v1H8V7Zm2 0h1v1h-1V7Zm2 0h1v1h-1V7ZM8 5h1v1H8V5Zm2 0h1v1h-1V5Zm2 0h1v1h-1V5Zm0-2h1v1h-1V3Z"/>
                    </svg>
                    <div>
                      <small className="text-muted d-block" style={{fontFamily: 'Inter, sans-serif'}}>Branch Name</small>
                      <span className="fw-semibold" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>{profile.branchName}</span>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="d-flex align-items-center p-3 rounded-2" style={{backgroundColor: 'rgba(175, 92, 67, 0.1)'}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#AF5C43" className="bi bi-geo-alt me-3" viewBox="0 0 16 16">
                      <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A31.493 31.493 0 0 1 8 14.58a31.481 31.481 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94zM8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10z"/>
                      <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
                    </svg>
                    <div>
                      <small className="text-muted d-block" style={{fontFamily: 'Inter, sans-serif'}}>Location</small>
                      <span className="fw-semibold" style={{color: '#AF5C43', fontFamily: 'Inter, sans-serif'}}>{profile.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}