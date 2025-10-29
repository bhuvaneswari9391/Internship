package com.example.vehicleservice.controllers;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.Base64;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.vehicleservice.models.dao.services.AllUsersService;
import com.example.vehicleservice.models.dao.services.VehicleService;
import com.example.vehicleservice.models.dto.BranchAdminDTO;
import com.example.vehicleservice.models.dto.VehicleDTO;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/admin/vehicle")
public class VehicleController {

    @Autowired
    private VehicleService service;

    @Autowired
    private AllUsersService allUsersService;
  
@PostMapping("/add-with-image")
public ResponseEntity<VehicleDTO> addVehicleWithImage(
    @Valid @ModelAttribute VehicleDTO vehicleDTO,
    @RequestParam(value = "imageFile", required = false) MultipartFile imageFile
) throws IOException {

    if (imageFile != null && !imageFile.isEmpty()) {
        
    	System.out.println("Controller: Image file received, size = " + imageFile.getSize());

        String base64Image = Base64.getEncoder().encodeToString(imageFile.getBytes());
        
        vehicleDTO.setImage(base64Image);
    }
    System.out.println("Controller: Image not file received, size = " + imageFile.getSize());


    VehicleDTO saved = service.addVehicle(vehicleDTO);
    return new ResponseEntity<>(saved, HttpStatus.CREATED);
}


    @PutMapping("/edit/{vehicleId}")
    public ResponseEntity<VehicleDTO> editVehicle(
            @PathVariable String vehicleId,
            @RequestParam("name") String name,
            @RequestParam("company") String company,
            @RequestParam("pricePerOne") BigDecimal pricePerOne,
            @RequestParam("availableQty") int availableQty,
            @RequestParam("colour") String colour,
            @RequestParam("type") String type,
            @RequestParam("status") String status,
            @RequestParam(value = "imageFile", required = false) MultipartFile imageFile,
            @Valid @ModelAttribute VehicleDTO vehicleDTO
    ) throws IOException {

        VehicleDTO vehicleDetails = new VehicleDTO();
        vehicleDetails.setName(name);
        vehicleDetails.setCompany(company);
        vehicleDetails.setPricePerOne(pricePerOne);
        vehicleDetails.setAvailableQty(availableQty);
        vehicleDetails.setColour(colour);
        vehicleDetails.setType(type);
        vehicleDetails.setStatus(status);

        if (imageFile != null && !imageFile.isEmpty()) {
            String base64 = Base64.getEncoder().encodeToString(imageFile.getBytes());
            vehicleDetails.setImage(base64);
        } else {
            VehicleDTO oldVehicle = service.getVehicleById(vehicleId);

            vehicleDetails.setImage(oldVehicle.getImage());
        }
        return ResponseEntity.ok(service.editVehicle(vehicleId, vehicleDetails));
    }


    @GetMapping("/all")
    public ResponseEntity<List<VehicleDTO>> getAllVehicles() {
        List<VehicleDTO> vehicles = allUsersService.getAllVehicles();

        if (vehicles.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }

        return new ResponseEntity<>(vehicles, HttpStatus.OK);
    }

    @GetMapping("/{vehicleId}")
    public ResponseEntity<VehicleDTO> getVehicleById(@PathVariable String vehicleId) {
        VehicleDTO vehicle = service.getVehicleById(vehicleId);
        return ResponseEntity.ok(vehicle);
    }

   
 

     
   
}
// Update the method to work with VehicleDTO, 
//and if you need the raw image bytes, decode imageBase64 from VehicleDTO.
// 