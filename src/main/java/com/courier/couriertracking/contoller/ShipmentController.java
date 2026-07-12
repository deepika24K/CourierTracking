/*package com.courier.couriertracking.contoller;

public class ShipmentController {

}*/
package com.courier.couriertracking.contoller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.courier.couriertracking.dto.ShipmentRequest;
import com.courier.couriertracking.dto.StatusUpdaterequest;
import com.courier.couriertracking.model.Shipment;
import com.courier.couriertracking.service.ShipmentService;

@RestController
@RequestMapping("/api/shipments")
@CrossOrigin("*")
public class ShipmentController {

    @Autowired
    private ShipmentService service;

    // Create Shipment
    @PostMapping
    public Shipment createShipment(@RequestBody ShipmentRequest request) {
        return service.createShipment(request);
    }

    // Get All Shipments
    @GetMapping
    public List<Shipment> getAllShipments() {
        return service.getAllShipments();
    }

    // Track Shipment
    @GetMapping("/{trackingId}")
    public Shipment trackShipment(@PathVariable String trackingId) {
        return service.trackShipment(trackingId);
    }

    // Update Status
    @PutMapping("/{trackingId}/status")
    public Shipment updateStatus(@PathVariable String trackingId,
                                 @RequestBody StatusUpdaterequest request) {

        return service.updateStatus(trackingId, request);
    }

    // Delete Shipment
    @DeleteMapping("/{trackingId}")
    public String deleteShipment(@PathVariable String trackingId) {
        return service.deleteShipment(trackingId);
    }

    // Filter by Status
    @GetMapping("/status/{status}")
    public List<Shipment> getByStatus(@PathVariable String status) {
        return service.getByStatus(status);
    }
}
