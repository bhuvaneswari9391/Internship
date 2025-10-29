package com.example.vehicleservice.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.vehicleservice.models.dao.services.AllUsersService;
import com.example.vehicleservice.models.dao.services.BranchAdminService;
import com.example.vehicleservice.models.dto.BranchAdminDTO;
import com.example.vehicleservice.models.dto.BranchVehicleRequestDTO;
import com.example.vehicleservice.models.dto.CustomerBookingDTO;
import com.example.vehicleservice.models.dto.VehicleDTO;
import com.example.vehicleservice.models.pojos.BranchAdmin;

import java.util.List;

@RestController
@RequestMapping("/badmin")
public class BadminController {


    @Autowired
    private BranchAdminService branchAdminService;
    @Autowired
    private AllUsersService allUsersService;

    @PostMapping("/addBranchAdmin")
    public ResponseEntity<String> addBranchAdminDetails(@RequestBody BranchAdmin branchAdmin) {
        try {
            String result = branchAdminService.addBranchAdminDetails(branchAdmin);
            return ResponseEntity.status(HttpStatus.CREATED).body(result);
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("BranchAdmin addition failed: " + ex.getMessage());
        }
    }
@PostMapping("/request-vehicle")
public ResponseEntity<BranchVehicleRequestDTO> requestVehicle(@RequestBody BranchVehicleRequestDTO requestDTO) {
    return ResponseEntity.ok(branchAdminService.createVehicleRequest(requestDTO));
}   

    @GetMapping("/request-vehicle/{branchAdminId}")
public ResponseEntity<List<BranchVehicleRequestDTO>> viewRequests(@PathVariable String branchAdminId) {
    return ResponseEntity.ok(branchAdminService.getVehicleRequestsByBranchAdmin(branchAdminId));
}

    @GetMapping("/branch/{branchAdminId}")
    public List<CustomerBookingDTO> getBookingsByBranchAdmin(@PathVariable String branchAdminId) {
        return branchAdminService.getBookingsByBranchAdmin(branchAdminId);
    }

    @PutMapping("/updateStatus/{bookingId}")
    public ResponseEntity<CustomerBookingDTO> updateBookingStatus(@PathVariable int bookingId, @RequestParam String status) {
        return ResponseEntity.ok(branchAdminService.updateBookingStatus(bookingId, status));
    }

    @GetMapping("/customer/{customerId}")
    public List<CustomerBookingDTO> getBookingsByCustomer(@PathVariable String customerId) {
        return branchAdminService.getBookingsByCustomer(customerId);
    }


    
@GetMapping("/bookings-by-location") //branchadmin booking 
public ResponseEntity<List<CustomerBookingDTO>> getBookingsByLocation(
        @RequestParam String location) {

    List<CustomerBookingDTO> bookings = branchAdminService.getBookingsByLocation(location);
    return ResponseEntity.ok(bookings);
}
   


@GetMapping("/by-branchadmin")
public ResponseEntity<List<VehicleDTO>> getVehiclesByBranchAdmin(@RequestParam String branchAdminId) {
    List<VehicleDTO> vehicles = allUsersService.getVehiclesByBranchAdminId(branchAdminId);
    if (vehicles.isEmpty()) {
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
    return new ResponseEntity<>(vehicles, HttpStatus.OK);
}

@GetMapping("/has-profile")
public ResponseEntity<Boolean> hasProfile(@RequestParam String branchAdminId) {
    boolean exists = branchAdminService.hasProfile(branchAdminId);
    return ResponseEntity.ok(exists);
}

@GetMapping("/profile")
public ResponseEntity<BranchAdminDTO> getBAdminProfile(@RequestParam String branchAdminId) {
    BranchAdminDTO profileDto = branchAdminService.getBAdminProfileById(branchAdminId);
    return ResponseEntity.ok(profileDto);
}

}
