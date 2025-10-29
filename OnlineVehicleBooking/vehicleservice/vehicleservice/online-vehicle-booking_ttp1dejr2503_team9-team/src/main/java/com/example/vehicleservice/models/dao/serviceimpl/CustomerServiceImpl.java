package com.example.vehicleservice.models.dao.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.vehicleservice.models.customexceptions.*;
import com.example.vehicleservice.models.dao.services.AllUsersService;
import com.example.vehicleservice.models.dao.services.CustomerService;
import com.example.vehicleservice.models.dto.CustomerBookingDTO;
import com.example.vehicleservice.models.dto.CustomerDTO;
import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.Customer;
import com.example.vehicleservice.models.pojos.CustomerBooking;
import com.example.vehicleservice.models.pojos.Users;
import com.example.vehicleservice.models.pojos.Vehicle;
import com.example.vehicleservice.models.repositories.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CustomerServiceImpl implements CustomerService {

    
    @Autowired
    private VehicleRepository vehicleRepository;
    @Autowired
    private BranchAdminRepository branchAdminRepository;
    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private UsersRepository usersRepository;

    @Autowired
    private CustomerBookingRepository customerBookingRepository;

    @Override
    public String addCustomerDetails(Customer customer) {
        if (customerRepository.existsById(customer.getCustomerId())) {
            throw new UserAlreadyExistsException("Customer already exists: " + customer.getCustomerId());
        }
        Optional<Users> existingUser = usersRepository.findById(customer.getCustomerId());

        if (existingUser.isEmpty()) {
            throw new RuntimeException("Associated User not found for ID: " + customer.getCustomerId());
        }
        System.out.println("adding cust details");

      customer.setUser(existingUser.get());
        customerRepository.save(customer);
        return "Customer details added";
	
    }
 

    @Override
    @Transactional
    // MODIFIED: The method now correctly accepts CustomerBookingDTO
    public CustomerBookingDTO createBooking(CustomerBookingDTO bookingDto) {
        
        // 1. Validate incoming DTO
        if (bookingDto == null || bookingDto.getVehicle() == null || bookingDto.getCustomer() == null ||
            bookingDto.getVehicle().getVehicleId() == null || bookingDto.getCustomer().getCustomerId() == null ||
            bookingDto.getLocation() == null || bookingDto.getLocation().trim().isEmpty() || 
            bookingDto.getBookingDate() == null) {
            throw new IllegalArgumentException("Vehicle ID, Customer ID, Location, and Booking Date are required.");
        }
        
        String customerId = bookingDto.getCustomer().getCustomerId();
        String vehicleId = bookingDto.getVehicle().getVehicleId();

        // 2. Check if a pending booking already exists
        boolean hasPendingBooking = customerBookingRepository.existsByCustomer_CustomerIdAndVehicle_VehicleIdAndStatus(
            customerId, vehicleId, "PENDING"
        );
        if (hasPendingBooking) {
            throw new IllegalStateException("You already have a pending booking for this vehicle.");
        }

        // 3. Fetch required entities from the database
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
            .orElseThrow(() -> new IllegalArgumentException("Vehicle not found with ID: " + vehicleId));

        Customer customer = customerRepository.findById(customerId)
            .orElseThrow(() -> new IllegalArgumentException("Customer not found with ID: " + customerId));

        BranchAdmin branchAdmin = branchAdminRepository.findByLocation(bookingDto.getLocation())
            .orElseThrow(() -> new IllegalArgumentException("No branch admin found for location: " + bookingDto.getLocation()));

        // 4. Create and populate the new booking entity
        CustomerBooking booking = new CustomerBooking();
        booking.setVehicle(vehicle);
        booking.setCustomer(customer);
        booking.setBranchAdmin(branchAdmin);
        booking.setLocation(bookingDto.getLocation());
        booking.setBookingDate(bookingDto.getBookingDate());
        booking.setStatus("PENDING"); // Set initial status

        // 5. Save the new booking and return its DTO representation
        CustomerBooking savedBooking = customerBookingRepository.save(booking);
        
        return CustomerBookingDTO.fromEntity(savedBooking);
    }
   

    @Override
    public CustomerBookingDTO getByBookingId(int bookingId) {
        CustomerBooking booking = customerBookingRepository.findById(bookingId)
                .orElseThrow(() -> new BookingNotFoundException("Booking not found with id: " + bookingId));
        return CustomerBookingDTO.fromEntity(booking);
    }

   
    @Override
    public void deleteBooking(int bookingId) {
        if (!customerBookingRepository.existsById(bookingId)) {
            throw new BookingNotFoundException("Booking not found with ID: " + bookingId);
        }
        customerBookingRepository.deleteById(bookingId);
    }

	

   
    @Override
    public List<CustomerBookingDTO> getBookingsByCustomerId(String customerId) {
        return customerBookingRepository.findByCustomer_CustomerId(customerId)
                .stream()
                .map(CustomerBookingDTO::fromEntity)
                .collect(Collectors.toList());
    }
    @Override
    public boolean hasProfile(String customerId) {
        return customerRepository.existsById(customerId); // or check for profile fields
    }
    
    @Override
    public CustomerDTO getCustomerProfile(String customerId) {
        return customerRepository.findById(customerId)
                .map(CustomerDTO::fromEntity)
                .orElse(null); // return null if profile not found
    }
}

