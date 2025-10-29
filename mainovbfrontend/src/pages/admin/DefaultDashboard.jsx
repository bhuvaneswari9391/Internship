import { useEffect, useState } from "react";
import {
  getPendingUsers,
  getPendingVehicleRequests,
  adminGetAllVehicles,
  getAllUsers,
  getAllVehicleRequests,
} from "../../api/api";
import { Link } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./DefaultDashboard.css"; // Assuming you have a CSS file for styles
ChartJS.register(ArcElement, Tooltip, Legend);

export default function DefaultDashboard() {
  const [pendingUsers, setPendingUsers] = useState(0);
  const [pendingRequests, setPendingRequests] = useState(0);
  const [totalVehicles, setTotalVehicles] = useState(0);
  const [userStats, setUserStats] = useState({ pending: 0, approved: 0, rejected: 0 });
  const [requestStats, setRequestStats] = useState({ pending: 0, approved: 0, rejected: 0, partially_approved: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const pendingUsersData = await getPendingUsers();
      setPendingUsers(pendingUsersData?.length || 0);

      const pendingRequestsData = await getPendingVehicleRequests();
      setPendingRequests(pendingRequestsData?.length || 0);

      const allVehicles = await adminGetAllVehicles();
      setTotalVehicles(allVehicles?.length || 0);

      const allUsers = await getAllUsers();
      console.log("All Users:", allUsers); // Debug the data
      const userPending = allUsers.filter(u => u.status === 'PENDING').length;
      const userApproved = allUsers.filter(u => u.status === 'APPROVED').length;
      const userRejected = allUsers.filter(u => u.status === 'REJECTED').length;
      setUserStats({ pending: userPending, approved: userApproved, rejected: userRejected });

      const allRequests = await getAllVehicleRequests();
      console.log("All Requests:", allRequests); // Debug the data
      const reqPending = allRequests.filter(r => r.status === 'PENDING').length;
      const reqApproved = allRequests.filter(r => r.status === 'APPROVED').length;
      const reqRejected = allRequests.filter(r => r.status === 'REJECTED').length;
      const reqPartial = allRequests.filter(r => r.status === 'PARTIALLY_APPROVED').length;
      setRequestStats({ pending: reqPending, approved: reqApproved, rejected: reqRejected, partially_approved: reqPartial });

    } catch (err) {
      setError("Failed to load dashboard data.");
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const userChartData = {
    labels: ['Pending', 'Approved', 'Rejected'],
    datasets: [
      {
        data: [userStats.pending, userStats.approved, userStats.rejected],
        backgroundColor: ['#FFC107', '#28A745', '#DC3545'],
        hoverOffset: 4,
      },
    ],
  };

  const requestChartData = {
    labels: ['Pending', 'Approved', 'Rejected', 'Partially Approved'],
    datasets: [
      {
        data: [requestStats.pending, requestStats.approved, requestStats.rejected, requestStats.partially_approved],
        backgroundColor: ['#FFC107', '#28A745', '#DC3545', '#17A2B8'],
        hoverOffset: 4,
      },
    ],
  };

  console.log("User Chart Data:", userChartData); // Debug chart data
  console.log("Request Chart Data:", requestChartData); // Debug chart data

  const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '70%', // donut style
  borderRadius: 5, // rounded edges
  spacing: 3, // gap between segments
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        usePointStyle: true,
        pointStyle: 'rectRounded',
        padding: 20,
        font: {
          size: 14,
          weight: '500',
        },
        color: '#5a3d2b', // brownish like your screenshot
      },
    },
    tooltip: {
      backgroundColor: '#fff',
      titleColor: '#000',
      bodyColor: '#000',
      borderColor: '#ccc',
      borderWidth: 1,
    },
  },
};

  return (
    <>
    
      {error && (
        <div className="alert alert-danger rounded-3 border-0 shadow-sm" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}
      {/* Professional Header */}
          <div className="page-header">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="page-title">
                  <i className="bi bi-speedometer2 me-3" style={{color: 'var(--primary-light)'}}></i>
                  Admin Dashboard
                </h1>
              
              </div>
              <div className="d-flex align-items-center">
                <div className="badge bg-primary fs-6 px-3 py-2">
                  <i className="bi bi-person-gear me-2"></i>
                  Administrator
                </div>
              </div>
            </div>
          </div> 

      {/* Charts Section */}
      <div className="row g-4">
        <div className="col-xl-6 col-lg-12">
          <div className="section-content">
            <div className="d-flex align-items-center mb-3">
              <i className="bi bi-pie-chart-fill me-2" style={{color: 'var(--primary-light)', fontSize: '1.5rem'}}></i>
              <h4 className="mb-0" style={{color: 'var(--primary-dark)'}}>User Approval Statistics</h4>
            </div>
            <div style={{ height: '350px', width: '100%' }}>
              <Pie data={userChartData} options={chartOptions} />
            </div>
          </div>
        </div>
        
        <div className="col-xl-6 col-lg-12">
          <div className="section-content">
            <div className="d-flex align-items-center mb-3">
              <i className="bi bi-bar-chart-fill me-2" style={{color: 'var(--primary-light)', fontSize: '1.5rem'}}></i>
              <h4 className="mb-0" style={{color: 'var(--primary-dark)'}}>Vehicle Request Statistics</h4>
            </div>
            <div style={{ height: '350px', width: '100%' }}>
              <Pie data={requestChartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>

   
      <div className="section mt-5">
        <h3 className="section-title">
          <i className="bi bi-lightning-fill" style={{color: 'var(--primary-light)'}}></i>
          Quick Actions
        </h3>
        <div className="section-content">
          <div className="row g-3">
            <div className="col-lg-3 col-md-6">
              <div
                className="btn btn-outline-primary w-100 py-3 text-decoration-none dashboard-btn"
              >
                <i className="bi bi-person-check d-block mb-2" style={{ fontSize: "2rem" }}></i>
                <strong>Review Users</strong>
                <br />
                <small>Approve pending users</small>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div
                className="btn btn-outline-primary w-100 py-3 text-decoration-none dashboard-btn"
              >
                <i className="bi bi-car-front d-block mb-2" style={{ fontSize: "2rem" }}></i>
                <strong>Manage Vehicles</strong>
                <br />
                <small>Add, edit, or remove vehicles</small>
              </div>

            </div>
            <div className="col-lg-3 col-md-6">
              <div
                className="btn btn-outline-primary w-100 py-3 text-decoration-none dashboard-btn"
              >
                <i className="bi bi-clipboard-check d-block mb-2" style={{ fontSize: "2rem" }}></i>
                <strong>Review Requests</strong>
                <br />
                <small>Approve branch vehicle requests</small>
              </div>

            </div>
            <div className="col-lg-3 col-md-6">
             <div
                className="btn btn-outline-primary w-100 py-3 text-decoration-none dashboard-btn"
              >
                <i className="bi bi-box-seam d-block mb-2" style={{ fontSize: "2rem" }}></i>
                <strong>Stock Management</strong>
                <br />
                <small>Monitor and update stock</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      
     
    </>
  );
}