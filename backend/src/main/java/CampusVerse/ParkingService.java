
package com.campusverse.campusverse;

import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
public class ParkingService {

    private final List<ParkingSlot> slots = new ArrayList<>();

    public ParkingService() {
        slots.add(new ParkingSlot("A1"));
        slots.add(new ParkingSlot("A2"));
        slots.add(new ParkingSlot("A3"));
        slots.add(new ParkingSlot("A4"));
        slots.add(new ParkingSlot("A5"));
        slots.add(new ParkingSlot("A6"));
    }

    // Get all parking slots
    public List<ParkingSlot> getAllSlots() {
        return slots;
    }

    // Park a vehicle in the first available slot
    public ParkingSlot parkVehicle(String vehicleNumber) {

        if (vehicleNumber == null || vehicleNumber.trim().isEmpty()) {
            throw new IllegalArgumentException(
                "Please enter a vehicle number."
            );
        }

        String number = vehicleNumber.trim().toUpperCase();

        // Check duplicate vehicle
        for (ParkingSlot slot : slots) {
            if (number.equals(slot.getVehicleNumber())) {
                throw new IllegalArgumentException(
                    "This vehicle is already parked."
                );
            }
        }

        // Find first available slot
        for (ParkingSlot slot : slots) {

            if (slot.isAvailable()) {
                slot.setVehicleNumber(number);
                return slot;
            }
        }

        throw new IllegalStateException(
            "Sorry! All parking slots are occupied."
        );
    }

    // Remove a vehicle from a parking slot
    public ParkingSlot removeVehicle(String slotId) {

        for (ParkingSlot slot : slots) {

            if (slot.getId().equalsIgnoreCase(slotId)) {

                if (slot.isAvailable()) {
                    throw new IllegalArgumentException(
                        "This parking slot is already empty."
                    );
                }

                slot.setVehicleNumber(null);
                return slot;
            }
        }

        throw new IllegalArgumentException(
            "Parking slot not found."
        );
    }
}
