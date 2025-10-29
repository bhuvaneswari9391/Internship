import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  getBranchAdminStock,
  getBookingsByBranch,
  getVehicleRequestsByBranch,
} from "../../api/api";
import { getUserId } from "../../utils/auth";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useNavigate } from "react-router-dom"; 
import "./DefaultDashboard.css";

const PIE_COLORS = ["#28a745", "#ffc107", "#dc3545"];
const BAR_COLORS = ["#007bff", "#6f42c1", "#20c997", "#fd7e14", "#6610f2"];

// Skeleton Loading Card
const SkeletonCard = () => (
  <div className="col-lg-3 col-md-6 mb-4">
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body">
        <h5 className="card-title placeholder-glow">
          <span className="placeholder col-6"></span>
        </h5>
        <p className="card-text placeholder-glow display-4">
          <span className="placeholder col-3"></span>
        </p>
      </div>
    </div>
  </div>
);

// Dashboard Card
const DashboardCard = ({ title, value, icon, color, emoji }) => (
  <div className="stats-card" style={{ position: "relative", cursor: "pointer" }}>
    <div className="stats-icon">{emoji}</div>
    <div className="stats-number">{value}</div>
    <div className="stats-label">{title}</div>
  </div>
);

DashboardCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.element.isRequired,
  color: PropTypes.oneOf(["primary", "success", "warning", "info", "danger"])
    .isRequired,
};

export default function DefaultDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    stockCount: 0,
    bookingCount: 0,
    pendingBookingCount: 0,
    vehicleRequestCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [vehicleChartData, setVehicleChartData] = useState([]);
  const [statusChartData, setStatusChartData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const branchId = getUserId();

        const [stockRes, bookingsData, requestsData] = await Promise.all([
          getBranchAdminStock(branchId),
          getBookingsByBranch(branchId),
          getVehicleRequestsByBranch(branchId),
        ]);

        // Stock
        const stockItems = stockRes.data || [];
        const totalStockTypes = stockItems.length;

        // Bookings
        const pendingBookings = (bookingsData || []).filter(
          (b) => String(b.status).toLowerCase() === "pending"
        );

        // Vehicle booking counts
        const vehicleCounts = {};
        (bookingsData || []).forEach((b) => {
          const vehicle =
            b.vehicle?.vehicleName ||
            b.vehicle?.name ||
            b.vehicle?.vehicleId ||
            "Unknown";
          vehicleCounts[vehicle] = (vehicleCounts[vehicle] || 0) + 1;
        });

        let vehicleChart = Object.entries(vehicleCounts).map(([name, count]) => ({
          name,
          count,
        }));

        // ✅ Only keep top 5
        vehicleChart = vehicleChart
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        // Booking status counts
        const statusCounts = { approved: 0, rejected: 0, pending: 0 };
        (bookingsData || []).forEach((b) => {
          const status = String(b.status).toUpperCase();
          if (status === "APPROVED") statusCounts.approved += 1;
          else if (status === "REJECTED") statusCounts.rejected += 1;
          else statusCounts.pending += 1;
        });

        const statusChart = [
          { name: "Approved", value: statusCounts.approved },
          { name: "Pending", value: statusCounts.pending },
          { name: "Rejected", value: statusCounts.rejected },
        ];

        setStats({
          stockCount: totalStockTypes,
          bookingCount: (bookingsData || []).length,
          pendingBookingCount: pendingBookings.length,
          vehicleRequestCount: (requestsData || []).length,
        });
        setVehicleChartData(vehicleChart);
        setStatusChartData(statusChart);
      } catch (err) {
        console.error("Dashboard API Error:", err);
        setError("No Data Available as of Now");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="mt-3">Loading branch dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="alert alert-danger rounded-3 border-0 shadow-sm"
        role="alert"
      >
        <i className="bi bi-exclamation-triangle-fill me-2"></i>
        {error}
      </div>
    );
  }

  return (
    <>
      {/* Welcome Section */}
      <div className="section mb-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h3 style={{ color: "var(--primary-dark)", marginBottom: "0.5rem" }}>
              Welcome back, Branch Manager!
            </h3>
          </div>
          <div className="badge bg-primary px-3 py-2">
            <i className="bi bi-calendar-date me-2"></i>
            {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="row g-4">
        {/* Vehicle Bookings Bar Chart */}
        <div className="col-xl-6 col-lg-12">
          <div className="section-content">
            <div className="d-flex align-items-center mb-3">
              <i
                className="bi bi-bar-chart-fill me-2"
                style={{ color: "var(--primary-light)", fontSize: "1.5rem" }}
              ></i>
              <h4 className="mb-0" style={{ color: "var(--primary-dark)" }}>
                Most Popular Vehicles (Top 5)
              </h4>
            </div>
            <div style={{ height: "300px", width: "100%" }}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={vehicleChartData}>
                  <XAxis
                    dataKey="name"
                    style={{ fontSize: "0.8rem" }}
                    tick={{ fill: "var(--text-dark)" }}
                  />
                  <YAxis
                    style={{ fontSize: "0.8rem" }}
                    tick={{ fill: "var(--text-dark)" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--white)",
                      border: "1px solid var(--border-light)",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px var(--shadow)",
                    }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {vehicleChartData.map((_, index) => (
                      <Cell
                        key={`bar-${index}`}
                        fill={BAR_COLORS[index % BAR_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Booking Status Pie Chart */}
        <div className="col-xl-6 col-lg-12">
          <div className="section-content">
            <div className="d-flex align-items-center mb-3">
              <i
                className="bi bi-pie-chart-fill me-2"
                style={{ color: "var(--primary-light)", fontSize: "1.5rem" }}
              ></i>
              <h4 className="mb-0" style={{ color: "var(--primary-dark)" }}>
                Booking Status Overview
              </h4>
            </div>
            <div style={{ height: "300px", width: "100%" }}>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [`${value}`, name]}
                    contentStyle={{
                      backgroundColor: "var(--white)",
                      border: "1px solid var(--border-light)",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px var(--shadow)",
                    }}
                  />
                  <Legend
                    wrapperStyle={{
                      color: "var(--text-dark)",
                      fontSize: "0.9rem",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section mt-5">
        <h3 className="section-title">
          <i
            className="bi bi-lightning-fill"
            style={{ color: "var(--primary-light)" }}
          ></i>
          Quick Actions
        </h3>
        <div className="section-content">
          <div className="row g-3">
            <div className="col-lg-3 col-md-6">
              <div className="quick-action w-100 py-3 text-center">
                <i
                  className="bi bi-car-front d-block mb-2"
                  style={{ fontSize: "2rem" }}
                ></i>
                <strong>My Vehicles</strong>
                <br />
                <small>Manage vehicle inventory</small>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="quick-action w-100 py-3 text-center">
                <i
                  className="bi bi-calendar-check d-block mb-2"
                  style={{ fontSize: "2rem" }}
                ></i>
                <strong>View Bookings</strong>
                <br />
                <small>Review and manage bookings</small>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="quick-action w-100 py-3 text-center">
                <i
                  className="bi bi-boxes d-block mb-2"
                  style={{ fontSize: "2rem" }}
                ></i>
                <strong>Stock Management</strong>
                <br />
                <small>Monitor inventory levels</small>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="quick-action w-100 py-3 text-center">
                <i
                  className="bi bi-person-circle d-block mb-2"
                  style={{ fontSize: "2rem" }}
                ></i>
                <strong>Requests</strong>
                <br />
                <small>Requests status check</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}