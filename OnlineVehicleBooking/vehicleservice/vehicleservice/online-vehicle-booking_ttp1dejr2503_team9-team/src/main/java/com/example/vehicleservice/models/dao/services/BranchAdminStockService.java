package com.example.vehicleservice.models.dao.services;

import java.util.List;
import com.example.vehicleservice.models.dto.BranchAdminStockDTO;

public interface BranchAdminStockService {
    //admin operations
    List<BranchAdminStockDTO> getAllStocks();

    List<BranchAdminStockDTO> getStocksByBranchAdminId(String branchAdminId);  //branch admin also

    List<BranchAdminStockDTO> getStocksByVehicleId(String vehicleId);

    BranchAdminStockDTO getStockByBranchAdminIdAndVehicleId(String branchAdminId, String vehicleId); //branch admin also
}
