package com.example.vehicleservice.models.pojos;
import java.time.LocalDate;
import java.time.LocalDateTime;


import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "branch_vehicle_request")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BranchVehicleRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "request_id")
    private int requestId;    

    @ManyToOne
    @JoinColumn(name = "branch_admin_id")
   // @NotNull(message = "Branch Admin is required")
    private BranchAdmin branchAdmin;

    @ManyToOne
    @JoinColumn(name = "vehicle_id")
  //  @NotNull(message = "Vehicle is required")
    private Vehicle vehicle;

    @Min(value = 1, message = "Requested quantity must be at least 1")
    private int quantity;
    
    @Column(name = "Approved_quantity")
    @Min(value = 0, message = "Approved quantity cannot be negative")
    private int approvedQuantity;
    
    @NotBlank(message = "Status is required")
    @Pattern(regexp = "APPROVED|REJECTED|PARTIALLY_APPROVED|PENDING", message = "Status must be APPROVED, REJECTED, or PARTIALLY_APPROVED")
    private String status;//['APPROVED', 'REJECTED',”PENDING’]

   @Column(name = "request_date")
private LocalDate requestDate; // set only on creation

@Column(name = "last_update_date")
private LocalDate lastUpdateDate; // updated automatically
    @PrePersist
    protected void onCreate() {
        if (this.requestDate == null) {
        this.requestDate = LocalDate.now();
        this.lastUpdateDate = LocalDate.now();
        }
    }

    @PreUpdate
    protected void onUpdate() {
        this.lastUpdateDate = LocalDate.now();
    }
}

