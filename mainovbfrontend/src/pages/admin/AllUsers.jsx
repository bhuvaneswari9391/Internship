import { useEffect, useState } from "react";
import { getAllUsers, updateUserStatus } from "../../api/api";

export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Pagination + Filters
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const load = async () => {
    try {
      setError(null);
      setLoading(true);
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (err) {
      setError(err?.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatus = async (userId, status) => {
    try {
      await updateUserStatus(userId, status);
      load();
      alert(`User ${userId} status updated to ${status}`);
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "APPROVED":
        return <span className="badge bg-success">{status}</span>;
      case "REJECTED":
        return <span className="badge bg-danger">{status}</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  // Filter + exclude admins
  const filteredUsers = users
    .filter((u) => u.role !== "ADMIN") // Exclude admin users
    .filter((u) => (filterStatus === "ALL" ? true : u.status === filterStatus));

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const paginate = (page) => setCurrentPage(page);

  return (
    <div className="section">
      <div className="section-title">
        <i className="bi bi-people-fill" style={{ color: "var(--primary-light)" }}></i>
        All Users Management
      </div>

      <div className="section-content">
        {error && (
          <div className="alert alert-danger rounded-3 border-0 shadow-sm mb-4" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        {/* Filter Controls */}
        <div
          className="mb-4 p-3 rounded-3 shadow-sm d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#FFFBF2", border: "1px solid #e9ecef" }}
        >
          <div>
            <h6 className="mb-0" style={{ color: "#754641" }}>Filter Users</h6>
            <small className="text-muted">Total: {filteredUsers.length} users</small>
          </div>
          <div className="dropdown">
            <button
              className="btn dropdown-toggle d-flex align-items-center"
              style={{ backgroundColor: "#AF5C43", borderColor: "#AF5C43", color: "white" }}
              type="button"
              id="statusFilterDropdown"
              data-bs-toggle="dropdown"
              data-bs-display="static"
              aria-expanded="false"
            >
              <i className="bi bi-funnel me-2"></i>
              Filter by: {filterStatus}
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="statusFilterDropdown">
              {["ALL", "PENDING", "APPROVED", "REJECTED"].map((status) => (
                <li key={status}>
                  <a
                    className="dropdown-item"
                    href="#"
                    style={{
                      backgroundColor: filterStatus === status ? "#AF5C43" : "transparent",
                      color: filterStatus === status ? "white" : "black",
                    }}
                    onClick={() => { setFilterStatus(status); setCurrentPage(1); }}
                  >
                    {status}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Users Table */}
        <div className="table-container">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="text-center py-5">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-2">Loading users...</p>
                  </td>
                </tr>
              ) : currentUsers.length ? (
                currentUsers.map((u) => (
                  <tr key={u.userId}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                          style={{ width: "32px", height: "32px", fontSize: "0.8rem" }}
                        >
                          {u.role.charAt(0)}
                        </div>
                        <strong>{u.userId}</strong>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-secondary px-2 py-1">
                        <i className="bi bi-person-badge me-1"></i>
                        {u.role}
                      </span>
                    </td>
                    <td>{getStatusBadge(u.status)}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm me-2"
                          disabled={u.status === "APPROVED"}
                          onClick={() => handleStatus(u.userId, "APPROVED")}
                        >
                          <i className="bi bi-check-circle me-1"></i> Approve
                        </button>
                        <button
                          className="btn btn-danger btn-sm me-2"
                          disabled={u.status === "REJECTED"}
                          onClick={() => handleStatus(u.userId, "REJECTED")}
                        >
                          <i className="bi bi-x-circle me-1"></i> Reject
                        </button>
                        <button
                          className="btn btn-warning btn-sm"
                          disabled={u.status === "PENDING"}
                          onClick={() => handleStatus(u.userId, "PENDING")}
                        >
                          <i className="bi bi-clock me-1"></i> Pending
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>
                    <div className="empty-state">
                      <div className="empty-state-icon">👥</div>
                      <div className="empty-state-text">No users found</div>
                      <div className="empty-state-subtext">
                        Users will appear here once they register
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && filteredUsers.length > itemsPerPage && (
          <nav className="mt-3">
            <ul className="pagination justify-content-center rounded-pill">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <a
                  className="page-link rounded-pill"
                  href="#"
                  onClick={() => paginate(currentPage - 1)}
                  aria-label="Previous"
                  style={{ color: "#754641", borderColor: "#754641" }}
                >
                  <i className="bi bi-chevron-left" style={{ color: "#754641" }}></i>
                </a>
              </li>
              <li className="page-item">
                <span className="page-link border-0 bg-transparent text-dark">{`Page ${currentPage} of ${totalPages}`}</span>
              </li>
              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <a
                  className="page-link rounded-pill"
                  href="#"
                  onClick={() => paginate(currentPage + 1)}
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
    </div>
  );
}
