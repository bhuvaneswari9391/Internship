package com.example.vehicleservice;

import com.example.vehicleservice.models.customexceptions.*;
import com.example.vehicleservice.models.dao.serviceimpl.*;
import com.example.vehicleservice.models.dto.*;
import com.example.vehicleservice.models.pojos.*;
import com.example.vehicleservice.models.repositories.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("Vehicle Service All Implementations Tests")
public class VehicleServiceTests {

    // ... (AdminAccountApprovalServiceTests and BranchAdminServiceTests are unchanged) ...
    @Nested
    @DisplayName("AdminAccountApprovalServiceImpl Tests")
    class AdminAccountApprovalServiceTests {
        @Mock
        private UsersRepository usersRepository;
        @InjectMocks
        private AdminAccountApprovalServiceImpl approvalService;
        private Users testUser;

        @BeforeEach
        void setup() {
            testUser = new Users("user01", "pass", "CUSTOMER", "PENDING");
        }

        @Test
        @DisplayName("Should update user status successfully")
        void testUpdateUserStatus_Success() {
            when(usersRepository.findById("user01")).thenReturn(Optional.of(testUser));
            when(usersRepository.save(any(Users.class))).thenAnswer(invocation -> invocation.getArgument(0));

            UsersDTO result = approvalService.updateUserStatus("user01", "APPROVED");

            assertNotNull(result);
            assertEquals("APPROVED", result.getStatus());
            verify(usersRepository, times(1)).findById("user01");
            verify(usersRepository, times(1)).save(testUser);
        }

        @Test
        @DisplayName("Should throw ResourceNotFoundException when user not found")
        void testUpdateUserStatus_UserNotFound() {
            when(usersRepository.findById("user01")).thenReturn(Optional.empty());

            assertThrows(ResourceNotFoundException.class,
                    () -> approvalService.updateUserStatus("user01", "APPROVED"));

            verify(usersRepository, times(1)).findById("user01");
            verify(usersRepository, never()).save(any());
        }
    }

    @Nested
    @DisplayName("BranchAdminServiceImpl Tests")
    class BranchAdminServiceTests {
        @Mock
        private BranchAdminRepository branchAdminRepository;
        @Mock
        private UsersRepository usersRepository;
        @Mock
        private BranchVehicleRequestRepository requestRepository;

        @InjectMocks
        private BranchAdminServiceImpl branchAdminService;

        private BranchAdmin testBranchAdmin;
        private Users testUser;

        @BeforeEach
        void setup() {
            testUser = new Users("badmin01", "pass", "BADMIN", "APPROVED");
            testBranchAdmin = new BranchAdmin("badmin01", "Main Branch", "Hyderabad", testUser, null);
        }
        
        @Test
        @DisplayName("Should add branch admin details successfully")
        void testAddBranchAdminDetails_Success() {
            when(branchAdminRepository.existsById("badmin01")).thenReturn(false);
            when(usersRepository.findById("badmin01")).thenReturn(Optional.of(testUser));
            
            String result = branchAdminService.addBranchAdminDetails(testBranchAdmin);
            
            assertEquals("BranchAdmin details added", result);
            verify(branchAdminRepository, times(1)).save(testBranchAdmin);
        }
        
        @Test
        @DisplayName("Should return true if profile exists for branch admin")
        void testHasProfile_Exists() {
            when(branchAdminRepository.existsById("badmin01")).thenReturn(true);
            
            boolean result = branchAdminService.hasProfile("badmin01");
            
            assertTrue(result);
            verify(branchAdminRepository, times(1)).existsById("badmin01");
        }
    }

    // THIS IS THE CORRECTED SECTION
    @Nested
    @DisplayName("BranchAdminStockServiceImpl Tests")
    class BranchAdminStockServiceTests {
        @Mock
        private BranchAdminStockRepository stockRepository;
        @InjectMocks
        private BranchAdminStockServiceImpl stockService;

