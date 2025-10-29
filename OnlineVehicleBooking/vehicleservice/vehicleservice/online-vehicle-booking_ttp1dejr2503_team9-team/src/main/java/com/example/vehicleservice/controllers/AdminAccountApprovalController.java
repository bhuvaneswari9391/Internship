package com.example.vehicleservice.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.vehicleservice.models.dao.services.AdminApprovalService;
import com.example.vehicleservice.models.dto.UsersDTO;

@RestController
@RequestMapping("/admin/account-approval")
public class AdminAccountApprovalController {

    @Autowired
    private AdminApprovalService approvalService;


    @GetMapping("users/all") 
    public List<UsersDTO> getAllUsers() {
        return approvalService.getAllUsers();
    } 
    
    
    @GetMapping("/pending-users")
    public ResponseEntity<List<UsersDTO>> getPendingUsers() {
        return ResponseEntity.ok(approvalService.getPendingUsers());
    }

    // Approve or reject user
    @PutMapping("/approve-user/{userId}")
    public ResponseEntity<UsersDTO> updateUserStatus(
            @PathVariable String userId,
            @RequestParam String status) {
        return ResponseEntity.ok(approvalService.updateUserStatus(userId, status));
    }
 

}

