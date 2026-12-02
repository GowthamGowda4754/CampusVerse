package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/classroom")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class ClassroomController {

    private final Map<String, Map<String, Object>> students =
            new ConcurrentHashMap<>();

    private final List<Map<String, String>> timetable =
            new ArrayList<>();

    public ClassroomController() {
        addStudent("CV001", "Aarav Kumar", "3rd Semester", true);
        addStudent("CV002", "Ananya Rao", "3rd Semester", true);
        addStudent("CV003", "Rahul Sharma", "3rd Semester", false);
        addStudent("CV004", "Sneha Gowda", "3rd Semester", true);
        addStudent("CV005", "Kiran Reddy", "3rd Semester", true);
        addStudent("CV006", "Priya Shetty", "3rd Semester", false);
        addStudent("CV007", "Arjun N", "3rd Semester", true);
        addStudent("CV008", "Meghana S", "3rd Semester", true);

        addClass("09:00 - 10:00", "Java Programming", "Mr. Kumar", "Room 301");
        addClass("10:00 - 11:00", "Data Structures", "Ms. Priya", "Room 302");
        addClass("11:15 - 12:15", "Database Management", "Mr. Ravi", "Room 303");
        addClass("12:15 - 01:15", "Operating Systems", "Ms. Anitha", "Room 304");
        addClass("02:00 - 03:00", "Computer Networks", "Mr. Suresh", "Room 305");
    }

    private void addStudent(String id, String name, String semester, boolean present) {
        Map<String, Object> student = new HashMap<>();
        student.put("id", id);
        student.put("name", name);
        student.put("semester", semester);
        student.put("present", present);
        students.put(id, student);
    }

    private void addClass(String time, String subject, String faculty, String room) {
        Map<String, String> item = new HashMap<>();
        item.put("time", time);
        item.put("subject", subject);
        item.put("faculty", faculty);
        item.put("room", room);
        timetable.add(item);
    }

    @GetMapping("/students")
    public List<Map<String, Object>> getStudents() {
        return new ArrayList<>(students.values());
    }

    @GetMapping("/timetable")
    public List<Map<String, String>> getTimetable() {
        return timetable;
    }

    @PostMapping("/attendance")
    public Map<String, Object> saveAttendance(
            @RequestBody List<Map<String, Object>> attendance) {

        int savedCount = 0;

        for (Map<String, Object> record : attendance) {
            String id = String.valueOf(record.get("id"));
            Object presentValue = record.get("present");

            if (students.containsKey(id) && presentValue instanceof Boolean) {
                students.get(id).put("present", presentValue);
                savedCount++;
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Attendance saved successfully!");
        response.put("savedCount", savedCount);

        return response;
    }
}
