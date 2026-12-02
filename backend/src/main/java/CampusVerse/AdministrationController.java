package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

@RestController
@RequestMapping("/api/administration")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class AdministrationController {

    private final List<Map<String, Object>> students = new ArrayList<>();
    private final List<Map<String, Object>> faculty = new ArrayList<>();
    private final List<Map<String, Object>> fees = new ArrayList<>();
    private final List<Map<String, Object>> announcements = new ArrayList<>();

    private final AtomicInteger studentCounter = new AtomicInteger(9);
    private final AtomicInteger announcementCounter = new AtomicInteger(3);

    public AdministrationController() {

        addStudent("CV001", "Aarav Kumar", "CSE", "2nd Semester", "aarav@campusverse.edu");
        addStudent("CV002", "Ananya Rao", "CSE", "2nd Semester", "ananya@campusverse.edu");
        addStudent("CV003", "Rahul Sharma", "ISE", "2nd Semester", "rahul@campusverse.edu");
        addStudent("CV004", "Sneha Gowda", "ECE", "2nd Semester", "sneha@campusverse.edu");
        addStudent("CV005", "Kiran Reddy", "CSE", "2nd Semester", "kiran@campusverse.edu");
        addStudent("CV006", "Priya Shetty", "ISE", "2nd Semester", "priya@campusverse.edu");
        addStudent("CV007", "Arjun N", "ECE", "2nd Semester", "arjun@campusverse.edu");
        addStudent("CV008", "Meghana S", "CSE", "2nd Semester", "meghana@campusverse.edu");

        addFaculty("F001", "Mr. Kumar", "Computer Science", "Java Programming");
        addFaculty("F002", "Ms. Priya", "Computer Science", "Data Structures");
        addFaculty("F003", "Mr. Ravi", "Information Science", "Database Management");
        addFaculty("F004", "Ms. Anitha", "Electronics", "Operating Systems");

        addFee("CV001", "Aarav Kumar", 45000, "Paid");
        addFee("CV002", "Ananya Rao", 45000, "Pending");
        addFee("CV003", "Rahul Sharma", 45000, "Paid");
        addFee("CV004", "Sneha Gowda", 45000, "Pending");
        addFee("CV005", "Kiran Reddy", 45000, "Paid");

        addAnnouncement("A001", "Welcome to CampusVerse",
                "Explore the smart campus services and learning modules.", "General");

        addAnnouncement("A002", "Library Notice",
                "Students can borrow books through the Digital Library module.", "Academic");

        addAnnouncement("A003", "Campus Reminder",
                "Please check your class timetable and attendance regularly.", "Notice");
    }

    private void addStudent(String id, String name, String department,
                            String semester, String email) {
        Map<String, Object> student = new LinkedHashMap<>();
        student.put("id", id);
        student.put("name", name);
        student.put("department", department);
        student.put("semester", semester);
        student.put("email", email);
        students.add(student);
    }

    private void addFaculty(String id, String name, String department,
                            String subject) {
        Map<String, Object> teacher = new LinkedHashMap<>();
        teacher.put("id", id);
        teacher.put("name", name);
        teacher.put("department", department);
        teacher.put("subject", subject);
        faculty.add(teacher);
    }

    private void addFee(String studentId, String studentName,
                        double amount, String status) {
        Map<String, Object> fee = new LinkedHashMap<>();
        fee.put("studentId", studentId);
        fee.put("studentName", studentName);
        fee.put("amount", amount);
        fee.put("status", status);
        fees.add(fee);
    }

    private void addAnnouncement(String id, String title,
                                 String message, String category) {
        Map<String, Object> announcement = new LinkedHashMap<>();
        announcement.put("id", id);
        announcement.put("title", title);
        announcement.put("message", message);
        announcement.put("category", category);
        announcement.put("createdAt", new Date().toInstant().toString());
        announcements.add(announcement);
    }

    // Dashboard summary
    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        long paid = fees.stream()
                .filter(f -> "Paid".equals(f.get("status"))).count();

        long pending = fees.stream()
                .filter(f -> "Pending".equals(f.get("status"))).count();

        return Map.of(
                "totalStudents", students.size(),
                "totalFaculty", faculty.size(),
                "totalFeeRecords", fees.size(),
                "paidFees", paid,
                "pendingFees", pending,
                "totalAnnouncements", announcements.size()
        );
    }

    // Student management
    @GetMapping("/students")
    public synchronized List<Map<String, Object>> getStudents() {
        return new ArrayList<>(students);
    }

    @PostMapping("/students")
    public synchronized Map<String, Object> createStudent(
            @RequestBody Map<String, String> input) {

        String name = input.getOrDefault("name", "").trim();
        String department = input.getOrDefault("department", "").trim();
        String semester = input.getOrDefault("semester", "").trim();
        String email = input.getOrDefault("email", "").trim();

        if (name.isEmpty() || department.isEmpty()
                || semester.isEmpty() || email.isEmpty()) {
            return Map.of("success", false, "message", "All student fields are required.");
        }

        String id = String.format("CV%03d", studentCounter.getAndIncrement());

        addStudent(id, name, department, semester, email);

        return Map.of(
                "success", true,
                "message", "Student added successfully!",
                "student", students.get(students.size() - 1)
        );
    }

    @PutMapping("/students/{id}")
    public synchronized Map<String, Object> updateStudent(
            @PathVariable String id,
            @RequestBody Map<String, String> input) {

        for (Map<String, Object> student : students) {
            if (id.equals(student.get("id"))) {
                for (String field : List.of("name", "department", "semester", "email")) {
                    String value = input.get(field);
                    if (value != null && !value.trim().isEmpty()) {
                        student.put(field, value.trim());
                    }
                }
                return Map.of("success", true, "message", "Student updated successfully!", "student", student);
            }
        }

        return Map.of("success", false, "message", "Student not found.");
    }

    @DeleteMapping("/students/{id}")
    public synchronized Map<String, Object> deleteStudent(@PathVariable String id) {
        boolean removed = students.removeIf(s -> id.equals(s.get("id")));

        if (!removed) {
            return Map.of("success", false, "message", "Student not found.");
        }

        fees.removeIf(f -> id.equals(f.get("studentId")));

        return Map.of("success", true, "message", "Student deleted successfully!");
    }

    // Faculty records
    @GetMapping("/faculty")
    public synchronized List<Map<String, Object>> getFaculty() {
        return new ArrayList<>(faculty);
    }

    // Fee management
    @GetMapping("/fees")
    public synchronized List<Map<String, Object>> getFees() {
        return new ArrayList<>(fees);
    }

    @PutMapping("/fees/{studentId}")
    public synchronized Map<String, Object> updateFee(
            @PathVariable String studentId,
            @RequestBody Map<String, String> input) {

        String status = input.getOrDefault("status", "");

        if (!status.equals("Paid") && !status.equals("Pending")) {
            return Map.of("success", false, "message", "Status must be Paid or Pending.");
        }

        for (Map<String, Object> fee : fees) {
            if (studentId.equals(fee.get("studentId"))) {
                fee.put("status", status);
                return Map.of("success", true, "message", "Fee status updated!", "fee", fee);
            }
        }

        return Map.of("success", false, "message", "Fee record not found.");
    }

    // College announcements
    @GetMapping("/announcements")
    public synchronized List<Map<String, Object>> getAnnouncements() {
        return new ArrayList<>(announcements);
    }

    @PostMapping("/announcements")
    public synchronized Map<String, Object> createAnnouncement(
            @RequestBody Map<String, String> input) {

        String title = input.getOrDefault("title", "").trim();
        String message = input.getOrDefault("message", "").trim();
        String category = input.getOrDefault("category", "General").trim();

        if (title.isEmpty() || message.isEmpty()) {
            return Map.of("success", false, "message", "Title and message are required.");
        }

        String id = String.format("A%03d", announcementCounter.getAndIncrement());

        addAnnouncement(id, title, message, category);

        return Map.of(
                "success", true,
                "message", "Announcement published successfully!",
                "announcement", announcements.get(announcements.size() - 1)
        );
    }
}
