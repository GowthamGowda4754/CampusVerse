
package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/virtual-campus")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class VirtualCampusController {

    private final List<Map<String, Object>> buildings = new ArrayList<>();
    private final List<Map<String, Object>> activities = new ArrayList<>();

    public VirtualCampusController() {
        addBuilding("parking", "Smart Parking",
                "Manage vehicle parking and check available slots.",
                "Campus Entrance", "Available");

        addBuilding("canteen", "Smart Canteen",
                "Explore the digital food ordering system.",
                "Food Court", "Available");

        addBuilding("library", "Digital Library",
                "Explore books and manage library borrowing.",
                "Academic Block", "Available");

        addBuilding("classroom", "Smart Classroom",
                "Explore classroom and attendance management.",
                "Main Building", "Available");

        addBuilding("admin", "Administration",
                "Explore campus administration services.",
                "Admin Block", "Available");

        addBuilding("student", "Student Centre",
                "Explore student activities and campus services.",
                "Student Zone", "Available");
    }

    private void addBuilding(String id, String name,
                             String description, String location,
                             String status) {
        Map<String, Object> building = new HashMap<>();
        building.put("id", id);
        building.put("name", name);
        building.put("description", description);
        building.put("location", location);
        building.put("status", status);
        buildings.add(building);
    }

    @GetMapping("/buildings")
    public List<Map<String, Object>> getBuildings() {
        return buildings;
    }

    @PostMapping("/explore/{id}")
    public synchronized Map<String, Object> exploreBuilding(
            @PathVariable String id) {

        Optional<Map<String, Object>> result = buildings.stream()
                .filter(building -> building.get("id").equals(id))
                .findFirst();

        if (result.isEmpty()) {
            return Map.of("success", false, "message", "Building not found");
        }

        Map<String, Object> building = result.get();

        if (!"Available".equals(building.get("status"))) {
            return Map.of("success", false, "message", "This building is coming soon");
        }

        Map<String, Object> activity = new HashMap<>();
        activity.put("id", UUID.randomUUID().toString());
        activity.put("buildingId", id);
        activity.put("buildingName", building.get("name"));
        activity.put("exploredAt", new Date().toInstant().toString());

        activities.add(activity);

        return Map.of(
                "success", true,
                "message", "Building exploration recorded!",
                "activity", activity
        );
    }

    @GetMapping("/activities")
    public synchronized List<Map<String, Object>> getActivities() {
        return activities;
    }
}
