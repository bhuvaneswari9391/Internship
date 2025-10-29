package com.example.vehicleservice.models.dao.services;

import java.util.List;

import com.example.vehicleservice.models.dto.BranchAdminDTO;
import com.example.vehicleservice.models.dto.BranchVehicleRequestDTO;
import com.example.vehicleservice.models.dto.CustomerBookingDTO;
import com.example.vehicleservice.models.dto.VehicleDTO;
import com.example.vehicleservice.models.pojos.BranchAdmin;

public interface BranchAdminService {
    String addBranchAdminDetails(BranchAdmin branchAdmin);
 

    BranchVehicleRequestDTO createVehicleRequest(BranchVehicleRequestDTO requestDTO);

    List<BranchVehicleRequestDTO> getVehicleRequestsByBranchAdmin(String branchAdminId);

    List<CustomerBookingDTO> getBookingsByCustomer(String customerId);

    List<CustomerBookingDTO> getBookingsByBranchAdmin(String branchAdminId);

    CustomerBookingDTO updateBookingStatus(int bookingId, String status);

    List<CustomerBookingDTO> getBookingsByLocation(String location);
    
    boolean hasProfile(String branchAdminId);

	BranchAdminDTO getBAdminProfileById(String branchAdminId);
}


