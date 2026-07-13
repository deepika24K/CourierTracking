package com.courier.couriertracking.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.courier.couriertracking.dto.ShipmentRequest;
import com.courier.couriertracking.dto.StatusUpdaterequest;
import com.courier.couriertracking.model.Shipment;
import com.courier.couriertracking.model.StatusHistory;
import com.courier.couriertracking.repository.ShipmentRepository;
import com.courier.couriertracking.util.TrackingNumberGenerator;

@Service
public class ShipmentService {

    @Autowired
    private ShipmentRepository repository;

    // Create Shipment
    public Shipment createShipment(ShipmentRequest request) {
    	System.out.println("MONGODB_URI = " + System.getenv("MONGODB_URI"));
    	System.out.println("SPRING URI = " + System.getProperty("spring.data.mongodb.uri"));
        Shipment shipment = new Shipment();

        shipment.setTrackingId(TrackingNumberGenerator.generateTrackingId());

        shipment.setSenderName(request.getSenderName());
        shipment.setSenderAddress(request.getSenderAddress());

        shipment.setReceiverName(request.getReceiverName());
        shipment.setReceiverAddress(request.getReceiverAddress());

        shipment.setMobileNumber(request.getMobileNumber());

        shipment.setPickupLocation(request.getPickupLocation());
        shipment.setDestination(request.getDestination());

        shipment.setWeight(request.getWeight());

        shipment.setCourierAgent(request.getCourierAgent());

        shipment.setCurrentStatus("Booked");

        shipment.setBookingDate(LocalDateTime.now());

        shipment.setEstimatedDeliveryDate(LocalDateTime.now().plusDays(3));

        shipment.getStatusHistory().add(
                new StatusHistory(
                        "Booked",
                        request.getPickupLocation(),
                        LocalDateTime.now()));

        return repository.save(shipment);
    }

    // Get All Shipments
    public List<Shipment> getAllShipments() {
        return repository.findAll();
    }

    // Track Shipment
    public Shipment trackShipment(String trackingId) {
        return repository.findByTrackingId(trackingId);
    }

    // Update Status
    public Shipment updateStatus(String trackingId,
                                 StatusUpdaterequest request) {

        Shipment shipment = repository.findByTrackingId(trackingId);

        if (shipment == null) {
            return null;
        }

        shipment.setCurrentStatus(request.getStatus());

        shipment.getStatusHistory().add(
                new StatusHistory(
                        request.getStatus(),
                        request.getLocation(),
                        LocalDateTime.now()));

        return repository.save(shipment);
    }

    // Delete Shipment
    public String deleteShipment(String trackingId) {

        Shipment shipment = repository.findByTrackingId(trackingId);

        if (shipment == null) {
            return "Shipment Not Found";
        }

        repository.delete(shipment);

        return "Shipment Deleted Successfully";
    }

    // Filter by Status
    public List<Shipment> getByStatus(String status) {

        return repository.findByCurrentStatus(status);

    }

}