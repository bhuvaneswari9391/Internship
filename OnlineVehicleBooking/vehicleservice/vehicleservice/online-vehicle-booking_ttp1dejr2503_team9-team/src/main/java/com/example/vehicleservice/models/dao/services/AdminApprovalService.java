package com.example.vehicleservice.models.dao.services;
import java.util.List;
import com.example.vehicleservice.models.dto.UsersDTO;

public interface AdminApprovalService {
	
    List<UsersDTO> getPendingUsers();

    List<UsersDTO> getAllUsers();
    
    UsersDTO updateUserStatus(String userId, String status);

   
}
