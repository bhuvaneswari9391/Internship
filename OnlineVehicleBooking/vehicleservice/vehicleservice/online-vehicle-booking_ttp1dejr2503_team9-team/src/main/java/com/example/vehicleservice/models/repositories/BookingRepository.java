package com.example.vehicleservice.models.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.vehicleservice.models.pojos.CustomerBooking;

import java.util.List;

public interface BookingRepository extends JpaRepository<CustomerBooking, Integer> {
    List<CustomerBooking> findByCustomer_CustomerId(String customerId);
}
