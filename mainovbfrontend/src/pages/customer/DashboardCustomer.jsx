import React, { useState, useEffect, useRef } from 'react';
import { getAllVehicles } from '../../api/api';
import Spinner from '../../components/Spinner';
import VehicleCard from '../../components/VehicleCard';
import BookingForm from './BookingForm';

// --- Recommended: Extract Pagination to its own file (e.g., Pagination.js) ---
const Pagination = ({ totalCards, cardsPerPage, currentPage, onPageChange }) => {
  const pageNumbers = [];
  const totalPages = Math.ceil(totalCards / cardsPerPage);

  if (totalPages <= 1) {
    return null; // Don't render pagination if there's only one page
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


export default function DashboardCustomer() {
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filterInputs, setFilterInputs] = useState({
    type: 'All',
    color: '',
    company: 'All',
    minPrice: '',
    maxPrice: '',
    location: 'All'
  });

  const [brandOptions, setBrandOptions] = useState([]); 
  const sidebarRef = useRef(null);

  // --- PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const CARDS_PER_PAGE = 8;

  useEffect(() => {
    getAllVehicles()
      .then(data => {
        setVehicles(data);
        setFilteredVehicles(data);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (vehicles.length > 0) {
      const uniqueBrands = [...new Set(vehicles.map(v => v.company).filter(Boolean))];
      setBrandOptions(uniqueBrands.sort());
    }
  }, [vehicles]);

  const applyFilters = () => {
    let filtered = [...vehicles];

    if (filterInputs.type !== 'All') {
      filtered = filtered.filter(v => v.type?.toLowerCase() === filterInputs.type.toLowerCase());
    }
    if (filterInputs.color.trim() !== '') {
      filtered = filtered.filter(v => v.colour?.toLowerCase().includes(filterInputs.color.toLowerCase()));
    }
    if (filterInputs.company !== 'All') {
      filtered = filtered.filter(v => v.company?.toLowerCase() === filterInputs.company.toLowerCase());
    }
    if (filterInputs.minPrice) {
      filtered = filtered.filter(v => parseFloat(v.pricePerOne) >= parseFloat(filterInputs.minPrice));
    }
    if (filterInputs.maxPrice) {
      filtered = filtered.filter(v => parseFloat(v.pricePerOne) <= parseFloat(filterInputs.maxPrice));
    }
    if (search.trim() !== '') {
      filtered = filtered.filter(v => 
        v.name?.toLowerCase().includes(search.toLowerCase()) || 
        v.company?.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredVehicles(filtered);
  };

  useEffect(() => {
    applyFilters();
    // ADDED: Reset to page 1 whenever filters or search terms change
    setCurrentPage(1); 
  }, [filterInputs, search, vehicles]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilterInputs(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target) && isSidebarOpen) {
        setIsSidebarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSidebarOpen]);

  // --- PAGINATION LOGIC ---
  const indexOfLastCard = currentPage * CARDS_PER_PAGE;
  const indexOfFirstCard = indexOfLastCard - CARDS_PER_PAGE;
  const paginatedVehicles = filteredVehicles.slice(indexOfFirstCard, indexOfLastCard);

  if (loading) return <Spinner />;

  return (
    <div className="container my-4 pt-5">
      {/* Header, Search, and Filter Controls (Unchanged) */}
      <div className="mb-4">
        <div className="d-flex align-items-center mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#754641" className="bi bi-car-front-fill me-3" viewBox="0 0 16 16">
            <path d="M2.52 3.515A2.5 2.5 0 0 1 4.82 2h6.362c1 0 1.904.596 2.298 1.515l.792 1.848c.075.175.21.319.38.404.5.25.855.715.965 1.262l.335 1.679c.033.161.049.325.049.49v.413c0 .814-.39 1.543-1 1.997V13.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1.338c-1.292.048-2.745.088-4 .088s-2.708-.04-4-.088V13.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1.892c-.61-.454-1-1.183-1-1.997v-.413a2.5 2.5 0 0 1 .049-.49l.335-1.68c.11-.546.465-1.012.964-1.261a.807.807 0 0 0 .381-.404l.792-1.848ZM3 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/>
          </svg>
          <div>
            <h1 className="h2 mb-1" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Vehicle Dashboard</h1>
            <p className="text-muted mb-0">Browse and book available vehicles</p>
          </div>
        </div>
      </div>
      <div className="mb-4 p-3 rounded-3 shadow-sm" style={{backgroundColor: '#FFFBF2', border: '1px solid #e9ecef'}}>
        <div className="d-flex align-items-center">
          <button className="btn me-3 d-flex align-items-center" style={{backgroundColor: '#AF5C43', borderColor: '#AF5C43', color: 'white'}} onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-funnel me-2" viewBox="0 0 16 16"><path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5v-2z"/></svg>
            Filters
          </button>
          <div className="flex-grow-1 position-relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#6c757d" className="bi bi-search position-absolute" style={{left: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 10}} viewBox="0 0 16 16"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/></svg>
            <input type="text" className="form-control ps-5" placeholder="Search by name or brand..." value={search} onChange={e => setSearch(e.target.value)} style={{fontFamily: 'Inter, sans-serif'}}/>
          </div>
        </div>
      </div>
      {isSidebarOpen && (
        <div ref={sidebarRef} className="mb-4 p-4 rounded-3 shadow-sm" style={{backgroundColor: '#FFFBF2', border: '1px solid #e9ecef'}}>
          <div className="d-flex align-items-center mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#754641" className="bi bi-sliders me-2" viewBox="0 0 16 16"><path fillRule="evenodd" d="M11.5 2a1.5 1.5 0 1 0 0 3h3a.5.5 0 0 0 0-1h-3a1.5 1.5 0 0 0 0-2zM9.05 3a2.5 2.5 0 0 1 4.9 0H16a.5.5 0 0 1 0 1h-2.05a2.5 2.5 0 0 1-4.9 0H0a.5.5 0 0 1 0-1h9.05zM4.5 7a1.5 1.5 0 1 0 0 3h3a.5.5 0 0 0 0-1h-3a1.5 1.5 0 0 0 0-2zM2.05 8a2.5 2.5 0 0 1 4.9 0H16a.5.5 0 0 1 0 1H6.95a2.5 2.5 0 0 1-4.9 0H0a.5.5 0 0 1 0-1h2.05zm9.45 4a1.5 1.5 0 1 0 0 3h3a.5.5 0 0 0 0-1h-3a1.5 1.5 0 0 0 0-2zm-2.45 1a2.5 2.5 0 0 1 4.9 0H16a.5.5 0 0 1 0 1h-2.05a2.5 2.5 0 0 1-4.9 0H0a.5.5 0 0 1 0-1h9.05z"/></svg>
            <h5 className="mb-0" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Filter Vehicles</h5>
          </div>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label fw-semibold" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Vehicle Type</label><select name="type" value={filterInputs.type} onChange={handleInputChange} className="form-select" style={{fontFamily: 'Inter, sans-serif'}}><option>All</option><option value="2-wheeler">2wheeler</option><option value="4-wheeler">4wheeler</option></select></div>
            <div className="col-md-6"><label className="form-label fw-semibold" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Color</label><input type="text" name="color" value={filterInputs.color} onChange={handleInputChange} className="form-control" placeholder="e.g., White" style={{fontFamily: 'Inter, sans-serif'}} /></div>
            <div className="col-md-6"><label className="form-label fw-semibold" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Brand</label><select name="company" value={filterInputs.company} onChange={handleInputChange} className="form-select" style={{fontFamily: 'Inter, sans-serif'}}><option value="All">All</option>{brandOptions.map(brand => (<option key={brand} value={brand}>{brand}</option>))}</select></div>
            <div className="col-md-3"><label className="form-label fw-semibold" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Min Price</label><input type="number" name="minPrice" value={filterInputs.minPrice} onChange={handleInputChange} className="form-control" placeholder="₹0" style={{fontFamily: 'Inter, sans-serif'}} /></div>
            <div className="col-md-3"><label className="form-label fw-semibold" style={{color: '#754641', fontFamily: 'Inter, sans-serif'}}>Max Price</label><input type="number" name="maxPrice" value={filterInputs.maxPrice} onChange={handleInputChange} className="form-control" placeholder="₹999999" style={{fontFamily: 'Inter, sans-serif'}} /></div>
          </div>
          <div className="mt-3 d-flex gap-2"><button type="button" className="btn btn-sm" style={{backgroundColor: '#AF5C43', borderColor: '#AF5C43', color: 'white', fontFamily: 'Inter, sans-serif'}} onClick={applyFilters}>Apply Filters</button><button type="button" className="btn btn-outline-secondary btn-sm" style={{fontFamily: 'Inter, sans-serif'}} onClick={() => setFilterInputs({type: 'All', color: '', company: 'All', minPrice: '', maxPrice: '', location: 'All'})}>Clear All</button></div>
        </div>
      )}

      {/* Vehicle Results */}
      {filteredVehicles.length === 0 ? (
        <div className="text-center py-5 my-5"><div className="mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="#6c757d" className="bi bi-search" viewBox="0 0 16 16"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/></svg></div><h4 className="text-muted mb-2" style={{fontFamily: 'Inter, sans-serif'}}>No Vehicles Found</h4><p className="text-muted mb-0" style={{fontFamily: 'Inter, sans-serif'}}>No vehicles match your current search criteria. Try adjusting your filters or search terms.</p></div>
      ) : (
        <>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {/* UPDATED: Map over paginatedVehicles */}
            {paginatedVehicles.map(v => (
              <VehicleCard key={v.vehicleId} v={v} toDetails={false} onBookClick={(veh) => setSelectedVehicle(veh)} />
            ))}
          </div>
          {/* ADDED: Pagination component */}
          <Pagination
            totalCards={filteredVehicles.length}
            cardsPerPage={CARDS_PER_PAGE}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      )}

      {selectedVehicle && (
        <BookingForm
          vehicle={selectedVehicle}
          show={!!selectedVehicle}
          onHide={() => setSelectedVehicle(null)}
        />
      )}
    </div>
  );
}