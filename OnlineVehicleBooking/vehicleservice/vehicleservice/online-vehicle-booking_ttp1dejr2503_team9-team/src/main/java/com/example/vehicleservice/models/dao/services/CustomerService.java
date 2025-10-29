package com.example.vehicleservice.models.dao.services;


import java.util.List;

import com.example.vehicleservice.models.dto.CustomerBookingDTO;
import com.example.vehicleservice.models.dto.CustomerDTO;
import com.example.vehicleservice.models.pojos.Customer;

import jakarta.servlet.http.HttpServletRequest;

public interface CustomerService {

      String addCustomerDetails(Customer customer);

     CustomerBookingDTO createBooking(CustomerBookingDTO bookingDto);


    CustomerBookingDTO getByBookingId(int bookingId); 

    void deleteBooking(int bookingId); 


    List<CustomerBookingDTO> getBookingsByCustomerId(String customerId);
    
    boolean hasProfile(String customerId);
    
    CustomerDTO getCustomerProfile(String customerId);
    


}