        @Test
        @DisplayName("Should get all stocks successfully")
        void testGetAllStocks_Success() {
            // 1. Create complete mock objects
            Users user = new Users("badmin01", "pass", "BADMIN", "APPROVED");
            BranchAdmin branchAdmin = new BranchAdmin("badmin01", "Main Branch", "Hyderabad", user, null);
            Vehicle vehicle = new Vehicle("v01", "Activa", "Honda", new BigDecimal(1000), 10, "White", "2wheeler", "Available", null, null);
            
            BranchAdminStock mockStock = new BranchAdminStock();
            mockStock.setStockId(1);
            // 2. Link the objects together
            mockStock.setBranchAdmin(branchAdmin);
            mockStock.setVehicle(vehicle);
            mockStock.setStockQuantity(50);

            // 3. Return the fully initialized mock object
            when(stockRepository.findAll()).thenReturn(List.of(mockStock));
            
            List<BranchAdminStockDTO> result = stockService.getAllStocks();
            
            assertFalse(result.isEmpty());
            assertEquals(1, result.size());
            assertEquals("badmin01", result.get(0).getBranchAdminId());
            assertEquals("v01", result.get(0).getVehicleId());
            verify(stockRepository, times(1)).findAll();
        }

        @Test
        @DisplayName("Should throw ResourceNotFoundException when no stocks are found")
        void testGetAllStocks_NotFound() {
            when(stockRepository.findAll()).thenReturn(Collections.emptyList());
            
            assertThrows(ResourceNotFoundException.class, () -> stockService.getAllStocks());
            verify(stockRepository, times(1)).findAll();
        }
    }

    // ... (CustomerServiceImpl, VehicleRequestServiceImpl, and VehicleServiceImpl tests are unchanged) ...
    @Nested
    @DisplayName("CustomerServiceImpl Tests")
    class CustomerServiceTests {
        @Mock private CustomerBookingRepository customerBookingRepository;
        @Mock private VehicleRepository vehicleRepository;
        @Mock private CustomerRepository customerRepository;
        @Mock private BranchAdminRepository branchAdminRepository;
        @InjectMocks private CustomerServiceImpl customerService;

        private CustomerBookingDTO bookingDto;
        private Vehicle vehicle;
        private Customer customer;
        private BranchAdmin branchAdmin;

        @BeforeEach
        void setup() {
            vehicle = new Vehicle("v01", "Activa", "Honda", new BigDecimal(1000), 10, "White", "2wheeler", "Available", null, null);
            customer = new Customer("c01", "Test Customer", "1234567890", "test@test.com", new Users("c01", "p", "CUSTOMER", "APPROVED"));
            branchAdmin = new BranchAdmin("b01", "Main Branch", "Hyderabad", new Users("b01", "p", "BADMIN", "APPROVED"), null);

            CustomerDTO customerDTO = new CustomerDTO();
            customerDTO.setCustomerId(customer.getCustomerId());
            
            VehicleDTO vehicleDTO = new VehicleDTO();
            vehicleDTO.setVehicleId(vehicle.getVehicleId());

            bookingDto = new CustomerBookingDTO();
            bookingDto.setCustomer(customerDTO);
            bookingDto.setVehicle(vehicleDTO);
            bookingDto.setLocation("Hyderabad");
            bookingDto.setBookingDate(LocalDate.now());
        }

        @Test
        @DisplayName("Should create booking successfully")
        void testCreateBooking_Success() {
            when(customerBookingRepository.existsByCustomer_CustomerIdAndVehicle_VehicleIdAndStatus(anyString(), anyString(), eq("PENDING"))).thenReturn(false);
            when(vehicleRepository.findById(anyString())).thenReturn(Optional.of(vehicle));
            when(customerRepository.findById(anyString())).thenReturn(Optional.of(customer));
            when(branchAdminRepository.findByLocation(anyString())).thenReturn(Optional.of(branchAdmin));
            when(customerBookingRepository.save(any(CustomerBooking.class))).thenAnswer(i -> i.getArgument(0));
            
            CustomerBookingDTO result = customerService.createBooking(bookingDto);

            assertNotNull(result);
            assertEquals("PENDING", result.getStatus());
            verify(customerBookingRepository, times(1)).save(any(CustomerBooking.class));
        }

