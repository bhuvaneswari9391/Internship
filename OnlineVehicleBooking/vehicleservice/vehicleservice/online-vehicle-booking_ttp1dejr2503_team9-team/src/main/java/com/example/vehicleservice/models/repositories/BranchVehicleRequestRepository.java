package com.example.vehicleservice.models.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.BranchVehicleRequest;

public interface BranchVehicleRequestRepository extends JpaRepository<BranchVehicleRequest, Integer> {
    List<BranchVehicleRequest> findByStatus(String status);
    List<BranchVehicleRequest> findByBranchAdmin_BranchAdminId(String branchAdminId);
    //   List<BranchVehicleRequest> findByBranchAdmin(BranchAdmin branchAdmin);
  List<BranchVehicleRequest> findByBranchAdmin_Location(String location);
  Optional<BranchVehicleRequest> findByBranchAdmin_BranchAdminIdAndVehicle_VehicleIdAndStatus(
		    String branchAdminId, String vehicleId, String status);


}

