package com.example.vehicleservice.models.dao.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.vehicleservice.models.customexceptions.*;
import com.example.vehicleservice.models.dao.services.AdminApprovalService;
import com.example.vehicleservice.models.pojos.Users;
import com.example.vehicleservice.models.repositories.UsersRepository;
import com.example.vehicleservice.models.dto.UsersDTO;

@Service
public class AdminAccountApprovalServiceImpl implements AdminApprovalService {

    @Autowired
    private UsersRepository usersRepository;

    @Override
    public List<UsersDTO> getAllUsers() {
     return usersRepository.findAll()
    		 .stream()
    	        .map(UsersDTO::fromEntity) 
    	        .toList();
    }

   
    @Override
    public List<UsersDTO> getPendingUsers() {
        return usersRepository.findByStatus("PENDING").stream()
                .map(UsersDTO::fromEntity)
                .toList();
    }
   

    @Override
    public UsersDTO updateUserStatus(String userId, String status) {
        Users user = usersRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User with ID " + userId + " not found."));
        user.setStatus(status);
        return UsersDTO.fromEntity(usersRepository.save(user));
    }

   
}
