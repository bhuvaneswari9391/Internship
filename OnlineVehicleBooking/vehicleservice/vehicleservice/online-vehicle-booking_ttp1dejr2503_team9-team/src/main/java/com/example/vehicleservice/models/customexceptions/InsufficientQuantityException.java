package com.example.vehicleservice.models.customexceptions;


public class InsufficientQuantityException extends RuntimeException {
    public InsufficientQuantityException(String message) {
        super(message);
    }
}
