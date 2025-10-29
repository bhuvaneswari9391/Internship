package com.example.vehicleservice.models.dao.serviceimpl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.vehicleservice.models.customexceptions.BookingNotFoundException;
import com.example.vehicleservice.models.customexceptions.BranchAdminNotFoundException;
import com.example.vehicleservice.models.customexceptions.ResourceNotFoundException;
import com.example.vehicleservice.models.customexceptions.UserAlreadyExistsException;
import com.example.vehicleservice.models.customexceptions.VehicleUnavailableException;
import com.example.vehicleservice.models.dao.services.BranchAdminService;
import com.example.vehicleservice.models.dto.BranchAdminDTO;
import com.example.vehicleservice.models.dto.BranchVehicleRequestDTO;
import com.example.vehicleservice.models.dto.CustomerBookingDTO;
import com.example.vehicleservice.models.dto.VehicleDTO;
import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.BranchAdminStock;
import com.example.vehicleservice.models.pojos.BranchVehicleRequest;
import com.example.vehicleservice.models.pojos.Customer;
import com.example.vehicleservice.models.pojos.CustomerBooking;
import com.example.vehicleservice.models.pojos.Users;
import com.example.vehicleservice.models.pojos.Vehicle;
import com.example.vehicleservice.models.repositories.BranchAdminRepository;
import com.example.vehicleservice.models.repositories.BranchAdminStockRepository;
import com.example.vehicleservice.models.repositories.BranchVehicleRequestRepository;
import com.example.vehicleservice.models.repositories.CustomerBookingRepository;
import com.example.vehicleservice.models.repositories.CustomerRepository;
import com.example.vehicleservice.models.repositories.UsersRepository;
import com.example.vehicleservice.models.repositories.VehicleRepository;

@Service
public class BranchAdminServiceImpl implements BranchAdminService {
    
    @Autowired
    private BranchVehicleRequestRepository requestRepository;
     @Autowired
    private UsersRepository usersRepository;

    @Autowired
    private CustomerBookingRepository customerBookingRepository;

    @Autowired
    private BranchAdminRepository branchAdminRepository;
  
    @Autowired
    private VehicleRepository vehicleRepo;
    @Autowired
    private BranchAdminStockRepository branchAdminStockRepository;

   @Override
   public BranchVehicleRequestDTO createVehicleRequest(BranchVehicleRequestDTO requestDTO) {
	    BranchVehicleRequest entity = requestDTO.toEntity();
	     // Fetch actual BranchAdmin and Vehicle from DB
	    BranchAdmin branchAdmin = branchAdminRepository.findById(requestDTO.getBranchAdminId())
	        .orElseThrow(() -> new IllegalArgumentException("BranchAdmin not found"));
	    Vehicle vehicle = vehicleRepo.findById(requestDTO.getVehicleId())
	        .orElseThrow(() -> new IllegalArgumentException("Vehicle not found"));

	    entity.setBranchAdmin(branchAdmin);
	    entity.setVehicle(vehicle);
	      Optional<BranchVehicleRequest> existing = requestRepository
	            .findByBranchAdmin_BranchAdminIdAndVehicle_VehicleIdAndStatus(
	                entity.getBranchAdmin().getBranchAdminId(),
	                entity.getVehicle().getVehicleId(),
	                "PENDING"
	            );

	    if (existing.isPresent()) {
	        throw new IllegalArgumentException("Duplicate request: A pending request for this vehicle already exists.");
	    }
	    entity.setStatus("PENDING");
	    entity.setApprovedQuantity(0);
	    //  if(entity.getRequestDate() == null) {
	    //     entity.setRequestDate(LocalDate.now()); pojo is enough
	    // }   
	    BranchVehicleRequest saved = requestRepository.save(entity);
	    return BranchVehicleRequestDTO.fromEntity(saved);
	}


