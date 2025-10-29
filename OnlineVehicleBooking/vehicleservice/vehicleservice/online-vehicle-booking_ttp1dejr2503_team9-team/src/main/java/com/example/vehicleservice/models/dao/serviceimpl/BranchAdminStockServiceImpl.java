package com.example.vehicleservice.models.dao.serviceimpl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.vehicleservice.models.customexceptions.ResourceNotFoundException;
import com.example.vehicleservice.models.dao.services.BranchAdminStockService;
import com.example.vehicleservice.models.dto.BranchAdminStockDTO;
import com.example.vehicleservice.models.pojos.BranchAdminStock;
import com.example.vehicleservice.models.repositories.BranchAdminStockRepository;

@Service
public class BranchAdminStockServiceImpl implements BranchAdminStockService {

    @Autowired
    private BranchAdminStockRepository stockRepository;

    @Override
    public List<BranchAdminStockDTO> getAllStocks() {
        List<BranchAdminStock> stocks = stockRepository.findAll();
        if (stocks.isEmpty()) {
            throw new ResourceNotFoundException("No branch admin stocks found.");
        }
        return stocks.stream()
                .map(BranchAdminStockDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    public List<BranchAdminStockDTO> getStocksByBranchAdminId(String branchAdminId) {
        List<BranchAdminStock> stocks = stockRepository.findByBranchAdmin_BranchAdminId(branchAdminId);
        if (stocks.isEmpty()) {
            throw new ResourceNotFoundException("No stocks found for BranchAdmin ID: " + branchAdminId);
        }
        return stocks.stream()
                .map(BranchAdminStockDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    public List<BranchAdminStockDTO> getStocksByVehicleId(String vehicleId) {
        List<BranchAdminStock> stocks = stockRepository.findByVehicle_VehicleId(vehicleId);
        if (stocks.isEmpty()) {
            throw new ResourceNotFoundException("No stocks found for Vehicle ID: " + vehicleId);
        }
        return stocks.stream()
                .map(BranchAdminStockDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    public BranchAdminStockDTO getStockByBranchAdminIdAndVehicleId(String branchAdminId, String vehicleId) {
        Optional<BranchAdminStock> stock = stockRepository.findByBranchAdmin_BranchAdminIdAndVehicle_VehicleId(branchAdminId, vehicleId);
        if (stock.isEmpty()) {
            throw new ResourceNotFoundException(
                "No stock found for BranchAdmin ID: " + branchAdminId + " and Vehicle ID: " + vehicleId);
        }
        return BranchAdminStockDTO.fromEntity(stock.get());
    }
}
