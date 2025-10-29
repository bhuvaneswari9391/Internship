package com.example.vehicleservice.models.customexceptions;


public class VehicleNotFoundException extends RuntimeException {
    public VehicleNotFoundException(String message) {
        super(message);
    }
}

