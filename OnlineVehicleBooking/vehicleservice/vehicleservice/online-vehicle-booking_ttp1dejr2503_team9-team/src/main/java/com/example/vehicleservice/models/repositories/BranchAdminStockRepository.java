package com.example.vehicleservice.models.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.example.vehicleservice.models.pojos.BranchAdminStock;
import com.example.vehicleservice.models.pojos.Vehicle;

@Repository
public interface BranchAdminStockRepository extends JpaRepository<BranchAdminStock,String> {

    // Example: find all stock entries for a specific branch admin
    List<BranchAdminStock> findByBranchAdmin_BranchAdminId(String branchAdminId);

    // Get stock by vehicle id
    List<BranchAdminStock> findByVehicle_VehicleId(String vehicleId);

    // Get stock by branch admin id and vehicle id
    Optional<BranchAdminStock> findByBranchAdmin_BranchAdminIdAndVehicle_VehicleId(String branchAdminId, String vehicleId);

     @Query("SELECT s.vehicle FROM BranchAdminStock s WHERE s.branchAdmin.location = :location")
    List<Vehicle> findVehiclesByBranchLocation(@Param("location") String location);

    

}

