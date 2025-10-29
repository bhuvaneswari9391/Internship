import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProfileCustomer from './ProfileCustomer';
import MyBookings from './MyBookings';
import VehicleCard from '../../components/VehicleCard';
import DashboardCustomer from './DashboardCustomer';
import ProfileCustomerView from './ProfileCustomerView';
export default function CustomerLayout() {
  return (
    <Routes>
        <Route path="/" element={<DashboardCustomer />} />
      <Route path="profile" element={<ProfileCustomer />} />
      <Route path="view" element={<ProfileCustomerView />} />
      <Route path="bookings" element={<MyBookings />} />
      <Route path="vehicle" element={<VehicleCard />} />
      <Route path="*" element={<Navigate to="/customer" replace />} />
    </Routes>
  );
}
