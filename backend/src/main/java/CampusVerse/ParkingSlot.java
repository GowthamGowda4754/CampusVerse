
package com.campusverse.campusverse;

public class ParkingSlot {

    private String id;
    private String vehicleNumber;

    public ParkingSlot(String id) {
        this.id = id;
        this.vehicleNumber = null;
    }

    public String getId() {
        return id;
    }

    public String getVehicleNumber() {
        return vehicleNumber;
    }

    public void setVehicleNumber(String vehicleNumber) {
        this.vehicleNumber = vehicleNumber;
    }

    public boolean isAvailable() {
        return vehicleNumber == null;
    }

    public String getImageUrl() {
        if (isAvailable()) {
            return "/images/empty-parking.jpg";
        } else {
            return "/images/occupied-parking.jpg";
        }
    }
}
