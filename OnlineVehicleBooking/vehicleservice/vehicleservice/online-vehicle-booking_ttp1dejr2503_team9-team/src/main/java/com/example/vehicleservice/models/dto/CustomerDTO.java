package com.example.vehicleservice.models.dto;
import com.example.vehicleservice.models.pojos.Customer;

import lombok.Data;

@Data
public class CustomerDTO {
    private String customerId;
    private String name;
    private String phone;
    private String email;
    private UsersDTO user;

    public static CustomerDTO fromEntity(Customer customer) {
        CustomerDTO dto = new CustomerDTO();
        dto.setCustomerId(customer.getUser().getUserId());
        dto.setName(customer.getName());
        dto.setPhone(customer.getPhone());
        dto.setEmail(customer.getEmail());
        dto.setUser(UsersDTO.fromEntity(customer.getUser()));
        return dto;
    }

   public Customer toEntity() {
       Customer customer = new Customer();
       customer.setCustomerId(this.customerId);
       customer.setName(this.name);
       customer.setPhone(this.phone);
       customer.setEmail(this.email);
       customer.setUser(this.user.toEntity());
       return customer;
   }
}
