package com.example.vehicleservice.models.pojos;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "customer_booking")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CustomerBooking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "booking_id")
    private int bookingId;

    @ManyToOne
    @JoinColumn(name = "customer_id")
   // @NotNull(message = "Customer is required")
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "vehicle_id")
   // @NotNull(message = "Vehicle is required")
    private Vehicle vehicle;

    @ManyToOne
    @JoinColumn(name = "branch_admin_id")
    // @NotNull(message = "Branch admin is required")
    private BranchAdmin branchAdmin;

  
    
    @NotBlank(message = "Status is required")
    private String status;//['APPROVED', 'REJECTED',”PENDING’]


    @NotBlank(message = "Location is required")
    private String location;

    @Column(name = "booking_date")
private LocalDate bookingDate; // set only on creation

@Column(name = "last_booking_date")
private LocalDate lastBookingDate; // updated automatically

@PrePersist
protected void onCreate() {
    if (this.bookingDate == null) {
        this.bookingDate = LocalDate.now();
        this.lastBookingDate = LocalDate.now();
    }
}

@PreUpdate
protected void onUpdate() {
    this.lastBookingDate = LocalDate.now();
}

}

//Vehicle has a location (String).

// BranchAdmin has a location (String).

// When a customer books a vehicle, the system should:

// Get the location of the chosen Vehicle.

// Find the BranchAdmin whose location matches the vehicle’s location.

// Set this BranchAdmin in the booking.

