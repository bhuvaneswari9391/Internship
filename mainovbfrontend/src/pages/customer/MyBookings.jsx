import React, { useEffect, useState } from 'react';
import { getMyBookings } from '../../api/api';
import Spinner from '../../components/Spinner';
import { getUserId } from '../../utils/auth';

// --- Recommended: Extract BookingCard to its own file (e.g., BookingCard.js) ---
// This component remains unchanged.
const BookingCard = ({ booking }) => {
  // ... your existing BookingCard component code ...
  // Determine the status flags once
  const statusLower = booking.status.toLowerCase();
  const isApproved = statusLower.includes('approved') || statusLower.includes('accepted');
  const isPending = statusLower.includes('in_process') || statusLower.includes('pending');
  const isRejected = statusLower.includes('rejected');

  const getStatusBadgeClass = () => {
    if (isApproved) return 'badge bg-success';
    if (isRejected) return 'badge bg-danger';
    if (isPending) return 'badge bg-warning text-dark';
    return 'badge bg-secondary';
  };

  const getStatusText = () => {
    if (isApproved) return 'Approved';
    if (isRejected) return 'Rejected';
    if (isPending) return 'Pending';
    return booking.status;
  };

  // Safely format dates, providing a fallback
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-CA'); // YYYY-MM-DD format
  };

  const imageMime = booking.vehicle?.imageType || 'jpeg';

  const getDeliveryDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    date.setDate(date.getDate() + 10); // Adds 10 days to the booking date
    return formatDate(date); // Uses the new formatDate function
  };

  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <img
          src={
            booking.vehicle?.image
              ? `data:image/${imageMime};base64,${booking.vehicle.image}`
              : 'https://placehold.co/600x400/eee/ccc?text=No+Image'
          }
          alt={booking.vehicle?.name || 'Vehicle'}
          className="card-img-top"
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column text-center">
          <h5 className="card-title">{booking.vehicle?.name || 'Unknown Vehicle'}</h5>
          <p className="card-text">
            <strong>Status:</strong>{' '}
            <span className={`ms-2 ${getStatusBadgeClass()}`}>
              {getStatusText()}
            </span>
          </p>
          <p className="card-text">
            <strong>Booked On:</strong>{' '}
            {formatDate(booking.bookingDate)}
          </p>
          <p className="card-text text-muted small mt-2">Booking ID: {booking.bookingId}</p>

          {/* This mt-auto div pushes the status alerts to the bottom */}
          <div className="mt-auto">
            {/* --- APPROVED CARD UI --- */}
            {isApproved && (
              <div className="alert alert-success mb-0">
                <p className="mb-1 fw-bold">🎉 Your Booking is Confirmed!</p>
                <small>
                  Expected Delivery Date: <strong>{getDeliveryDate(booking.bookingDate)}</strong>
                </small>
              </div>
            )}

            {/* --- PENDING CARD UI --- */}
            {isPending && (
              <div className="alert alert-warning mb-0">
                <p className="mb-1 fw-bold">Awaiting Confirmation</p>
                <small>
                  Your request has been sent to the owner.
                </small>
              </div>
            )}

            {/* --- REJECTED CARD UI --- */}
            {isRejected && (
              <div className="alert alert-danger mb-0">
                <p className="mb-1 fw-bold">Booking Rejected</p>
                <small>
                  Reason: {booking.rejectionReason || 'The vehicle was not available.'}
                </small>
                
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Recommended: Extract Pagination to its own file (e.g., Pagination.js) ---
const Pagination = ({ totalCards, cardsPerPage, currentPage, onPageChange }) => {
  const pageNumbers = [];
  const totalPages = Math.ceil(totalCards / cardsPerPage);

  // Don't render pagination if there's only one page or no cards
  if (totalPages <= 1) {
    return null;
  }

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="d-flex justify-content-center mt-4 pt-2">
      <ul className="pagination">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage - 1)}>
            Previous
          </button>
        </li>
        {pageNumbers.map((number) => (
          <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
            <button className="page-link" onClick={() => onPageChange(number)}>
              {number}
            </button>
          </li>
        ))}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage + 1)}>
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
};


// --- Main MyBookings Component ---
export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('approved');
  
  // --- PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const CARDS_PER_PAGE = 3;

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getMyBookings(getUserId());
        setBookings(data);
      } catch (err) {
        console.error(err);
        setError('No bookings available.');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  // --- ADDED: Reset to page 1 when the active tab changes ---
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);


  if (loading) return <Spinner />;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const approvedBookings = bookings.filter(
    (b) => b.status.toLowerCase().includes('approved') || b.status.toLowerCase().includes('accepted')
  );
  const pendingBookings = bookings.filter(
    (b) => b.status.toLowerCase().includes('in_process') || b.status.toLowerCase().includes('pending')
  );
  const rejectedBookings = bookings.filter((b) => b.status.toLowerCase().includes('rejected'));

  const bookingsByStatus = {
    approved: approvedBookings,
    pending: pendingBookings,
    rejected: rejectedBookings
  };

  const currentBookings = bookingsByStatus[activeTab] || [];

  // --- PAGINATION LOGIC ---
  const indexOfLastCard = currentPage * CARDS_PER_PAGE;
  const indexOfFirstCard = indexOfLastCard - CARDS_PER_PAGE;
  const paginatedBookings = currentBookings.slice(indexOfFirstCard, indexOfLastCard);

  return (
    <div className="container py-4 pt-5 mt-4">
      <h2 className="mb-4">My Bookings</h2>

      {/* Tab Navigation (Unchanged) */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'approved' ? 'active' : ''}`} onClick={() => setActiveTab('approved')}>
            Approved ({approvedBookings.length})
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
            Pending ({pendingBookings.length})
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'rejected' ? 'active' : ''}`} onClick={() => setActiveTab('rejected')}>
            Rejected ({rejectedBookings.length})
          </button>
        </li>
      </ul>

      {/* Tab Content */}
      <div className="tab-content">
        {/* UPDATED: Check paginatedBookings.length instead of currentBookings.length */}
        {paginatedBookings.length > 0 ? (
          <>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {/* UPDATED: Map over paginatedBookings */}
              {paginatedBookings.map((b) => (
                <BookingCard key={b.bookingId} booking={b} />
              ))}
            </div>
            {/* ADDED: Pagination component render */}
            <Pagination
              totalCards={currentBookings.length}
              cardsPerPage={CARDS_PER_PAGE}
              currentPage={currentPage}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        ) : (
          <div className="text-center p-5 border rounded bg-light">
            <p className="lead text-muted">You have no {activeTab} bookings.</p>
          </div>
        )}
      </div>
    </div>
  );
}