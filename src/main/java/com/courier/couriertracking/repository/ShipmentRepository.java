/*package com.courier.couriertracking.repository;

public class ShipmentRepository {

}*/
package com.courier.couriertracking.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.courier.couriertracking.model.Shipment;

@Repository
public interface ShipmentRepository extends MongoRepository<Shipment, String> {

    Shipment findByTrackingId(String trackingId);

    List<Shipment> findByCurrentStatus(String currentStatus);

}
