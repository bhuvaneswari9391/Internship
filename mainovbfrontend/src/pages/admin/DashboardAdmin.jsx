import { Routes, Route } from "react-router-dom";
import PendingApprovals from "./PendingApprovals";
import AllUsers from "./AllUsers";
import VehicleRequests from "./VehicleRequests";
import ManageVehicles from "./ManageVehicles";
import BranchStock from "./BranchStock";
import AllVehicleRequests from "./AllVehicleRequests";
import DefaultDashboard from "./DefaultDashboard";

export default function DashboardAdmin() {
  return (
    <div className="main-content">
      <div className="dashboard-container">
        <div className="container-fluid">
         
          <div className="dashboard-content">
            <Routes>
              <Route path="/" element={<DefaultDashboard />} />
              <Route path="users" element={<AllUsers />} />
              <Route path="pending-users" element={<PendingApprovals />} />
              <Route path="vehicles" element={<ManageVehicles />} />
              <Route path="vehicle-requests" element={<VehicleRequests />} />
              <Route path="stocks" element={<BranchStock />} />
              <Route path="all-vehicle-requests" element={<AllVehicleRequests />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}
