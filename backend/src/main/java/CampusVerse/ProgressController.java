package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class ProgressController {

    private Map<String, Object> progress = createEmptyProgress();

    private Map<String, Object> createEmptyProgress() {
        Map<String, Object> data = new HashMap<>();
        data.put("campus", new ArrayList<String>());
        data.put("java", new ArrayList<String>());
        data.put("activity", new ArrayList<Map<String, Object>>());
        return data;
    }

    @GetMapping
    public synchronized Map<String, Object> getProgress() {
        return progress;
    }

    @PostMapping
    public synchronized Map<String, Object> saveProgress(
            @RequestBody Map<String, Object> request) {

        Object campus = request.get("campus");
        Object java = request.get("java");
        Object activity = request.get("activity");

        if (!(campus instanceof List) ||
            !(java instanceof List) ||
            !(activity instanceof List)) {

            throw new IllegalArgumentException("Invalid progress data");
        }

        Map<String, Object> updatedProgress = new HashMap<>();
        updatedProgress.put("campus", campus);
        updatedProgress.put("java", java);
        updatedProgress.put("activity", activity);

        progress = updatedProgress;

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Progress saved successfully!");
        response.put("progress", progress);

        return response;
    }

    @DeleteMapping
    public synchronized Map<String, Object> resetProgress() {
        progress = createEmptyProgress();

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Progress reset successfully!");

        return response;
    }
}
