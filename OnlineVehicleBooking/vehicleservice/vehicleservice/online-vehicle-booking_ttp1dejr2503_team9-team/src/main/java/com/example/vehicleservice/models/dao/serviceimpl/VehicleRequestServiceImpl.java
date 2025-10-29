package com.example.vehicleservice.models.dao.serviceimpl;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.vehicleservice.models.customexceptions.BranchAdminNotFoundException;
import com.example.vehicleservice.models.customexceptions.RequestNotFoundException;
import com.example.vehicleservice.models.customexceptions.VehicleAvailabilityException;
import com.example.vehicleservice.models.customexceptions.VehicleNotFoundException;
import com.example.vehicleservice.models.dao.services.VehicleRequestService;
import com.example.vehicleservice.models.dto.BranchVehicleRequestDTO;
import com.example.vehicleservice.models.pojos.BranchAdmin;
import com.example.vehicleservice.models.pojos.BranchAdminStock;
import com.example.vehicleservice.models.pojos.BranchVehicleRequest;
import com.example.vehicleservice.models.pojos.Vehicle;
import com.example.vehicleservice.models.repositories.BranchAdminRepository;
import com.example.vehicleservice.models.repositories.BranchAdminStockRepository;
import com.example.vehicleservice.models.repositories.BranchVehicleRequestRepository;
import com.example.vehicleservice.models.repositories.VehicleRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
@Service
public class VehicleRequestServiceImpl implements VehicleRequestService {

    @Autowired
    private BranchVehicleRequestRepository requestRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private BranchAdminRepository branchAdminRepository;
    @PersistenceContext
    private EntityManager entityManager;
    @Autowired
    private BranchAdminStockRepository branchAdminStockRepository;

     @Override
    public List<BranchVehicleRequestDTO> getAllPendingVehicleRequests() {
        return requestRepository.findByStatus("PENDING").stream()
                .map(BranchVehicleRequestDTO::fromEntity)
                .toList();
    }

    @Override
    public List<BranchVehicleRequestDTO> getAllVehicleRequests() {
        return requestRepository.findAll().stream()
                .map(BranchVehicleRequestDTO::fromEntity)
                .toList();
    }
    @Override
public List<BranchVehicleRequestDTO> getVehicleRequestsByLocation(String location) {
    return requestRepository.findByBranchAdmin_Location(location).stream()
            .map(BranchVehicleRequestDTO::fromEntity)
            .toList();
}



@Transactional
public BranchVehicleRequestDTO updateVehicleRequestStatus(int requestId, String status, int approvedQuantity) {
    // 1️⃣ Fetch the request
    BranchVehicleRequest request = requestRepository.findById(requestId)
            .orElseThrow(() -> new RequestNotFoundException("Request not found"));
    System.out.println("Request fetched: ID=" + request.getRequestId());

    // 2️⃣ Handle REJECTED status
    if ("REJECTED".equalsIgnoreCase(status)) {
        request.setStatus("REJECTED");
        request.setApprovedQuantity(0);
        BranchVehicleRequest saved = requestRepository.saveAndFlush(request);
        System.out.println("Request REJECTED and saved: " + saved.getRequestId());
        return BranchVehicleRequestDTO.fromEntity(saved);
    }

    // 3️⃣ Validate status
    if (!"APPROVED".equalsIgnoreCase(status) && !"PARTIALLY_APPROVED".equalsIgnoreCase(status)) {
        throw new IllegalArgumentException("Status must be APPROVED, PARTIALLY_APPROVED, or REJECTED");
    }

    int requestedQty = request.getQuantity();
    if (approvedQuantity <= 0 || approvedQuantity > requestedQty) {
        throw new VehicleAvailabilityException("approvedQuantity invalid");
    }
    System.out.println("approvedQuantity valid: " + approvedQuantity + " / requested: " + requestedQty);

    // 4️⃣ Fetch Vehicle safely
    Vehicle vehicle = vehicleRepository.findById(request.getVehicle().getVehicleId())
            .orElseThrow(() -> new VehicleNotFoundException("Vehicle not found"));
    System.out.println("Vehicle fetched: " + vehicle.getVehicleId() + " Available: " + vehicle.getAvailableQty());

    // 5️⃣ Check vehicle availability
    if (vehicle.getAvailableQty() < approvedQuantity) {
        throw new VehicleAvailabilityException("Not enough vehicle stock. Available: " + vehicle.getAvailableQty());
    }

    // 6️⃣ Deduct vehicle quantity
    vehicle.setAvailableQty(vehicle.getAvailableQty() - approvedQuantity);
    vehicleRepository.saveAndFlush(vehicle);
    System.out.println("Vehicle updated, new availableQty: " + vehicle.getAvailableQty());

    // 7️⃣ Fetch BranchAdmin safely
    BranchAdmin branchAdmin = branchAdminRepository.findById(request.getBranchAdmin().getBranchAdminId())
            .orElseThrow(() -> new BranchAdminNotFoundException("BranchAdmin not found"));
    System.out.println("BranchAdmin fetched: " + branchAdmin.getBranchAdminId());

    // 8️⃣ Update or create BranchAdminStock
    BranchAdminStock stock = branchAdminStockRepository
            .findByBranchAdmin_BranchAdminIdAndVehicle_VehicleId(
                    branchAdmin.getBranchAdminId(),
                    vehicle.getVehicleId())
            .orElseGet(() -> {
                BranchAdminStock newStock = new BranchAdminStock();
                newStock.setBranchAdmin(branchAdmin);
                newStock.setVehicle(vehicle);
                newStock.setStockQuantity(0);
                return newStock;
            });

    stock.setStockQuantity(stock.getStockQuantity() + approvedQuantity);
    branchAdminStockRepository.saveAndFlush(stock);
    System.out.println("BranchAdminStock updated/created: StockID=" + stock.getStockId() +
            ", Quantity=" + stock.getStockQuantity() +
            ", BranchAdmin=" + stock.getBranchAdmin().getBranchAdminId() +
            ", Vehicle=" + stock.getVehicle().getVehicleId());

    // 9️⃣ Update request
    request.setApprovedQuantity(approvedQuantity);
    request.setStatus(approvedQuantity == requestedQty ? "APPROVED" : "PARTIALLY_APPROVED");

    BranchVehicleRequest savedRequest = requestRepository.saveAndFlush(request);
    System.out.println("Request updated: ID=" + savedRequest.getRequestId() +
            ", Status=" + savedRequest.getStatus() +
            ", ApprovedQuantity=" + savedRequest.getApprovedQuantity());

    //  🔟 Return DTO
    return BranchVehicleRequestDTO.fromEntity(savedRequest);
}


@Override
public List<BranchVehicleRequestDTO> getVehicleRequestsByBranchAdmin(String branchAdminId) {
    // Fetch requests by branchAdminId directly
    List<BranchVehicleRequest> requests = requestRepository.findByBranchAdmin_BranchAdminId(branchAdminId);

    // Handle "not found" case
    if (requests.isEmpty()) {
        throw new BranchAdminNotFoundException("No vehicle requests found for BranchAdmin ID: " + branchAdminId);
    }

    // Map to DTOs
    return requests.stream()
            .map(BranchVehicleRequestDTO::fromEntity)
            .toList();
}

}
