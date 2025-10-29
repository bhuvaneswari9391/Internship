import { useEffect, useState } from "react";
import { getBookingsByBranch, updateBookingStatus } from "../../api/api";
import { getUserId } from "../../utils/auth";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8);

  const cleanErrorMessage = (msg, bookingId) => {
    if (!msg) return "Something went wrong";
    let cleaned = msg;

    if (cleaned.includes("An unexpected error occurred:")) {
      cleaned = cleaned.replace("An unexpected error occurred:", "").trim();
    }
    if (cleaned.includes("Vehicle ID")) {
      cleaned = cleaned.replace("Vehicle ID", "").trim();
    }

    let vehicleId = cleaned.match(/Vehicle-[a-zA-Z0-9]+/);
    vehicleId = vehicleId ? vehicleId[0] : null;

    const booking = bookings.find(b => b.bookingId === bookingId);
    const vehicleName = booking?.vehicle?.model || booking?.vehicle?.name || "Vehicle";

    if (vehicleId) {
      return `${vehicleName} (${vehicleId}) is not available`;
    }

    return cleaned;
  };

  const loadBookings = async () => {
    try {
      const data = await getBookingsByBranch(getUserId());
      setBookings(data || []);
    } catch (err) {
      let errorMessage = err?.response?.data || err.message;
      window.alert(cleanErrorMessage(errorMessage));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // Filter + sort
  const filteredBookings = bookings
    .filter(booking => filterStatus === "ALL" ? true : booking.status === filterStatus)
    .sort((a, b) => {
      if (a.status === "PENDING" && b.status !== "PENDING") return -1;
      if (b.status === "PENDING" && a.status !== "PENDING") return 1;
      return 0;
    });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBookings = filteredBookings.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleStatusChange = async (bookingId, status) => {
    try {
      await updateBookingStatus(bookingId, status);
      loadBookings();
    } catch (err) {
      let errorMessage = err?.response?.data || err.message;
      window.alert(cleanErrorMessage(errorMessage, bookingId));
    }
  };

  return (
    <div className="container py-4 mt-4">
      {/* Professional Header */}
      <div className="mb-4">
        <div className="d-flex align-items-center mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#754641" className="bi bi-calendar-check me-3" viewBox="0 0 16 16">
            <path d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
            <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5 0zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
          </svg>
          <div>
            <h1 className="h2 mb-1" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Bookings Management</h1>
            <p className="text-muted mb-0">Review and manage customer booking requests</p>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mb-4 p-3 rounded-3 shadow-sm d-flex justify-content-between align-items-center" style={{backgroundColor: '#FFFBF2', border: '1px solid #e9ecef'}}>
        <div>
          <h6 className="mb-0" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Filter Bookings</h6>
          <small className="text-muted">Total: {filteredBookings.length} bookings</small>
        </div>
        <div className="dropdown">
          <button
            className="btn dropdown-toggle d-flex align-items-center"
            style={{backgroundColor: '#AF5C43', borderColor: '#AF5C43', color: 'white', fontFamily: 'Inter, sans-serif'}}
            type="button"
            id="statusFilterDropdown"
            data-bs-toggle="dropdown"
            data-bs-display="static"
            aria-expanded="false"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-funnel me-2" viewBox="0 0 16 16">
              <path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5v-2z"/>
            </svg>
            Filter by: {filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1).toLowerCase()}
          </button>
          <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="statusFilterDropdown">
            {["ALL", "PENDING", "APPROVED", "REJECTED"].map((status) => (
              <li key={status}>
                <a
                  className={`dropdown-item ${filterStatus === status ? "active" : ""}`}
                  href="#"
                  onClick={() => { setFilterStatus(status); setCurrentPage(1); }}
                  style={{fontFamily: 'Inter, sans-serif'}}
                >
                  {status.charAt(0) + status.slice(1).toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card shadow-sm rounded-3" style={{border: '1px solid #e9ecef'}}>
        <div className="card-header d-flex justify-content-between align-items-center" style={{backgroundColor: '#754641', color: 'white', border: 'none'}}>
          <div className="d-flex align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-list-check me-2" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zM3.854 2.146a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 3.293l1.146-1.147a.5.5 0 0 1 .708 0zm0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 7.293l1.146-1.147a.5.5 0 0 1 .708 0zm0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 0 1 .708-.708L2 11.293l1.146-1.147a.5.5 0 0 1 .708 0z"/>
            </svg>
            <h5 className="mb-0" style={{fontFamily: 'Inter, sans-serif'}}>Branch Bookings</h5>
          </div>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center my-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="mt-2">Loading bookings...</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover table-striped align-middle">
                <thead className="table-light">
                  <tr className="text-nowrap">
                    <th scope="col">Booking ID</th>
                    <th scope="col">Customer</th> {/* New Column */}
                    <th scope="col">Vehicle</th>
                    <th scope="col">Status</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                  <tbody>
  {currentBookings.map((booking) => (
    <tr key={booking.bookingId}>
      <td>{booking.bookingId}</td>
      <td>{booking.customer?.name || booking.customer?.customerId || "N/A"}</td>
      <td>{booking.vehicle?.name || booking.vehicle?.vehicleId || "N/A"}</td>
      <td>
        <span
          className={`badge ${
            booking.status === "PENDING"
              ? "bg-warning text-dark"
              : booking.status === "APPROVED" || booking.status === "ACCEPTED"
              ? "bg-success"
              : "bg-danger"
          }`}
        >
          {booking.status}
        </span>
      </td>
      <td>
        {booking.status === "PENDING" ? (
          <div className="d-flex">
            <button
              className="btn btn-success btn-sm me-2 d-flex align-items-center"
              onClick={() => handleStatusChange(booking.bookingId, "APPROVED")}
            >
              <i className="bi bi-check-circle me-1"></i> Accept
            </button>
            <button
              className="btn btn-danger btn-sm d-flex align-items-center"
              onClick={() => handleStatusChange(booking.bookingId, "REJECTED")}
            >
              <i className="bi bi-x-circle me-1"></i> Reject
            </button>
          </div>
        ) : (
          <span className="text-muted">Action Taken</span>
        )}
      </td>
    </tr>
  ))}
</tbody>
                
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {!loading && filteredBookings.length > itemsPerPage && (
        <nav className="mt-3">
          <ul className="pagination justify-content-center rounded-pill">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <a
                className="page-link rounded-pill"
                href="#"
                onClick={() => paginate(currentPage - 1)}
                aria-label="Previous"
              >
                <i className="bi bi-chevron-left"></i>
              </a>
            </li>
            <li className="page-item">
              <span className="page-link border-0 bg-transparent text-dark">{`Page ${currentPage} of ${totalPages}`}</span>
            </li>
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <a
                className="page-link rounded-pill"
                href="#"
                onClick={() => paginate(currentPage + 1)}
                aria-label="Next"
              >
                <i className="bi bi-chevron-right"></i>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}

