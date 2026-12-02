package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/library")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class LibraryController {

    private final Map<Integer, Map<String, Object>> books =
            new ConcurrentHashMap<>();

    public LibraryController() {
        addBook(1, "Java: The Complete Reference", "Herbert Schildt", "Programming");
        addBook(2, "Data Structures Using C", "Reema Thareja", "Programming");
        addBook(3, "Operating System Concepts", "Abraham Silberschatz", "Computer Science");
        addBook(4, "Database System Concepts", "Henry Korth", "Computer Science");
        addBook(5, "Clean Code", "Robert C. Martin", "Programming");
        addBook(6, "The Alchemist", "Paulo Coelho", "General");
        addBook(7, "Computer Networks", "Andrew Tanenbaum", "Computer Science");
        addBook(8, "Atomic Habits", "James Clear", "General");
    }

    private void addBook(int id, String title, String author, String category) {
        Map<String, Object> book = new LinkedHashMap<>();
        book.put("id", id);
        book.put("title", title);
        book.put("author", author);
        book.put("category", category);
        book.put("borrowed", false);
        book.put("dueDate", null);
        books.put(id, book);
    }

    @GetMapping("/books")
    public List<Map<String, Object>> getBooks() {
        return books.values()
                .stream()
                .sorted(Comparator.comparingInt(
                        book -> (Integer) book.get("id")))
                .toList();
    }

    @PostMapping("/books/{id}/borrow")
    public ResponseEntity<?> borrowBook(@PathVariable int id) {

        Map<String, Object> book = books.get(id);

        if (book == null) {
            return ResponseEntity.notFound().build();
        }

        if (Boolean.TRUE.equals(book.get("borrowed"))) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "This book is already borrowed."));
        }

        LocalDate dueDate = LocalDate.now().plusDays(7);

        book.put("borrowed", true);
        book.put("dueDate", dueDate.toString());

        return ResponseEntity.ok(Map.of(
                "message", "Book borrowed successfully!",
                "book", book
        ));
    }

    @PostMapping("/books/{id}/return")
    public ResponseEntity<?> returnBook(
            @PathVariable int id,
            @RequestBody(required = false) Map<String, Object> request) {

        Map<String, Object> book = books.get(id);

        if (book == null) {
            return ResponseEntity.notFound().build();
        }

        if (!Boolean.TRUE.equals(book.get("borrowed"))) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "This book is not currently borrowed."));
        }

        LocalDate dueDate = LocalDate.parse(
                book.get("dueDate").toString());

        int simulatedDays = 0;

        if (request != null && request.get("simulatedDays") != null) {
            simulatedDays = Math.max(
                    0,
                    Integer.parseInt(request.get("simulatedDays").toString())
            );
        }

        LocalDate returnDate = LocalDate.now().plusDays(simulatedDays);

        long lateDays = Math.max(
                0,
                ChronoUnit.DAYS.between(dueDate, returnDate)
        );

        long fine = lateDays * 5;

        book.put("borrowed", false);
        book.put("dueDate", null);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("message", "Book returned successfully!");
        result.put("book", book);
        result.put("lateDays", lateDays);
        result.put("fine", fine);

        return ResponseEntity.ok(result);
    }
}
