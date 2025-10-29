package com.example.vehicleservice.models.dao.services;
import java.math.BigDecimal;
import java.util.List;

import com.example.vehicleservice.models.dto.BranchAdminDTO;
import com.example.vehicleservice.models.dto.VehicleDTO;

public interface AllUsersService {

    
    List<VehicleDTO> getAllVehicles();

    VehicleDTO getVehicleById(String vehicleId);

    List<VehicleDTO> searchVehicles(String vehicleId, String type, BigDecimal minPrice, BigDecimal maxPrice);

    List<String> getAllLocations();

     BranchAdminDTO getBranchAdminByLocation(String location);  
     
    List<VehicleDTO> getVehiclesByBranchAdminId(String loggedBranchId); //no need of customer
    
    List<VehicleDTO> getVehiclesByLocation(String location);


}
