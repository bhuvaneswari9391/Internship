package com.example.vehicleservice.models.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.Base64;
import java.util.List;
import java.util.Collections;

import com.example.vehicleservice.models.pojos.Vehicle;
import com.example.vehicleservice.models.pojos.BranchAdmin;

import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Data
public class VehicleDTO {

    private String vehicleId;

    private String name;
    private String company;
    private String type;
    private String status;
    private String colour;
    private int availableQty;
    private BigDecimal pricePerOne;

    // For POST/PUT only, ignored in GET
    @JsonIgnore
    private transient MultipartFile imageFile;

    // Base64 image string for API transfer
    private String image;

    private List<BranchAdminStockDTO> stocks;

    /** Convert Entity -> DTO safely **/
    public static VehicleDTO fromEntity(Vehicle vehicle, String loggedBranchId) {
        VehicleDTO dto = new VehicleDTO();
        dto.setVehicleId(vehicle.getVehicleId());
        dto.setName(vehicle.getName());
        dto.setCompany(vehicle.getCompany());
        dto.setType(vehicle.getType());
        dto.setStatus(vehicle.getStatus());
        dto.setColour(vehicle.getColour());
        dto.setAvailableQty(vehicle.getAvailableQty());
        dto.setPricePerOne(vehicle.getPricePerOne());

        // Safe image encoding
        if (vehicle.getImage() != null && vehicle.getImage().length > 0) {
            dto.setImage(Base64.getEncoder().encodeToString(vehicle.getImage()));
        } else {
            dto.setImage(null);
        }

        // Safe stock mapping
        if (vehicle.getStocks() != null && loggedBranchId != null) {
            dto.setStocks(vehicle.getStocks().stream()
                .filter(s -> s.getBranchAdmin() != null &&
                             loggedBranchId.equals(s.getBranchAdmin().getBranchAdminId()))
                .map(BranchAdminStockDTO::fromEntity)
                .toList());
        } else {
            dto.setStocks(Collections.emptyList());
        }

        return dto;
    }

    /** Convert DTO -> Entity safely **/
    public static Vehicle toEntity(VehicleDTO dto, BranchAdmin branchAdmin) {
        Vehicle vehicle = new Vehicle();
        vehicle.setVehicleId(dto.getVehicleId());
        vehicle.setName(dto.getName());
        vehicle.setCompany(dto.getCompany());
        vehicle.setType(dto.getType());
        vehicle.setStatus(dto.getStatus());
        vehicle.setColour(dto.getColour());
        vehicle.setAvailableQty(dto.getAvailableQty());
        vehicle.setPricePerOne(dto.getPricePerOne());

        if (dto.getImage() != null && !dto.getImage().isEmpty()) {
            try {
                vehicle.setImage(Base64.getDecoder().decode(dto.getImage()));
            } catch (IllegalArgumentException e) {
                vehicle.setImage(null); // fail-safe
            }
        }

        return vehicle;
    }
}
