package com.example.vehicleservice.controllers;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.vehicleservice.models.dao.services.AllUsersService;
import com.example.vehicleservice.models.dto.BranchAdminDTO;
import com.example.vehicleservice.models.dto.VehicleDTO;


@RestController
@RequestMapping("/vehicle/users")
public class AllUsersController {
   
    @Autowired
    private AllUsersService allUsersService;

    @GetMapping("/all")
    public ResponseEntity<List<VehicleDTO>> getAllVehicles() {
        List<VehicleDTO> vehicles = allUsersService.getAllVehicles();
        System.out.println("All vehicles: " );
        if (vehicles.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }

        return new ResponseEntity<>(vehicles, HttpStatus.OK);
    }

    @GetMapping("/{vehicleId}")
    public ResponseEntity<VehicleDTO> getVehicleById(@PathVariable String vehicleId) {
        VehicleDTO vehicle = allUsersService.getVehicleById(vehicleId);
        return ResponseEntity.ok(vehicle);
    }


    @GetMapping("/search")
    public ResponseEntity<List<VehicleDTO>> searchVehicles(
            @RequestParam(required = false) String vehicleId,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice
            ) {

        List<VehicleDTO> results = allUsersService.searchVehicles(vehicleId, type, minPrice, maxPrice);
        return new ResponseEntity<>(results, HttpStatus.OK);
    }


     @GetMapping("/locations")
    public ResponseEntity<List<String>> getAllLocations() {
        return ResponseEntity.ok(allUsersService.getAllLocations());
    }

   
    @GetMapping("/by-branch/{branchId}/vehicles")
    public ResponseEntity<List<VehicleDTO>> getVehiclesByBranchAdminId(@PathVariable String branchId) {
        // Assuming branchId is from logged-in branch admin
        List<VehicleDTO> vehicles = allUsersService.getVehiclesByBranchAdminId(  branchId);
        return ResponseEntity.ok(vehicles);
    }

   

    @GetMapping("/vehicles")
    public ResponseEntity<List<VehicleDTO>> getVehiclesByBranchLocation(
            @RequestParam String location) {

        List<VehicleDTO> vehicles = allUsersService.getVehiclesByLocation(location);

        if (vehicles.isEmpty()) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.ok(vehicles);
    }
    
    
    @GetMapping("/branch/{location}")
    public ResponseEntity<BranchAdminDTO> getBranchByLocation(@PathVariable String location) {
        return ResponseEntity.ok(allUsersService.getBranchAdminByLocation(location));
    }

}
