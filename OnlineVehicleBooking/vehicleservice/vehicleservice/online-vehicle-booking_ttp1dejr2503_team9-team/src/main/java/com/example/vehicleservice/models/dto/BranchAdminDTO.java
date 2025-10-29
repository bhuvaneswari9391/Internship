package com.example.vehicleservice.models.dto;
import com.example.vehicleservice.models.pojos.BranchAdmin;

import lombok.Data;
import lombok.ToString;

@Data
@ToString(exclude = "stocks")
public class BranchAdminDTO {
    private String branchAdminId;
    private String branchName;
    private String location;
    private UsersDTO user;

    public static BranchAdminDTO fromEntity(BranchAdmin branchAdmin) {
        BranchAdminDTO dto = new BranchAdminDTO();
        dto.setBranchAdminId(branchAdmin.getUser().getUserId());
        dto.setBranchName(branchAdmin.getBranchName());
        dto.setLocation(branchAdmin.getLocation());
        dto.setUser(UsersDTO.fromEntity(branchAdmin.getUser()));
        return dto;
    }
     public BranchAdmin toEntity() {
        BranchAdmin entity = new BranchAdmin();
        entity.setBranchAdminId(this.branchAdminId);
        entity.setBranchName(this.branchName);
        entity.setLocation(this.location);
        entity.setUser(this.user != null ? this.user.toEntity() : null);
        return entity;
    }
}
