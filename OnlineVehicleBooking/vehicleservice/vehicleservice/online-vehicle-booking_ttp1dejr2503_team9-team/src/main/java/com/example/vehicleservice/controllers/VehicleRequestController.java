package com.example.vehicleservice.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.vehicleservice.models.dao.services.BranchAdminStockService;
import com.example.vehicleservice.models.dao.services.VehicleRequestService;
import com.example.vehicleservice.models.dto.BranchAdminStockDTO;
import com.example.vehicleservice.models.dto.BranchVehicleRequestDTO;

@RestController
@RequestMapping("/admin/vehicle-requests")
public class VehicleRequestController {

    @Autowired
    private VehicleRequestService approvalService;
    @Autowired
    private BranchAdminStockService stockService;
    
    // View all pending vehicle requests from branch admins
    @GetMapping("/pending")
    public ResponseEntity<List<BranchVehicleRequestDTO>> getPendingVehicleRequests() {
        return ResponseEntity.ok(approvalService.getAllPendingVehicleRequests());
    }

    @GetMapping("/all")
    public ResponseEntity<List<BranchVehicleRequestDTO>> getAllVehicleRequests() {
    return ResponseEntity.ok(approvalService.getAllVehicleRequests());
}


@PutMapping("/request/{requestId}")
public ResponseEntity<BranchVehicleRequestDTO> processRequest(
        @PathVariable int requestId,
        @RequestParam int approvedQuantity,
        @RequestParam String status) {
	System.out.println("controller eached");
    return ResponseEntity.ok(
            approvalService.updateVehicleRequestStatus(requestId, status, approvedQuantity)
    );
}



@GetMapping("/{branchAdminId}")
public ResponseEntity<List<BranchVehicleRequestDTO>> viewRequests(@PathVariable String branchAdminId) {
    return ResponseEntity.ok(approvalService.getVehicleRequestsByBranchAdmin(branchAdminId));
}


    // 1 Get all stocks
    @GetMapping("/allstocks")
    public ResponseEntity<List<BranchAdminStockDTO>> getAllStocks() {
        List<BranchAdminStockDTO> stocks = stockService.getAllStocks();
        return ResponseEntity.ok(stocks);
    }
    // 3 Get stocks for a specific vehicle
    @GetMapping("/vehicle/{vehicleId}")
    public ResponseEntity<List<BranchAdminStockDTO>> getStocksByVehicle(@PathVariable String vehicleId) {
        List<BranchAdminStockDTO> stocks = stockService.getStocksByVehicleId(vehicleId);
        return ResponseEntity.ok(stocks);
    }

}

