package com.example.vehicleservice.models.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.vehicleservice.models.pojos.Users;

public interface UsersRepository extends JpaRepository<Users, String> {
    List<Users> findByStatus(String status); // For Admin approval screen
    List<Users> findByRoleAndStatus(String role, String status); // Optional filtering
}
