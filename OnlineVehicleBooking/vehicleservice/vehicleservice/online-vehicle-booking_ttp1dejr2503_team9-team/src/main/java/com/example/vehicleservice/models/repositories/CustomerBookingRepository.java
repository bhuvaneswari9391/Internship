package com.example.vehicleservice.models.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.vehicleservice.models.pojos.CustomerBooking;
import com.example.vehicleservice.models.pojos.Vehicle;

import java.util.List;
import java.util.Optional;

public interface CustomerBookingRepository extends JpaRepository<CustomerBooking, Integer> {

    List<CustomerBooking> findByBranchAdmin_BranchAdminId(String branchAdminId);

    List<CustomerBooking> findByCustomer_CustomerId(String customerId);

        List<CustomerBooking> findByLocation(String location);
        
        boolean existsByCustomer_CustomerIdAndVehicle_VehicleIdAndStatus(String customerId, String vehicleId, String status);




   
}
