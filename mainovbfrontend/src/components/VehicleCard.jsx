import React from "react";

export default function VehicleCard({ v, onBookClick }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-light">
        {/* Vehicle Image */}
        {v.image && (
          <div className="ratio ratio-4x3 bg-light d-flex justify-content-center align-items-center">
            <img
              src={`data:image/jpeg;base64,${v.image}`}
              alt={v.name || "Vehicle"}
              className="img-fluid object-fit-contain p-2"
            />
          </div>
        )}

        {/* Card Body */}
        <div className="card-body d-flex flex-column text-center">
          {/* Vehicle Details */}
          <h5 className="card-title text-primary-emphasis fw-semibold mb-1">
            {v.name || "Vehicle"}
          </h5>
          <p className="card-subtitle text-muted mb-3">
            <strong>{v.company || "Unknown"}</strong>
            <br />
            Type: {v.type}
          </p>

          {/* This div pushes its content to the bottom of the card */}
          <div className="mt-auto">
            {/* Price */}
            <div className="mb-3">
              <div className="small text-muted">Starting from</div>
              <div className="fs-5 fw-bold text-primary-emphasis">
                ₹{v.pricePerOne}
              </div>
            </div>

            {/* Book Now Button */}
            {onBookClick && (
              <button
                className="btn w-100 fw-semibold btn-outline-primary"
                onClick={() => onBookClick(v)}
              >
                Book Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
