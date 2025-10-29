package com.example.vehicleservice.models.dao.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.vehicleservice.models.customexceptions.*;
import com.example.vehicleservice.models.dao.services.AllUsersService;
import com.example.vehicleservice.models.dto.BranchAdminDTO;
import com.example.vehicleservice.models.dto.BranchAdminStockDTO;
import com.example.vehicleservice.models.dto.VehicleDTO;
import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.BranchAdminStock;
import com.example.vehicleservice.models.pojos.Customer;
import com.example.vehicleservice.models.pojos.Vehicle;
import com.example.vehicleservice.models.repositories.BranchAdminRepository;
import com.example.vehicleservice.models.repositories.BranchAdminStockRepository;
import com.example.vehicleservice.models.repositories.VehicleRepository;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AllUsersServiceImpl implements AllUsersService {

      @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private BranchAdminRepository branchAdminRepository;

    @Autowired
    private BranchAdminStockRepository stockRepo;


    @Override
    public List<VehicleDTO> getAllVehicles() {
        List<Vehicle> vehicles = vehicleRepository.findAll();
        return vehicles.stream()
                .map(v -> VehicleDTO.fromEntity(v, null))
                .toList();
    }

 @Override
public VehicleDTO getVehicleById(String vehicleId) {
    Vehicle vehicle = vehicleRepository.findById(vehicleId)
            .orElseThrow(() -> new VehicleNotFoundException("Vehicle not found: " + vehicleId));

    return VehicleDTO.fromEntity(vehicle,null);
}

     @Override
    public List<VehicleDTO> searchVehicles(String vehicleId, String type, BigDecimal minPrice, BigDecimal maxPrice) {
        return vehicleRepository.searchVehicles(vehicleId, type, minPrice, maxPrice).stream()
                .map(v -> VehicleDTO.fromEntity(v, null))

                .toList();
    }

    public List<String> getAllLocations() {
    return branchAdminRepository.findAllLocations();
}

    @Override                                                    //removed arg String location
    public List<VehicleDTO> getVehiclesByBranchAdminId(String loggedBranchId) {
        List<BranchAdminStock> stocks = stockRepo.findByBranchAdmin_BranchAdminId(loggedBranchId);

        // Map vehicles with their stock for this branch
        return stocks.stream()
                .map(stock -> {
                    VehicleDTO dto = VehicleDTO.fromEntity(stock.getVehicle(), null);
                    // Add only logged branch stock
                    BranchAdminStockDTO stockDTO = BranchAdminStockDTO.fromEntity(stock);
                    dto.setStocks(List.of(stockDTO));
                    return dto;
                })
                .toList();
    }
   @Override
    public BranchAdminDTO getBranchAdminByLocation(String location) {
        BranchAdmin branchAdmin = branchAdminRepository.findByLocation(location)
                .orElseThrow(() -> new IllegalArgumentException("Branch not found for location: " + location));
        return BranchAdminDTO.fromEntity(branchAdmin);
    }
     @Override
    public List<VehicleDTO> getVehiclesByLocation(String location) {
        List<Vehicle> vehicles = stockRepo.findVehiclesByBranchLocation(location);

        // Convert each Vehicle entity to VehicleDTO
        return vehicles.stream()
                .map(vehicle -> VehicleDTO.fromEntity(vehicle, null)) // null because we are not passing stock here
                .toList();
    }
  
}
