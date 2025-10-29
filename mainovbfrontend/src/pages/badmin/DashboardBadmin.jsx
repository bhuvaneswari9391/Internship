import { Routes, Route } from "react-router-dom";
import MyVehicles from "./MyVehicles";
import Bookings from "./Bookings";
import BAdminProfile from "./BAdminProfile";
import DefaultDashboard from "./DefaultDashboard.jsx";
import Home from "./Home";
import BAdminProfileView from "./BAdminProfileView";
import Stock from "./Stock";

export default function DashboardBadmin() {
  return (
    <div className="main-content">
      <div className="dashboard-container">
        <div className="container-fluid">
          {/* Professional Header
          <div className="mb-4 p-4 rounded-3 shadow-sm" style={{backgroundColor: '#FFFBF2', border: '1px solid #e9ecef'}}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="h2 mb-2" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#AF5C43" className="bi bi-building-check me-3" viewBox="0 0 16 16">
                    <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm1.679-4.493-1.335 2.226a.75.75 0 0 1-1.174.144L9.5 12.5a.75.75 0 0 1 1.06-1.06l1.041 1.041 1.486-2.475a.75.75 0 1 1 1.292.776Z"/>
                    <path d="M2 1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6.5a.5.5 0 0 1-1 0V1H3v14h3v-2.5a.5.5 0 0 1 .5-.5H8v4H3a1 1 0 0 1-1-1V1Z"/>
                    <path d="M4.5 2a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Zm-6 3a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Zm-6 3a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1Z"/>
                  </svg>
                  Branch Admin Dashboard
                </h1>
              
              </div>
              <div className="d-flex align-items-center">
                <div className="badge fs-6 px-3 py-2 rounded-pill" style={{backgroundColor: '#AF5C43', color: '#ffffff', fontFamily: 'Inter, sans-serif'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-geo-alt me-2" viewBox="0 0 16 16">
                    <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A31.493 31.493 0 0 1 8 14.58a31.481 31.481 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94zM8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10z"/>
                    <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
                  </svg>
                  Branch Manager
                </div>
              </div>
            </div>
          </div> */}

          {/* Dashboard Content */}
          <div className="dashboard-content">
            <Routes>
              <Route path="/" element={<DefaultDashboard />} />
              <Route path="home" element={<Home />} />
              <Route path="my-vehicles" element={<MyVehicles />} />
              <Route path="stock" element={<Stock />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="profile" element={<BAdminProfile />} />
              <Route path="view" element={<BAdminProfileView />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}
