package com.example.vehicleservice.models.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.vehicleservice.models.pojos.Customer;
@Repository
public interface CustomerRepository extends JpaRepository<Customer, String> { }
