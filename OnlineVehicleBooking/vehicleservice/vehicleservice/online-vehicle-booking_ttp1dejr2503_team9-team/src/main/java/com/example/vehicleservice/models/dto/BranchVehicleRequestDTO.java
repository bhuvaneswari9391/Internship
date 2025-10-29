package com.example.vehicleservice.models.dto;

import java.time.LocalDate;

import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.BranchVehicleRequest;
import com.example.vehicleservice.models.pojos.Vehicle;
import com.fasterxml.jackson.annotation.JsonFormat;

import lombok.Data;

@Data
public class BranchVehicleRequestDTO {

    private int requestId;
    private String branchAdminId;  // Only ID needed
    private String vehicleId;      // Only ID needed
    private int quantity;
    private int approvedQuantity;
    private String status;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd-MM-yyyy")
    private LocalDate requestDate;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd-MM-yyyy")
    private LocalDate lastUpdateDate;

    private int availableQty; // for frontend display
    private String vehicleName; // ✅ Added
    private byte[] image;      // ✅ Added

    // Convert from Entity to DTO
    public static BranchVehicleRequestDTO fromEntity(BranchVehicleRequest request) {
        BranchVehicleRequestDTO dto = new BranchVehicleRequestDTO();
        dto.setRequestId(request.getRequestId());
        dto.setBranchAdminId(request.getBranchAdmin() != null ? request.getBranchAdmin().getBranchAdminId() : null);
        dto.setVehicleId(request.getVehicle() != null ? request.getVehicle().getVehicleId() : null);
        dto.setQuantity(request.getQuantity());
        dto.setApprovedQuantity(request.getApprovedQuantity());
        dto.setStatus(request.getStatus());
        dto.setRequestDate(request.getRequestDate());
        dto.setLastUpdateDate(request.getLastUpdateDate());

        if (request.getVehicle() != null) {
          dto.setAvailableQty(request.getVehicle().getAvailableQty());
          dto.setVehicleName(request.getVehicle().getName());

          if (request.getVehicle().getImage() != null) {
              dto.setImage(request.getVehicle().getImage());
          }
      }
        return dto;
    }

    // Convert from DTO to Entity (safe for minimal input)
    public BranchVehicleRequest toEntity() {
        BranchVehicleRequest entity = new BranchVehicleRequest();
        entity.setRequestId(this.requestId);
        entity.setQuantity(this.quantity);
        entity.setApprovedQuantity(this.approvedQuantity > 0 ? this.approvedQuantity : 0);
        entity.setStatus(this.status != null ? this.status : "PENDING");
        entity.setRequestDate(this.requestDate != null ? this.requestDate : LocalDate.now());
        entity.setLastUpdateDate(this.lastUpdateDate != null ? this.lastUpdateDate : LocalDate.now());

        return entity;
    }
}