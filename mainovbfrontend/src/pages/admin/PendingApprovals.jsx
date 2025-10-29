import { useEffect, useState } from "react";
import { getPendingUsers, updateUserStatus } from "../../api/api";

export default function PendingApprovals() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Number of users per page

  const loadUsers = async () => {
    try {
      setError(null);
      const data = await getPendingUsers();
      setUsers(data || []);
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleApprove = async (userId) => {
    try {
      await updateUserStatus(userId, "APPROVED");
      loadUsers();
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  const handleReject = async (userId) => {
    try {
      await updateUserStatus(userId, "REJECTED");
      loadUsers();
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(users.length / itemsPerPage);
  const paginatedUsers = users.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="section">
      <div className="section-title">
        <i className="bi bi-hourglass-split" style={{ color: 'var(--primary-light)' }}></i>
        Pending User Approvals
      </div>

      <div className="section-content">
        {error && (
          <div className="alert alert-danger rounded-3 border-0 shadow-sm mb-4" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        {users.length ? (
          <>
            {/* User Cards Grid */}
            <div className="row g-4">
              {paginatedUsers.map((u) => (
                <div key={u.userId} className="col-xl-4 col-lg-6 col-md-6">
                  <div className="card border-0 shadow-sm h-100" style={{ borderLeft: '4px solid var(--primary-light)' }}>
                    <div className="card-body p-4">
                      {/* User Header */}
                      <div className="d-flex align-items-center mb-3">
                        <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3" 
                             style={{ width: '48px', height: '48px', fontSize: '1.2rem' }}>
                          {u.role.charAt(0)}
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ color: 'var(--primary-dark)', fontWeight: '600' }}>User ID: {u.userId}</h6>
                          <small className="text-muted">{new Date().toLocaleDateString()}</small>
                        </div>
                      </div>

                      {/* User Details */}
                      <div className="mb-4">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted">Role:</span>
                          <span className="badge bg-secondary px-2 py-1">
                            <i className="bi bi-person-badge me-1"></i>
                            {u.role}
                          </span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-muted">Status:</span>
                          <span className="badge bg-warning text-dark px-2 py-1">
                            <i className="bi bi-clock me-1"></i>
                            {u.status}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-success flex-fill"
                          onClick={() => handleApprove(u.userId)}
                          style={{
                            backgroundColor: 'var(--primary-dark)',
                            borderColor: 'var(--primary-dark)',
                            fontWeight: '500'
                          }}
                        >
                          <i className="bi bi-check-circle me-2"></i>
                          Approve
                        </button>
                        <button
                          className="btn btn-outline-danger flex-fill"
                          onClick={() => handleReject(u.userId)}
                          style={{ fontWeight: '500' }}
                        >
                          <i className="bi bi-x-circle me-2"></i>
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
        {/* Pagination */}
        {users.length > itemsPerPage && (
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
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">✅</div>
            <div className="empty-state-text">No Pending Approvals</div>
            <div className="empty-state-subtext">All users have been processed. New pending users will appear here.</div>
          </div>
        )}
      </div>
    </div>
  );
}
