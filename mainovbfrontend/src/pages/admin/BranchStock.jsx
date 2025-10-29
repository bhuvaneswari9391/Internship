import { useState, useEffect } from "react";
import { getAllStocks } from "../../api/api";

export default function BranchStock() {
  const [allStockRows, setAllStockRows] = useState([]);
  const [locations, setLocations] = useState([]);
  const [vehicleNames, setVehicleNames] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedVehicle, setSelectedVehicle] = useState("All");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const loadAllStocks = async () => {
      try {
        setBusy(true);
        setError(null);
        const data = Array.isArray(await getAllStocks()) ? await getAllStocks() : [];
        setAllStockRows(data);

        const uniqueLocations = [...new Set(data.map(item => item.location).filter(Boolean))];
        const uniqueVehicles = [...new Set(data.map(item => item.vehicleName).filter(Boolean))];
        setLocations(uniqueLocations);
        setVehicleNames(uniqueVehicles);
      } catch (err) {
        setError(err?.response?.data || err.message);
      } finally {
        setBusy(false);
      }
    };
    loadAllStocks();
  }, []);

  const handleReset = () => {
    setSelectedLocation("All");
    setSelectedVehicle("All");
    setCurrentPage(1);
  };

  const filteredRows = allStockRows.filter((row) => {
    const locationMatch = selectedLocation === "All" || row.location === selectedLocation;
    const vehicleMatch = selectedVehicle === "All" || row.vehicleName === selectedVehicle;
    return locationMatch && vehicleMatch;
  });

  // Pagination calculations
  const indexOfLastRow = currentPage * itemsPerPage;
  const indexOfFirstRow = indexOfLastRow - itemsPerPage;
  const currentRows = filteredRows.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredRows.length / itemsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="mb-3">Branch Stock</h5>
      {error && <div className="alert alert-danger">{String(error)}</div>}

      <div className="row g-2 mb-3 align-items-end">
        <div className="col-md-4">
          <label className="form-label">Location</label>
          <select
            className="form-select"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            disabled={busy}
          >
            <option value="All">All Locations</option>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label">Vehicle</label>
          <select
            className="form-select"
            value={selectedVehicle}
            onChange={(e) => setSelectedVehicle(e.target.value)}
            disabled={busy}
          >
            <option value="All">All Vehicles</option>
            {vehicleNames.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <button
            type="button"
            className="btn btn-primary w-100"
            onClick={handleReset}
            disabled={busy}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-sm align-middle">
          <thead>
            <tr>
              <th>Location</th>
              <th>Vehicle</th>
              <th>Available Stock</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((row, i) => (
                <tr key={row.stockId ?? i}>
                  <td>{row.location || "N/A"}</td>
                  <td>{row.vehicleName || "Unknown"}</td>
                  <td>{row.stockQuantity}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="text-center text-muted">
                  {busy ? "Loading…" : "No stock data found for the selected filters"}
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
        <button
          className="page-link rounded-pill"
          onClick={() => handlePageChange(currentPage - 1)}
          aria-label="Previous"
          style={{ color: "#754641", borderColor: "#754641" }}
        >
          <i className="bi bi-chevron-left" style={{ color: "#754641" }}></i>
        </button>
      </li>

      {/* Page Info */}
      <li className="page-item">
        <span className="page-link border-0 bg-transparent text-dark">
          Page {currentPage} of {totalPages}
        </span>
      </li>

      {/* Next */}
      <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
        <button
          className="page-link rounded-pill"
          onClick={() => handlePageChange(currentPage + 1)}
          aria-label="Next"
          style={{ color: "#754641", borderColor: "#754641" }}
        >
          <i className="bi bi-chevron-right" style={{ color: "#754641" }}></i>
        </button>
      </li>
    </ul>
  </nav>
)}

    </div>
  );
}
