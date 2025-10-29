import { useEffect, useState } from "react";
import { getPendingVehicleRequests, processVehicleRequest } from "../../api/api";

export default function VehicleRequests() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState(null);
  const [approveQty, setApproveQty] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const loadRequests = async () => {
    try {
      setError(null);
      const data = await getPendingVehicleRequests();
      setRequests(data || []);
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAction = async (id, status) => {
    try {
      setError(null);
      const req = requests.find((r) => r.requestId === id);
      if (!req) return;

      let qty = 0;
      if (status === "APPROVED") {
        qty = req.quantity;
      } else if (status === "REJECTED") {
        qty = 0;
      } else if (status === "PARTIALLY_APPROVED") {
        qty = approveQty[id] || 0;
        if (qty <= 0 || qty > req.quantity) {
          alert(`Enter valid partial qty (1 - ${req.quantity})`);
          return;
        }
      }

      await processVehicleRequest(id, qty, status);
      loadRequests();
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  const statusBadge = (status) => {
    switch (status) {
      case "APPROVED":
        return <span className="badge bg-success">{status}</span>;
      case "REJECTED":
        return <span className="badge bg-danger">{status}</span>;
      case "PARTIALLY_APPROVED":
        return <span className="badge bg-warning text-dark">{status}</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  // Pagination calculations
  const indexOfLastRequest = currentPage * itemsPerPage;
  const indexOfFirstRequest = indexOfLastRequest - itemsPerPage;
  const currentRequests = requests.slice(indexOfFirstRequest, indexOfLastRequest);
  const totalPages = Math.ceil(requests.length / itemsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="card shadow-sm p-3">
      <h4 className="mb-3 text-primary">🚗 Branch Admin Vehicle Requests</h4>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Branch Admin</th>
              <th>Vehicle</th>
              <th>Requested Qty</th>
              <th>Available Qty</th>
              <th>Approve Qty</th>
              <th>Status</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentRequests.length ? (
              currentRequests.map((r) => (
                <tr key={r.requestId}>
                  <td>{r.requestId}</td>
                  <td>
                    <span className="fw-bold">{r.branchAdminId}</span>
                  </td>
                  <td className="d-flex align-items-center">
                    {r.image && (
                      <img
                        src={`data:image/jpeg;base64,${r.image}`}
                        alt="vehicle"
                        className="rounded me-2"
                        style={{ width: 60, height: 45, objectFit: "cover" }}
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
                  <td style={{ width: "140px" }}>
                    {r.status === "PENDING" ? (
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        placeholder="Qty"
                        value={approveQty[r.requestId] || ""}
                        onChange={(e) =>
                          setApproveQty({
                            ...approveQty,
                            [r.requestId]: Number(e.target.value),
                          })
                        }
                      />
                    ) : (
                      <span className="fw-bold">{r.approvedQuantity}</span>
                    )}
                  </td>
                  <td>{statusBadge(r.status)}</td>
                  <td className="text-center">
                    <div className="d-flex justify-content-center">
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => handleAction(r.requestId, "APPROVED")}
                        disabled={r.status !== "PENDING"}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          handleAction(r.requestId, "PARTIALLY_APPROVED")
                        }
                        disabled={r.status !== "PENDING"}
                      >
                        Partial
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleAction(r.requestId, "REJECTED")}
                        disabled={r.status !== "PENDING"}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center text-muted py-4">
                  🚫 No vehicle requests
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-3">
          <ul className="pagination justify-content-center rounded-pill">
            {/* Previous */}
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <a
                className="page-link rounded-pill"
                href="#"
                onClick={() => handlePageChange(currentPage - 1)}
                aria-label="Previous"
                style={{ color: "#754641", borderColor: "#754641" }}
              >
                <i className="bi bi-chevron-left" style={{ color: "#754641" }}></i>
              </a>
            </li>

            {/* Page Info */}
            <li className="page-item">
              <span className="page-link border-0 bg-transparent text-dark">
                Page {currentPage} of {totalPages}
              </span>
            </li>

            {/* Next */}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <a
                className="page-link rounded-pill"
                href="#"
                onClick={() => handlePageChange(currentPage + 1)}
                aria-label="Next"
                style={{ color: "#754641", borderColor: "#754641" }}
              >
                <i className="bi bi-chevron-right" style={{ color: "#754641" }}></i>
              </a>
            </li>
          </ul>
        </nav>
      )}

    </div>
  );
}
