package com.example.vehicleservice.models.customexceptions;

public class VehicleAvailabilityException extends RuntimeException {
    public VehicleAvailabilityException(String message) {
        super(message);
    }
}
