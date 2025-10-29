import { useEffect, useState } from "react";
import { getAllVehicles, requestVehicle } from "../../api/api";
import { getUserId } from "../../utils/auth";

export default function Home() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState(null);

  // Load vehicles
  useEffect(() => {
    const loadVehicles = async () => {
      try {
        const data = await getAllVehicles();
        setVehicles(data || []);
      } catch (err) {
        setError(err?.response?.data || err.message);
      }
    };
    loadVehicles();
  }, []);

  // Handle request submit
  const handleRequest = async (e) => {
    e.preventDefault();

    if (selectedVehicle.availableQty === 0) {
      alert("🚫 Not available. Stock is 0.");
      setSelectedVehicle(null); // close modal
      return;
    }

    try {
      await requestVehicle({
        branchAdminId: getUserId(),
        vehicleId: selectedVehicle.vehicleId,
        quantity: quantity,
      });

      // ✅ update status locally
      setVehicles((prev) =>
        prev.map((v) =>
          v.vehicleId === selectedVehicle.vehicleId
            ? { ...v, status: "PENDING" }
            : v
        )
      );

      setQuantity("");
      setSelectedVehicle(null);
      alert("✅ Request sent to admin!");
    } catch (err) {
      const msg = err?.response?.data || err.message;

      if (
        typeof msg === "string" &&
        msg.includes("Duplicate request: A pending request for this vehicle already exists")
      ) {
        alert("⚠️ You already have a pending request for this vehicle!");
        setSelectedVehicle(null); // ✅ close modal
      } else {
        setError(msg); // unexpected errors
      }
    }
  };

  const getImageSrc = (v) => {
    if (v.imageUrl) return v.imageUrl;
    if (v.image) return `data:image/jpeg;base64,${v.image}`;
    return "https://via.placeholder.com/300x180?text=No+Image";
  };

  return (
    <div className="container mt-4">
      {/* Only show unexpected errors */}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        {vehicles.map((v) => (
          <div key={v.vehicleId} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={getImageSrc(v)}
                alt={v.name}
                className="card-img-top"
                style={{
                  height: "180px",
                  objectFit: "cover",
                  filter: v.availableQty === 0 ? "grayscale(80%)" : "none", // dim image if not available
                }}
              />
              <div className="card-body">
                <h5 className="card-title">{v.name}</h5>
                <p className="card-text">
                  <strong>Company:</strong> {v.company} <br />
                  <strong>Price:</strong> {v.pricePerOne} <br />
                  <strong>Available:</strong> {v.availableQty} <br />
<strong>Status:</strong>{" "}
<span
  className={
    v.availableQty > 0
      ? "badge bg-success"
      : "badge bg-danger"
  }
>
  {v.availableQty > 0 ? "AVAILABLE" : "NOT AVAILABLE"}
</span>
                </p>

                <button
                  className="btn btn-outline-primary w-100"
                  disabled={v.status === "PENDING" || v.availableQty === 0}
                  onClick={() => {
                    if (v.availableQty === 0) {
                      alert("🚫 Not available. Stock is 0.");
                      return;
                    }
                    setSelectedVehicle(v);
                  }}
                >
                  {v.availableQty === 0
                    ? "Not Available"
                    : v.status === "PENDING"
                    ? "Request Pending"
                    : "Request"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedVehicle && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleRequest}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    Request Vehicle: {selectedVehicle.name}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setSelectedVehicle(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>
                    <strong>Vehicle ID:</strong> {selectedVehicle.vehicleId}
                  </p>
                  <div className="mb-3">
                    <label className="form-label">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSelectedVehicle(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Send Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
