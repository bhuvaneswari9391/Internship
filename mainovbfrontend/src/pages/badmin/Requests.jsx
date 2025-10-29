import { useEffect, useState } from "react";
import { viewRequests, requestVehicle } from "../../api/api";
import { getUserId } from "../../utils/auth";

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({ vehicleId: "", quantity: "" });
  const [error, setError] = useState(null);

  const loadRequests = async () => {
    try {
      setError(null);
      const data = await viewRequests(getUserId());
      setRequests(data || []);
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await requestVehicle({
        branchAdminId: getUserId(),
        vehicleId: form.vehicleId,
        quantity: form.quantity,
      });
      setForm({ vehicleId: "", quantity: "" });
      loadRequests();
    } catch (err) {
      setError(err?.response?.data || err.message);
    }
  };

  return (
    <div className="card p-3 mt-5 shadow-sm">
      <h5 className="mb-3">Vehicle Requests</h5>
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="row g-2 mb-3" onSubmit={handleSubmit}>
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Vehicle ID"
            value={form.vehicleId}
            onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}
            required
          />
        </div>
        <div className="col-md-5">
          <input
            type="number"
            className="form-control"
            placeholder="Quantity"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100">
            Request
          </button>
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-sm align-middle">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Vehicle ID</th>
              <th>Quantity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.length ? (
              requests.map((r) => (
                <tr key={r.requestId}>
                  <td>{r.requestId}</td>
                  <td>{r.vehicleId}</td>
                  <td>{r.quantity}</td>
                  <td>{r.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center text-muted">
                  No requests found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
