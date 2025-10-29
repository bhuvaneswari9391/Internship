package com.example.vehicleservice.models.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.CustomerBooking;
import com.fasterxml.jackson.annotation.JsonFormat;

@Data
public class CustomerBookingDTO {
    private int bookingId;
    private CustomerDTO customer;
    private VehicleDTO vehicle;
    private BranchAdminDTO branchAdmin;
    private String status;
    private String location; //user input 

@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")
    private LocalDate bookingDate; // set only on creation
@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")
    private LocalDate lastBookingDate; // updated automatically

   
public static CustomerBookingDTO fromEntity(CustomerBooking booking) {
    CustomerBookingDTO dto = new CustomerBookingDTO();
    dto.setBookingId(booking.getBookingId());
    dto.setCustomer(CustomerDTO.fromEntity(booking.getCustomer()));

    dto.setVehicle(VehicleDTO.fromEntity(booking.getVehicle(),null));
    dto.setBranchAdmin(BranchAdminDTO.fromEntity(booking.getBranchAdmin()));
    dto.setStatus(booking.getStatus());
    dto.setLocation(booking.getLocation());
    dto.setBookingDate(booking.getBookingDate());
    dto.setLastBookingDate(booking.getLastBookingDate());

    return dto;
}


   public CustomerBooking toEntity() {
    CustomerBooking booking = new CustomerBooking();
    booking.setBookingId(this.bookingId);
    booking.setCustomer(this.customer != null ? this.customer.toEntity() : null);

    // Convert branchAdmin DTO to entity first
    BranchAdmin branchAdminEntity = this.branchAdmin != null ? this.branchAdmin.toEntity() : null;
    booking.setBranchAdmin(branchAdminEntity);

    // Pass branchAdminEntity to vehicle's toEntity method
  booking.setVehicle(this.vehicle != null ? VehicleDTO.toEntity(this.vehicle, branchAdminEntity) : null);

    booking.setStatus(this.status);
    booking.setLocation(this.location);
    booking.setBookingDate(this.bookingDate);
    booking.setLastBookingDate(this.lastBookingDate);
    return booking;
}

}
