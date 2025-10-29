import React from 'react';
import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  // Professional car rental themed background image
  const backgroundImageUrl = 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

  const bgImageStyle = {
    backgroundImage: `linear-gradient(rgba(117, 70, 65, 0.7), rgba(175, 92, 67, 0.8)), url(${backgroundImageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    fontFamily: 'Inter, sans-serif',
  };

  return (
    <div style={bgImageStyle} className="d-flex align-items-center justify-content-center">
      <Outlet />
    </div>
  );
}