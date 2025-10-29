package com.example.vehicleservice.models.dao.services;

import java.math.BigDecimal;
import java.util.List;

import com.example.vehicleservice.models.dto.VehicleDTO;
import com.example.vehicleservice.models.pojos.Vehicle;

public interface VehicleService {
    

    // admin operations
	VehicleDTO getVehicleById (String vehicleId) ;

    VehicleDTO addVehicle(VehicleDTO vehicleDTO);

    VehicleDTO editVehicle(String vehicleId, VehicleDTO vehicleDTO);

  


}
