package com.example.vehicleservice.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
//import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.vehicleservice.models.pojos.Customer;
import com.example.vehicleservice.models.dao.services.AllUsersService;
import com.example.vehicleservice.models.dao.services.BranchAdminService;
import com.example.vehicleservice.models.dao.services.CustomerService;
import com.example.vehicleservice.models.dto.CustomerBookingDTO;
import com.example.vehicleservice.models.dto.CustomerDTO;

import java.util.List;

@RestController
@RequestMapping("/customer")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @PostMapping("/addCustomer")
    public ResponseEntity<String> addCustomerDetails(@RequestBody Customer customer) {
        try {
        	System.out.print("login controller cust");

            System.out.println("controller cheking");

            String result = customerService.addCustomerDetails(customer);
            return ResponseEntity.status(HttpStatus.CREATED).body(result);
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Customer addition failed: " + ex.getMessage());
        }
    }
 
  
    
    // Create a new booking
    @PostMapping("/createBooking")
    public ResponseEntity<CustomerBookingDTO> createBooking(@RequestBody CustomerBookingDTO request) {
        CustomerBookingDTO booking = customerService.createBooking(request);
        return ResponseEntity.ok(booking);
    }

    // Get all bookings of a specific customer
@GetMapping("/my-bookings")
public ResponseEntity<List<CustomerBookingDTO>> getCustomerBookings(@RequestParam String customerId) {
    List<CustomerBookingDTO> bookings = customerService.getBookingsByCustomerId(customerId);
    return ResponseEntity.ok(bookings);
}

    // Get booking by ID
    @GetMapping("/{bookingId}")
    public ResponseEntity<CustomerBookingDTO> getByBookingId(@PathVariable int bookingId) {
        CustomerBookingDTO booking = customerService.getByBookingId(bookingId);
        return ResponseEntity.ok(booking);
    }
    @GetMapping("/has-profile")
    public ResponseEntity<Boolean> hasProfile(@RequestParam String customerId) {
        boolean exists = customerService.hasProfile(customerId);
        return ResponseEntity.ok(exists);
    }

    @GetMapping("/profile")
    public ResponseEntity<CustomerDTO> getCustomerProfile(@RequestParam String customerId) {
        CustomerDTO profile = customerService.getCustomerProfile(customerId);
        return ResponseEntity.ok(profile);
    }


    // Delete booking
    @DeleteMapping("/{bookingId}")
    public ResponseEntity<String> deleteBooking(@PathVariable int bookingId) {
        customerService.deleteBooking(bookingId);
        return ResponseEntity.ok("Booking with ID " + bookingId + " has been deleted.");
    }
}
