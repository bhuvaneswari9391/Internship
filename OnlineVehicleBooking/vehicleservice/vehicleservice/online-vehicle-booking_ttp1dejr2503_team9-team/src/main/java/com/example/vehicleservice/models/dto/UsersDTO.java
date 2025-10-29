package com.example.vehicleservice.models.dto;
import com.example.vehicleservice.models.pojos.Users;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
public class UsersDTO {

    private String userId;

    // private String password;

    private String role; //['ADMIN', 'BRANCH_ADMIN','CUSTOMER’]
    
    private String status; //['PENDING', 'APPROVED', 'REJECTED’]
 public static UsersDTO fromEntity(Users user) {
        UsersDTO dto = new UsersDTO();
        dto.setUserId(user.getUserId());
        dto.setRole(user.getRole());
        dto.setStatus(user.getStatus());
        return dto;
    }
     public Users toEntity() {
        Users entity = new Users();
        entity.setUserId(this.userId);
        entity.setRole(this.role);
        entity.setStatus(this.status);
        return entity;
    }
}

