package com.example.vehicleservice.models.dao.services;

import java.util.List;

import com.example.vehicleservice.models.dto.BranchVehicleRequestDTO;

public interface VehicleRequestService {
    //admin operations
    List<BranchVehicleRequestDTO> getAllVehicleRequests();
    List<BranchVehicleRequestDTO> getAllPendingVehicleRequests();
    List<BranchVehicleRequestDTO> getVehicleRequestsByBranchAdmin(String branchAdminId);
     List<BranchVehicleRequestDTO> getVehicleRequestsByLocation(String location);

    BranchVehicleRequestDTO updateVehicleRequestStatus(int requestId, String status, int approvedQuantity);

}
