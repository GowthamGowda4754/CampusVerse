
package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/parking")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class ParkingController {

    private final ParkingService parkingService;

    public ParkingController(ParkingService parkingService) {
        this.parkingService = parkingService;
    }

    // API 1: Get all parking slots
    @GetMapping
    public List<ParkingSlot> getParkingSlots() {
        return parkingService.getAllSlots();
    }

    // API 2: Park a vehicle
    @PostMapping("/park")
    public ResponseEntity<?> parkVehicle(
            @RequestBody Map<String, String> request) {

        try {
            String vehicleNumber = request.get("vehicleNumber");

            ParkingSlot slot =
                parkingService.parkVehicle(vehicleNumber);

            return ResponseEntity.ok(
                Map.of(
                    "message", "Vehicle parked successfully.",
                    "slot", slot
                )
            );

        } catch (IllegalArgumentException |
                 IllegalStateException exception) {

            return ResponseEntity.badRequest().body(
                Map.of("message", exception.getMessage())
            );
        }
    }

    // API 3: Remove a vehicle
    @DeleteMapping("/{slotId}")
    public ResponseEntity<?> removeVehicle(
            @PathVariable String slotId) {

        try {
            ParkingSlot slot =
                parkingService.removeVehicle(slotId);

            return ResponseEntity.ok(
                Map.of(
                    "message", "Vehicle removed successfully.",
                    "slot", slot
                )
            );

        } catch (IllegalArgumentException exception) {

            return ResponseEntity.badRequest().body(
                Map.of("message", exception.getMessage())
            );
        }
    }
}