        @Test
        @DisplayName("Should fail to create booking if one is already pending")
        void testCreateBooking_AlreadyPending() {
            when(customerBookingRepository.existsByCustomer_CustomerIdAndVehicle_VehicleIdAndStatus(anyString(), anyString(), eq("PENDING"))).thenReturn(true);

            assertThrows(IllegalStateException.class, () -> customerService.createBooking(bookingDto));
            verify(customerBookingRepository, never()).save(any());
        }
    }

    @Nested
    @DisplayName("VehicleRequestServiceImpl Tests")
    class VehicleRequestServiceTests {
        @Mock private BranchVehicleRequestRepository requestRepository;
        @Mock private VehicleRepository vehicleRepository;
        @Mock private BranchAdminRepository branchAdminRepository;
        @Mock private BranchAdminStockRepository branchAdminStockRepository;
        @InjectMocks private VehicleRequestServiceImpl requestService;
        
        private BranchVehicleRequest request;
        private Vehicle vehicle;
        private BranchAdmin branchAdmin;

        @BeforeEach
        void setup() {
            vehicle = new Vehicle("v01", "Car", "Tata", new BigDecimal(5000), 10, "Blue", "4wheeler", "Available", null, null);
            branchAdmin = new BranchAdmin("b01", "Main Branch", "Hyderabad", new Users("b01", "p", "BADMIN", "APPROVED"), null);
            request = new BranchVehicleRequest(1, branchAdmin, vehicle, 5, 0, "PENDING", LocalDate.now(), LocalDate.now());
        }

        @Test
        @DisplayName("Should update vehicle request to REJECTED")
        void testUpdateVehicleRequestStatus_Rejected() {
            when(requestRepository.findById(1)).thenReturn(Optional.of(request));
            when(requestRepository.saveAndFlush(any(BranchVehicleRequest.class))).thenAnswer(i -> i.getArgument(0));

            BranchVehicleRequestDTO result = requestService.updateVehicleRequestStatus(1, "REJECTED", 0);

            assertEquals("REJECTED", result.getStatus());
            assertEquals(0, result.getApprovedQuantity());
            verify(vehicleRepository, never()).saveAndFlush(any());
            verify(branchAdminStockRepository, never()).saveAndFlush(any());
        }

        @Test
        @DisplayName("Should throw exception if vehicle stock is insufficient for approval")
        void testUpdateVehicleRequestStatus_InsufficientStock() {
            vehicle.setAvailableQty(2); // Set available stock to less than requested
            when(requestRepository.findById(1)).thenReturn(Optional.of(request));
            when(vehicleRepository.findById("v01")).thenReturn(Optional.of(vehicle));

            assertThrows(VehicleAvailabilityException.class, () -> requestService.updateVehicleRequestStatus(1, "APPROVED", 5));
        }
    }

    @Nested
    @DisplayName("VehicleServiceImpl Tests")
    class VehicleServiceImplTests {
        @Mock
        private VehicleRepository vehicleRepository;
        @InjectMocks
        private VehicleServiceImpl vehicleService;
        private VehicleDTO vehicleDTO;

        @BeforeEach
        void setup() {
            vehicleDTO = new VehicleDTO();
            vehicleDTO.setName("Test Bike");
            vehicleDTO.setCompany("Test Co");
        }

        @Test
        @DisplayName("Should add a new vehicle successfully")
        void testAddVehicle_Success() {
            when(vehicleRepository.save(any(Vehicle.class))).thenAnswer(i -> i.getArgument(0));

            VehicleDTO result = vehicleService.addVehicle(vehicleDTO);

            assertNotNull(result.getVehicleId());
            assertTrue(result.getVehicleId().startsWith("Vehicle-"));
            verify(vehicleRepository, times(1)).save(any(Vehicle.class));
        }

    
    }

}