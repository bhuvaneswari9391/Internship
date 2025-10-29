package com.example.vehicleservice.models.customexceptions;

public class VehicleUnavailableException extends RuntimeException {
    public VehicleUnavailableException(String message) {
        super(message);
    }
}
