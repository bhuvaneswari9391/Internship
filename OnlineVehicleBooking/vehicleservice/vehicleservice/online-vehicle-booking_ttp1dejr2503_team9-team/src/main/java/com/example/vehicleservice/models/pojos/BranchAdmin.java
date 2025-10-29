package com.example.vehicleservice.models.pojos;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "branch_admin")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BranchAdmin {

	@Id
    @Column(name = "branch_admin_id")
    @NotBlank(message = "Branch Admin ID is required")
    private String branchAdminId;

    @Column(name = "branch_name")
    @NotBlank(message = "Branch name is required")
    private String branchName;

    @NotBlank(message = "Location is required")
    private String location;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "branch_admin_id", unique = true)
    private Users user;

    @OneToMany(mappedBy = "branchAdmin", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JsonIgnore
private List<BranchAdminStock> stocks;


}



