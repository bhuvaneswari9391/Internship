import { useEffect, useState } from "react";
import { getAllVehicleRequests } from "../../api/api";

export default function AllVehicleRequests() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState(null);

  const loadRequests = async () => {
    try {
      setError(null);
      const data = await getAllVehicleRequests();
      setRequests(data || []);
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="container mt-4">
      <div className="card shadow-lg border-0 rounded-3">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">🚗 All Vehicle Requests</h5>
          <button
            className="btn btn-light btn-sm"
            onClick={loadRequests}
          >
            Refresh
          </button>
        </div>
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="table-responsive">
            <table className="table table-hover table-striped align-middle">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Branch Admin</th>
                  <th>Vehicle</th>
                  <th>Requested Qty</th>
                  <th>Available Qty</th>
                  <th>Approved Qty</th>
                  <th>Status</th>
                  <th>Request Date</th>
                  <th>Last Update</th>
                </tr>
              </thead>
              <tbody>
                {requests.length ? (
                  requests.map((r) => (
                    <tr key={r.requestId}>
                      <td>{r.requestId}</td>
                      <td>
                        <span className="badge bg-info text-dark">
                          {r.branchAdminId}
                        </span>
                      </td>
                      <td className="d-flex align-items-center">
                        {r.image && (
                          <img
                            src={`data:image/jpeg;base64,${r.image}`}
                            alt="vehicle"
                            className="rounded me-2"
                            style={{
                              width: 60,
                              height: 45,
                              objectFit: "cover",
                            }}
                          />
                        )}
                        <div>
                          <strong>{r.vehicleName || "Unknown"}</strong>
                          <br />
                          <small className="text-muted">ID: {r.vehicleId}</small>
                        </div>
                      </td>
                      <td>{r.quantity}</td>
                      <td>{r.availableQty ?? "N/A"}</td>
                      <td>{r.approvedQuantity}</td>
                     <td>
  <span
    className={`badge rounded-pill px-3 py-2 fw-semibold shadow-sm d-inline-flex justify-content-center align-items-center ${
      r.status === "APPROVED"
        ? "bg-success"
        : r.status === "REJECTED"
        ? "bg-danger"
        : r.status === "PARTIALLY_APPROVED"
        ? "bg-warning text-dark"
        : "bg-secondary"
    }`}
    style={{
      width: "150px", // 👈 fixed width (same for all)
      textAlign: "center",
      fontSize: "0.85rem",
      letterSpacing: "0.5px",
    }}
  >
    {r.status}
  </span>
</td>

                      <td>
                        <span className="text-muted small">{r.requestDate}</span>
                      </td>
                      <td>
                        <span className="text-muted small">
                          {r.lastUpdateDate}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="text-center text-muted py-4">
                      No requests found 🚫
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}