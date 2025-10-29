package com.example.vehicleservice.models.pojos;


import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
@Table(name = "vehicle")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vehicle {

    @Id
    @Column(name = "vehicle_id")
    private String vehicleId;

    private String name;

    private String company;

    @Column(name = "price_per_one")
    private BigDecimal pricePerOne;

    @Column(name = "available_qty")
    private int availableQty;

    private String colour;

    private String type; // 2-wheeler or 4-wheeler

    private String status; // aavailable or not available
    @Lob
    @Column(name = "image", columnDefinition = "MEDIUMBLOB")
        private byte[] image;
    
    @JsonIgnore
    @OneToMany(mappedBy = "vehicle", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
private List<BranchAdminStock> stocks;

//     @NotBlank(message = "Location is required")
// private String location;
// System.out.println("Vehicle location: " + location+" "+setImage());
}
