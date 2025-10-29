package com.example.vehicleservice.models.repositories;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.vehicleservice.models.pojos.Vehicle;
@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, String> {

	@Query("SELECT v FROM Vehicle v WHERE " +
		       "(:vehicleId IS NULL OR v.vehicleId = :vehicleId) AND " +
		       "(:type IS NULL OR v.type = :type) AND " +
		       "(:minPrice IS NULL OR v.pricePerOne >= :minPrice) AND " +
		       "(:maxPrice IS NULL OR v.pricePerOne <= :maxPrice)")
		List<Vehicle> searchVehicles(
		        @Param("vehicleId") String vehicleId,
		        @Param("type") String type,
		        @Param("minPrice") BigDecimal minPrice,
		        @Param("maxPrice") BigDecimal maxPrice
		);



}

