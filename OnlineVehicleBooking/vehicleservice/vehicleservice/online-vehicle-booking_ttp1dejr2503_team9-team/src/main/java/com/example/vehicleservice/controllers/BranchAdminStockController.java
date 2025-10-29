package com.example.vehicleservice.controllers;

import com.example.vehicleservice.models.dao.services.BranchAdminStockService;
import com.example.vehicleservice.models.dto.BranchAdminStockDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("admin/badmin/branch-stock")
public class BranchAdminStockController {

    @Autowired
    private BranchAdminStockService stockService;

    // // 1 Get all stocks
     @GetMapping("/all")
     public ResponseEntity<List<BranchAdminStockDTO>> getAllStocks() {
         List<BranchAdminStockDTO> stocks = stockService.getAllStocks();
         return ResponseEntity.ok(stocks);
     }

    // 2 Get stocks for a specific branch admin
    @GetMapping("/branch/{branchAdminId}")
    public ResponseEntity<List<BranchAdminStockDTO>> getStocksByBranchAdmin(@PathVariable String branchAdminId) {
        List<BranchAdminStockDTO> stocks = stockService.getStocksByBranchAdminId(branchAdminId);
        return ResponseEntity.ok(stocks);
    }

     // 3 Get stocks for a specific vehicle
     @GetMapping("/vehicle/{vehicleId}")
     public ResponseEntity<List<BranchAdminStockDTO>> getStocksByVehicle(@PathVariable String vehicleId) {
         List<BranchAdminStockDTO> stocks = stockService.getStocksByVehicleId(vehicleId);
         return ResponseEntity.ok(stocks);
     }

    // 4 Get stock for a specific branch and vehicle
    @GetMapping("/branch/{branchAdminId}/vehicle/{vehicleId}")
    public ResponseEntity<BranchAdminStockDTO> getStockByBranchAndVehicle(
            @PathVariable String branchAdminId,
            @PathVariable String vehicleId) {
        BranchAdminStockDTO stock = stockService.getStockByBranchAdminIdAndVehicleId(branchAdminId, vehicleId);
        return ResponseEntity.ok(stock);
    }
}
