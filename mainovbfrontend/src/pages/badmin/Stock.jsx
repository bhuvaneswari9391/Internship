import { useEffect, useState, useMemo } from "react";
import { getBranchAdminStock } from "../../api/api";
import { getUserId } from "../../utils/auth";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "../../App.css";

// --- Helper Component for Bootstrap Badges ---
const StatusBadge = ({ quantity }) => {
  const isAvailable = quantity > 0;
  const badgeClass = isAvailable ? "bg-success" : "bg-danger";
  const text = isAvailable ? "Available" : "Out of Stock";

  return <span className={`badge ${badgeClass}`}>{text}</span>;
};

// --- Main Page Component ---
export default function Stock() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // States for features
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Available"); // Default to Available
  const [currentPage, setCurrentPage] = useState(1);

  const ROWS_PER_PAGE = 7;

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const branchAdminId = getUserId();
        const response = await getBranchAdminStock(branchAdminId);
        setStocks(response.data);
      } catch (err) {
        console.error("API Error:", err);
        setError("No Stock Found");
      } finally {
        setLoading(false);
      }
    };

    fetchStock();
  }, []);

  // useMemo for performant filtering and searching
  const filteredStocks = useMemo(() => {
    return stocks
      .filter(stock => {
        if (statusFilter === 'Available') return stock.stockQuantity > 0;
        if (statusFilter === 'Out of Stock') return stock.stockQuantity === 0;
        return true;
      })
      .filter(stock =>
        stock.vehicleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.vehicleId.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [stocks, searchQuery, statusFilter]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredStocks.length / ROWS_PER_PAGE);
  const paginatedStocks = filteredStocks.slice(
    (currentPage - 1) * ROWS_PER_PAGE,
    currentPage * ROWS_PER_PAGE
  );

  // --- Extract common branch info from the first stock item ---
  const branchName = stocks.length > 0 ? stocks[0].branchName : "";
  const location = stocks.length > 0 ? stocks[0].location : "";

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger text-center">{error}</div>;
  }

  return (
    <div className="container py-4 mt-4">
      {/* Professional Header */}
      <div className="mb-4">
        <div className="d-flex align-items-center mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#754641" className="bi bi-car-front me-3" viewBox="0 0 16 16">
            <path d="M4 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm10 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM6 8a1 1 0 0 0 0 2h4a1 1 0 1 0 0-2H6zM4.862 4.276 3.906 6.19a.51.51 0 0 0 .497.731c.91-.073 2.35-.17 3.597-.17 1.247 0 2.688.097 3.597.17a.51.51 0 0 0 .497-.731l-.956-1.913A.5.5 0 0 0 10.691 4H5.309a.5.5 0 0 0-.447.276ZM2.52 3.515A.5.5 0 0 1 3.004 3h9.992a.5.5 0 0 1 .484.515l.007.096c0 .136.028.274.081.404l.956 1.913a1.51 1.51 0 0 1-1.49 2.193 46.012 46.012 0 0 0-5.035 0 1.51 1.51 0 0 1-1.49-2.193l.956-1.913a1.5 1.5 0 0 1 .081-.404l.007-.096z"/>
          </svg>
          <div>
            {branchName && location && (
              <strong className="text-muted">{branchName} - {location}</strong>
            )}
          </div>
        </div>
      </div>

            {/* Search + Filter Controls */}
<div className="mb-4 p-3 rounded-3 shadow-sm d-flex justify-content-between align-items-center"
     style={{backgroundColor: '#FFFBF2', border: '1px solid #e9ecef'}}>

  <div>
    <h6 className="mb-0" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Filter Inventory</h6>
    <small className="text-muted">Total: {filteredStocks.length} vehicles</small>
  </div>

  <div className="d-flex gap-2 filter-controls" style={{ minWidth: '450px' }}>
    <input
      type="text"
      className="form-control"
      style={{ flex: 1 }}
      placeholder="🔍 Search by vehicle or ID..."
      value={searchQuery}
      onChange={e => {
        setSearchQuery(e.target.value);
        setCurrentPage(1);
      }}
    />

    <div className="dropdown" style={{ flex: 1 }}>
      <button 
        className="btn dropdown-toggle text-white w-100"
        style={{ backgroundColor: '#754641', borderRadius: '8px' }}
        type="button" 
        data-bs-toggle="dropdown" 
        aria-expanded="false"
      >
        <i className="bi bi-funnel me-2"></i> {statusFilter}
      </button>
      <ul className="dropdown-menu dropdown-menu-end custom-dropdown w-100">
        <li><a className="dropdown-item" href="#" onClick={() => { setStatusFilter("Available"); setCurrentPage(1); }}>Available</a></li>
        <li><a className="dropdown-item" href="#" onClick={() => { setStatusFilter("Out of Stock"); setCurrentPage(1); }}>Out of Stock</a></li>
      </ul>
    </div>
  </div>
</div>

      <div className="card shadow-sm rounded-3" style={{border: '1px solid #e9ecef'}}>
        <div className="card-header d-flex justify-content-between align-items-center" style={{backgroundColor: '#754641', color: 'white', border: 'none'}}>
          <div className="d-flex align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-box-seam me-2" viewBox="0 0 16 16">
              <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923l6.5 2.6zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.629 13.09a1 1 0 0 1-.629-.928V3.5a.5.5 0 0 1 .314-.464L7.443.184z"/>
            </svg>
            <h5 className="mb-0" style={{fontFamily: 'Inter, sans-serif'}}>Stock Inventory</h5>
          </div>
        </div>
        
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Vehicle ID</th>
                  <th>Vehicle Name</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStocks.length > 0 ? (
                  paginatedStocks.map(stock => (
                    <tr key={stock.stockId}>
                      <td>{stock.vehicleId}</td>
                      <td>{stock.vehicleName}</td>
                      <td>{stock.stockQuantity}</td>
                      <td><StatusBadge quantity={stock.stockQuantity} /></td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4">
                      No results found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Styled like Bookings */}
          {totalPages > 1 && (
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
      </div>
    </div>
  );
}