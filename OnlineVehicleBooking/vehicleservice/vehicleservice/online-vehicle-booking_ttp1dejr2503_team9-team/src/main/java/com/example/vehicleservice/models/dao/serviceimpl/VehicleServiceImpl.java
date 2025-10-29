package com.example.vehicleservice.models.dao.serviceimpl;

import com.example.vehicleservice.models.customexceptions.VehicleNotFoundException;
import com.example.vehicleservice.models.dao.services.VehicleService;
import com.example.vehicleservice.models.dto.VehicleDTO;
import com.example.vehicleservice.models.pojos.Vehicle;
import com.example.vehicleservice.models.repositories.VehicleRepository;

import com.example.vehicleservice.models.repositories.BranchAdminRepository;
import java.util.Base64;
import java.util.Optional;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class VehicleServiceImpl implements VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;
    @Autowired
    private BranchAdminRepository branchAdminRepository;
    
	    
	@Override
	public VehicleDTO getVehicleById(String vehicleId) {
	    Vehicle vehicle = vehicleRepository.findById(vehicleId)
	            .orElseThrow(() -> new VehicleNotFoundException("Vehicle not found: " + vehicleId));
	
	    return VehicleDTO.fromEntity(vehicle,null);
	}
	
	@Override
	public VehicleDTO addVehicle(VehicleDTO vehicleDTO) {
	
	    Vehicle vehicle = VehicleDTO.toEntity(vehicleDTO, null);
	
	    if (vehicle.getVehicleId() == null || vehicle.getVehicleId().isBlank()) {
	        String shortId = UUID.randomUUID().toString().substring(0, 4); 
	        String vehicleCode = "Vehicle-" + shortId;
	        vehicle.setVehicleId(vehicleCode);
	    }
	
	    Vehicle savedVehicle = vehicleRepository.save(vehicle);
	
	    return VehicleDTO.fromEntity(savedVehicle, null);
	}
	
	
	
	
	@Override
	public VehicleDTO editVehicle(String vehicleId, VehicleDTO vehicleDTO) {
	    Vehicle vehicle = vehicleRepository.findById(vehicleId)
	            .orElseThrow(() -> new VehicleNotFoundException(
	                    "Vehicle with ID " + vehicleId + " not found"
	            ));
	
	    vehicle.setName(vehicleDTO.getName());
	    vehicle.setCompany(vehicleDTO.getCompany());
	    vehicle.setPricePerOne(vehicleDTO.getPricePerOne());
	    vehicle.setAvailableQty(vehicleDTO.getAvailableQty());
	    vehicle.setColour(vehicleDTO.getColour());
	    vehicle.setType(vehicleDTO.getType());
	    vehicle.setStatus(vehicleDTO.getStatus());
	
	    if (vehicleDTO.getImage() != null) {
	        vehicle.setImage(Base64.getDecoder().decode(vehicleDTO.getImage()));
	    }
	
	    Vehicle updated = vehicleRepository.save(vehicle);
	    return VehicleDTO.fromEntity(updated, null);
	}





   













}

