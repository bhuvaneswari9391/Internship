package com.example.vehicleservice.models.pojos;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "branch_admin_stock")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BranchAdminStock {

    @Id
      @GeneratedValue(strategy = GenerationType.IDENTITY)

    @Column(name = "stock_id")
    private int stockId;
//     @PrePersist
// public void generateId() {
//      if (this.stockId == null) {
//         String branchIdPart = (branchAdmin != null && branchAdmin.getBranchAdminId() != null)
//                 ? branchAdmin.getBranchAdminId()
//                 : "UNKNOWN";
//         this.stockId = branchIdPart + "-STOCK-" + java.util.UUID.randomUUID().toString();
//     }
// }
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "branch_admin_id", nullable = false)
   // @NotNull(message = "Branch Admin is required")
    private BranchAdmin branchAdmin;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", nullable = false)
   // @NotNull(message = "Vehicle is required")
    private Vehicle vehicle; 

    @Column(name = "stock_quantity")
    @Min(value = 0, message = "Stock quantity cannot be negative")
    private int stockQuantity;
}