    @Override
    public String addBranchAdminDetails(BranchAdmin branchAdmin) {
        if (branchAdminRepository.existsById(branchAdmin.getBranchAdminId())) {
            throw new UserAlreadyExistsException("Branch admin already exists: " + branchAdmin.getBranchAdminId());
        }
        Optional<Users> existingUser = usersRepository.findById(branchAdmin.getBranchAdminId());

        if (existingUser.isEmpty()) {
            throw new RuntimeException("Associated User not found for ID: " + branchAdmin.getBranchAdminId());
        }
        System.out.println("adding cust details");

        branchAdmin.setUser(existingUser.get());

       branchAdminRepository.save(branchAdmin);
        return "BranchAdmin details added";
    }







@Override
public List<BranchVehicleRequestDTO> getVehicleRequestsByBranchAdmin(String branchAdminId) {
    List<BranchVehicleRequest> requests = requestRepository.findByBranchAdmin_BranchAdminId(branchAdminId);

    if (requests.isEmpty()) {
        throw new BranchAdminNotFoundException("No vehicle requests found for BranchAdmin ID: " + branchAdminId);
    }

    return requests.stream()
            .map(BranchVehicleRequestDTO::fromEntity)
            .toList();
}

@Override
public boolean hasProfile(String branchAdminId) {
    return branchAdminRepository.existsById(branchAdminId);
}

     @Override
    public List<CustomerBookingDTO> getBookingsByCustomer(String customerId) {
        return customerBookingRepository.findByCustomer_CustomerId(customerId)
                .stream()
                .map(CustomerBookingDTO::fromEntity)
                .collect(Collectors.toList());
    }
     
     public BranchAdminDTO getBAdminProfileById(String branchAdminId) {
         // Find the BranchAdmin entity by the associated User's ID.
         BranchAdmin branchAdmin = branchAdminRepository.findByUser_UserId(branchAdminId)
                 .orElseThrow(() -> new RuntimeException("Branch Admin profile not found for user ID: " + branchAdminId));

         // Use the static fromEntity method from your DTO to perform the mapping.
         return BranchAdminDTO.fromEntity(branchAdmin);
     }

     @Override
    public List<CustomerBookingDTO> getBookingsByBranchAdmin(String branchAdminId) {
        return customerBookingRepository.findByBranchAdmin_BranchAdminId(branchAdminId)
                .stream()
                .map(CustomerBookingDTO::fromEntity)
                .collect(Collectors.toList());
    }

    
  @Override  //customer booking of that branch
public List<CustomerBookingDTO> getBookingsByLocation(String location) {
    return customerBookingRepository.findByLocation(location)
            .stream()
            .map(CustomerBookingDTO::fromEntity)
            .collect(Collectors.toList());
}

@Override
@Transactional
public CustomerBookingDTO  updateBookingStatus(int bookingId, String status) {

    // Fetch booking or throw error if not found
    CustomerBooking booking = customerBookingRepository.findById(bookingId)
            .orElseThrow(() -> new BookingNotFoundException("Booking ID " + bookingId + " not found"));

    Vehicle vehicle = booking.getVehicle();
    BranchAdmin branchAdmin = booking.getBranchAdmin();

    if ("APPROVED".equalsIgnoreCase(status)) {


        BranchAdminStock branchStock = branchAdminStockRepository
                .findByBranchAdmin_BranchAdminIdAndVehicle_VehicleId(branchAdmin.getBranchAdminId(), vehicle.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Branch stock not found for branchAdmin "
                        + branchAdmin.getBranchAdminId() + " and vehicle " + vehicle.getVehicleId()));

        if (branchStock.getStockQuantity() <= 0) {
            throw new VehicleUnavailableException("Branch stock not available for vehicle " + vehicle.getVehicleId());
        }


        branchStock.setStockQuantity(branchStock.getStockQuantity() - 1);
        branchAdminStockRepository.saveAndFlush(branchStock);

        booking.setStatus("APPROVED");

    } else if ("REJECTED".equalsIgnoreCase(status)) {
        booking.setStatus("REJECTED");

    } else if ("PENDING".equalsIgnoreCase(status)) {
        booking.setStatus("PENDING");

    } 
     else {
         throw new IllegalArgumentException("Invalid status: " + status);
     }

    customerBookingRepository.save(booking);

    return CustomerBookingDTO.fromEntity(booking);
}






}











