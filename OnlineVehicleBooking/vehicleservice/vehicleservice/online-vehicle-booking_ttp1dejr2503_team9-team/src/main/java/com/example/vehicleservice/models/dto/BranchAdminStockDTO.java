package com.example.vehicleservice.models.dto;

import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.BranchAdminStock;
import com.example.vehicleservice.models.pojos.Vehicle;

import lombok.Data;

@Data
public class BranchAdminStockDTO {
 //this page can be used by admin too see all stocks for branches stock
    private int stockId;
    private String branchAdminId;
    private String branchName;
    private String location;   // NEW: from BranchAdmin
    private String vehicleId;
    private String vehicleName; // Optional: from Vehicle
    private int stockQuantity;

    public static BranchAdminStockDTO fromEntity(BranchAdminStock stock) {
        BranchAdminStockDTO dto = new BranchAdminStockDTO();
        dto.setStockId(stock.getStockId());
        
        dto.setBranchAdminId(stock.getBranchAdmin().getBranchAdminId());
        dto.setBranchName(stock.getBranchAdmin().getBranchName());
        dto.setLocation(stock.getBranchAdmin().getLocation()); // Fetch location from BranchAdmin
        
        dto.setVehicleId(stock.getVehicle().getVehicleId());
        dto.setVehicleName(stock.getVehicle().getName());
        
        dto.setStockQuantity(stock.getStockQuantity());
        return dto;
    }

    public BranchAdminStock toEntity() {
        BranchAdminStock stock = new BranchAdminStock();
        stock.setStockId(this.stockId);

        BranchAdmin branchAdmin = new BranchAdmin();
        branchAdmin.setBranchAdminId(this.branchAdminId);
        stock.setBranchAdmin(branchAdmin);

        Vehicle vehicle = new Vehicle();
        vehicle.setVehicleId(this.vehicleId);
        stock.setVehicle(vehicle);

        stock.setStockQuantity(this.stockQuantity);
        return stock;
    }
}
