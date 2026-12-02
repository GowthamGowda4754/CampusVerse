
package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/student-centre")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class StudentCentreController {

    private final List<Map<String, Object>> clubs = new ArrayList<>();
    private final List<Map<String, Object>> events = new ArrayList<>();
    private final List<Map<String, Object>> lostFound = new ArrayList<>();
    private final List<Map<String, Object>> feedback = new ArrayList<>();

    private int nextItemId = 1;
    private int nextFeedbackId = 1;

    public StudentCentreController() {
        clubs.add(make(
            "id", 1,
            "name", "Coding Club",
            "description", "Learn programming and build software projects.",
            "category", "Technology",
            "members", 45
        ));

        clubs.add(make(
            "id", 2,
            "name", "Cultural Club",
            "description", "Celebrate culture, music, dance and traditions.",
            "category", "Cultural",
            "members", 60
        ));

        clubs.add(make(
            "id", 3,
            "name", "Sports Club",
            "description", "Participate in sports and fitness activities.",
            "category", "Sports",
            "members", 35
        ));

        clubs.add(make(
            "id", 4,
            "name", "Innovation Club",
            "description", "Develop innovative ideas and practical projects.",
            "category", "Innovation",
            "members", 28
        ));

        events.add(make(
            "id", 1,
            "title", "Coding Competition",
            "description", "Test your programming and problem-solving skills.",
            "date", "2027-01-15",
            "venue", "Computer Lab",
            "category", "Technical",
            "registrations", 0
        ));

        events.add(make(
            "id", 2,
            "title", "Cultural Fest",
            "description", "Enjoy performances, music and cultural activities.",
            "date", "2027-01-20",
            "venue", "College Auditorium",
            "category", "Cultural",
            "registrations", 0
        ));

        events.add(make(
            "id", 3,
            "title", "Sports Day",
            "description", "Participate in exciting college sports events.",
            "date", "2027-02-05",
            "venue", "College Ground",
            "category", "Sports",
            "registrations", 0
        ));
    }

    private Map<String, Object> make(Object... values) {
        Map<String, Object> result = new LinkedHashMap<>();

        for (int i = 0; i < values.length; i += 2) {
            result.put(values[i].toString(), values[i + 1]);
        }

        return result;
    }

    // GET ALL CLUBS
    @GetMapping("/clubs")
    public Map<String, Object> getClubs() {
        return make("success", true, "data", clubs);
    }

    // GET ALL EVENTS
    @GetMapping("/events")
    public Map<String, Object> getEvents() {
        return make("success", true, "data", events);
    }

    // REGISTER FOR AN EVENT
    @PostMapping("/events/{eventId}/register")
    public Map<String, Object> registerEvent(
        @PathVariable int eventId,
        @RequestBody Map<String, String> request
    ) {
        Optional<Map<String, Object>> found = events.stream()
            .filter(event -> ((Number) event.get("id")).intValue() == eventId)
            .findFirst();

        if (found.isEmpty()) {
            return make("success", false, "message", "Event not found.");
        }

        String studentName = request.getOrDefault("studentName", "").trim();
        String studentId = request.getOrDefault("studentId", "").trim();

        if (studentName.isEmpty() || studentId.isEmpty()) {
            return make(
                "success", false,
                "message", "Student name and ID are required."
            );
        }

        Map<String, Object> event = found.get();

        int count = ((Number) event.get("registrations")).intValue();
        event.put("registrations", count + 1);

        return make(
            "success", true,
            "message", "Event registration successful!",
            "event", event
        );
    }

    // GET LOST AND FOUND ITEMS
    @GetMapping("/lost-found")
    public Map<String, Object> getLostFound() {
        return make("success", true, "data", lostFound);
    }

    // REPORT A LOST OR FOUND ITEM
    @PostMapping("/lost-found")
    public Map<String, Object> addLostFound(
        @RequestBody Map<String, String> request
    ) {
        String title = request.getOrDefault("title", "").trim();
        String description = request.getOrDefault("description", "").trim();
        String type = request.getOrDefault("type", "").trim();

        if (title.isEmpty() || description.isEmpty()) {
            return make(
                "success", false,
                "message", "Title and description are required."
            );
        }

        if (!type.equalsIgnoreCase("Lost") &&
            !type.equalsIgnoreCase("Found")) {
            return make(
                "success", false,
                "message", "Type must be Lost or Found."
            );
        }

        Map<String, Object> item = make(
            "id", nextItemId++,
            "title", title,
            "description", description,
            "type", type,
            "category", request.getOrDefault("category", "Other"),
            "location", request.getOrDefault("location", ""),
            "contact", request.getOrDefault("contact", ""),
            "date", java.time.LocalDate.now().toString()
        );

        lostFound.add(item);

        return make(
            "success", true,
            "message", "Item reported successfully!",
            "data", item
        );
    }

    // GET STUDENT FEEDBACK
    @GetMapping("/feedback")
    public Map<String, Object> getFeedback() {
        return make("success", true, "data", feedback);
    }

    // SUBMIT STUDENT FEEDBACK
    @PostMapping("/feedback")
    public Map<String, Object> submitFeedback(
        @RequestBody Map<String, Object> request
    ) {
        String name = String.valueOf(
            request.getOrDefault("name", "")
        ).trim();

        String category = String.valueOf(
            request.getOrDefault("category", "General")
        ).trim();

        String message = String.valueOf(
            request.getOrDefault("message", "")
        ).trim();

        if (name.isEmpty() || message.isEmpty()) {
            return make(
                "success", false,
                "message", "Name and feedback message are required."
            );
        }

        Map<String, Object> entry = make(
            "id", nextFeedbackId++,
            "name", name,
            "category", category,
            "message", message,
            "rating", request.getOrDefault("rating", 5),
            "date", java.time.LocalDate.now().toString()
        );

        feedback.add(entry);

        return make(
            "success", true,
            "message", "Feedback submitted successfully!",
            "data", entry
        );
    }
}
