package com.example.vehicleservice.models.customexceptions;

public class BranchAdminNotFoundException extends RuntimeException {
    public BranchAdminNotFoundException(String message) {
        super(message);
    }
}

