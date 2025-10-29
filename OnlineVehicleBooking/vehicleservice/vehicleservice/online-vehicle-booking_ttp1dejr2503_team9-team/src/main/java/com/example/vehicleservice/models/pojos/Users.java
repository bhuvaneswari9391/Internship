package com.example.vehicleservice.models.pojos;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;

import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Users {

    @Id
    @Column(name = "user_id")
    @NotBlank(message = "User ID is required")
    private String userId;

    @NotBlank(message = "Password is required")
    private String password;

    @NotBlank(message = "Role is required")
    //@Pattern(regexp = "ADMIN|BRANCH_ADMIN|CUSTOMER", message = "Role must be ADMIN, BRANCH_ADMIN, or CUSTOMER")
    private String role;

    //@NotBlank(message = "Status is required")
    //@Pattern(regexp = "PENDING|APPROVED|REJECTED", message = "Status must be PENDING, APPROVED, or REJECTED")
    private String status;
}

