
import { useEffect, useState } from "react";
import {
  getVehiclesByBranchAdmin,
  requestVehicleFromAdmin,
  getVehicleRequestsByBranch,
  getAllVehicles,
} from "../../api/api";
import { getUserId } from "../../utils/auth";

export default function MyVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [allVehicles, setAllVehicles] = useState([]);
  const [requests, setRequests] = useState([]);

  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [showForm, setShowForm] = useState(false);

  // --- NEW STATES ---
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const branchId = getUserId(); // branch admin id

  const loadVehicles = async () => {
    try {
      const data = await getVehiclesByBranchAdmin(branchId);
      setVehicles(data || []);
    } catch (err) {
      console.error("Error fetching vehicles:", err);
    }
  };

  const loadAllVehicles = async () => {
    try {
      const data = await getAllVehicles();
      setAllVehicles(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadRequests = async () => {
    try {
      const data = await getVehicleRequestsByBranch(branchId);
      setRequests(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRequest = async () => {
    if (!selectedVehicleId || !quantity) {
      alert("Please select a vehicle and enter quantity.");
      return;
    }
    try {
      await requestVehicleFromAdmin(
        branchId,
        selectedVehicleId,
        parseInt(quantity, 10)
      );
      alert("✅ Request Sent Successfully!");
      setQuantity("");
      setSelectedVehicleId("");
      setShowForm(false);
      loadRequests();
    } catch (err) {
      alert(err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    loadVehicles();
    loadAllVehicles();
    loadRequests();
  }, []);

  const getVehicleName = (vehicleId) => {
    const v = allVehicles.find((x) => x.vehicleId === vehicleId);
    return v ? `${v.name} (${v.type})` : vehicleId;
  };

  const getStatusBadge = (status) => {
    if (!status || status.toUpperCase() === "PENDING") {
      return <span className="badge bg-warning text-dark">PENDING</span>;
    }
    if (status.toUpperCase() === "APPROVED") {
      return <span className="badge bg-success">APPROVED</span>;
    }
    if (status.toUpperCase() === "REJECTED") {
      return <span className="badge bg-danger">REJECTED</span>;
    }
    return <span className="badge bg-secondary">{status}</span>;
  };

  // --- FILTERING ---
  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter((r) => r.status?.toUpperCase() === filter.toUpperCase());

  // --- PAGINATION ---
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRequests = filteredRequests.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="section">
      <div className="section-content">
        {/* Action Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="mb-1" style={{ color: "var(--primary-dark)" }}>
            Vehicle Requests
          </h4>

          <div className="d-flex align-items-center gap-3">
            {/* Filter Dropdown */}
            <div className="dropdown">
              <button
                className="btn dropdown-toggle"
                style={{
                  fontWeight: "600",
                  backgroundColor: "#af5c43",
                  borderColor: "#af5c43",
                  color: "#fff",
                }}
                type="button"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-funnel-fill me-2"></i>
                Filter by: {filter}
              </button>
              <ul className="dropdown-menu">
                {["All", "Pending", "Approved", "Rejected"].map((f) => (
                  <li key={f}>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        setFilter(f);
                        setCurrentPage(1);
                      }}
                    >
                      {f}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Request Vehicle Button */}
            <button
              className="btn px-4 py-2 rounded-pill"
              onClick={() => setShowForm(true)}
              style={{
                fontWeight: "600",
                backgroundColor: "#af5c43",
                borderColor: "#af5c43",
                color: "#fff",
              }}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Request Vehicle
            </button>
          </div>
        </div>

        {/* Request Modal */}
        {showForm && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div
                className="modal-content shadow-lg border-0"
                style={{ borderRadius: "16px" }}
              >
                <div className="modal-header border-0 pb-0">
                  <div>
                    <h5
                      className="modal-title"
                      style={{
                        color: "var(--primary-dark)",
                        fontWeight: "600",
                      }}
                    >
                      Request Vehicle
                    </h5>
                    <small className="text-muted">
                      Submit a request for vehicles from admin
                    </small>
                  </div>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowForm(false)}
                  ></button>
                </div>
                <div className="modal-body px-4 py-3">
                  <div className="mb-4">
                    <label
                      className="form-label"
                      style={{
                        color: "var(--primary-dark)",
                        fontWeight: "600",
                      }}
                    >
                      Select Vehicle
                    </label>
                    <select
                      className="form-select"
                      value={selectedVehicleId}
                      onChange={(e) => setSelectedVehicleId(e.target.value)}
                      style={{
                        borderRadius: "8px",
                        border: "2px solid var(--border-light)",
                        padding: "0.75rem",
                      }}
                    >
                      <option value="">Choose a vehicle...</option>
                      {allVehicles.map((v) => (
                        <option key={v.vehicleId} value={v.vehicleId}>
                          {v.name} ({v.type}) - ₹{v.pricePerOne}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-4">
                    <label
                      className="form-label"
                      style={{
                        color: "var(--primary-dark)",
                        fontWeight: "600",
                      }}
                    >
                      Quantity
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Enter quantity needed"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      min="1"
                      style={{
                        borderRadius: "8px",
                        border: "2px solid var(--border-light)",
                        padding: "0.75rem",
                      }}
                    />
                  </div>
                </div>
                <div className="modal-footer border-0 pt-0">
                  <button
                    className="btn btn-outline-secondary px-4 py-2 rounded-pill"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary px-4 py-2 rounded-pill"
                    onClick={handleRequest}
                    style={{ fontWeight: "600" }}
                  >
                    <i className="bi bi-send me-2"></i>
                    Submit Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Requests Table */}
        <div className="table-container">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Vehicle Details</th>
                <th>Requested</th>
                <th>Approved</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {currentRequests.length ? (
                currentRequests.map((req) => (
                  <tr key={req.requestId}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                          style={{
                            width: "32px",
                            height: "32px",
                            fontSize: "0.8rem",
                          }}
                        >
                          #{req.requestId}
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong style={{ color: "var(--primary-dark)" }}>
                        {getVehicleName(req.vehicleId)}
                      </strong>
                    </td>
                    <td>
                      <span className="badge bg-info px-2 py-1">
                        {req.quantity} units
                      </span>
                    </td>
                    <td>
                      <span className="badge bg-success px-2 py-1">
                        {req.approvedQuantity || 0} units
                      </span>
                    </td>
                    <td>{getStatusBadge(req.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📦</div>
                      <div className="empty-state-text">
                        No Vehicle Requests
                      </div>
                      <div className="empty-state-subtext">
                        Click "Request Vehicle" to submit your first request
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {filteredRequests.length > itemsPerPage && (
          <nav className="mt-3">
            <ul className="pagination justify-content-center rounded-pill">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <a
                  className="page-link rounded-pill"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage((p) => p - 1);
                  }}
                  aria-label="Previous"
                >
                  <i className="bi bi-chevron-left"></i>
                </a>
              </li>
              <li className="page-item">
                <span className="page-link border-0 bg-transparent text-dark">{`Page ${currentPage} of ${totalPages}`}</span>
              </li>
              <li
                className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
              >
                <a
                  className="page-link rounded-pill"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage((p) => p + 1);
                  }}
                  aria-label="Next"
                >
                  <i className="bi bi-chevron-right"></i>
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}