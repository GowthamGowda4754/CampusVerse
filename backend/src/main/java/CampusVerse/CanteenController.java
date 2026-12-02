package com.campusverse.campusverse;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/canteen")
@CrossOrigin(origins = {"http://localhost:5173", "https://campus-verse-omega.vercel.app"})
public class CanteenController {

    private final AtomicLong orderCounter = new AtomicLong(1);

    private final Map<String, Map<String, Object>> orders =
            new ConcurrentHashMap<>();

    private final List<Map<String, Object>> menu = List.of(
        food(1, "Veg Burger", "Snacks", 60, "🍔"),
        food(2, "Masala Dosa", "Breakfast", 50, "🥞"),
        food(3, "Veg Sandwich", "Snacks", 45, "🥪"),
        food(4, "Veg Fried Rice", "Lunch", 90, "🍚"),
        food(5, "Paneer Roll", "Snacks", 70, "🌯"),
        food(6, "Tea", "Drinks", 15, "☕"),
        food(7, "Fresh Juice", "Drinks", 40, "🧃"),
        food(8, "Idli Vada", "Breakfast", 40, "🍽️")
    );

    private static Map<String, Object> food(
            int id, String name, String category, int price, String emoji) {

        Map<String, Object> item = new LinkedHashMap<>();
        item.put("id", id);
        item.put("name", name);
        item.put("category", category);
        item.put("price", price);
        item.put("emoji", emoji);
        return item;
    }

    @GetMapping("/menu")
    public List<Map<String, Object>> getMenu() {
        return menu;
    }

    @PostMapping("/orders")
    public ResponseEntity<?> placeOrder(
            @RequestBody Map<String, Object> request) {

        Object items = request.get("items");

        if (!(items instanceof List<?> list) || list.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Your cart is empty."));
        }

        String id = "ORD-" + String.format("%06d",
                orderCounter.getAndIncrement());

        Map<String, Object> order = new LinkedHashMap<>(request);
        order.put("id", id);
        order.put("status", "Order placed");

        orders.put(id, order);

        return ResponseEntity.ok(order);
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<?> getOrder(@PathVariable String id) {

        Map<String, Object> order = orders.get(id);

        if (order == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(order);
    }

    @PutMapping("/orders/{id}")
    public ResponseEntity<?> updateOrder(
            @PathVariable String id,
            @RequestBody Map<String, Object> request) {

        if (!orders.containsKey(id)) {
            return ResponseEntity.notFound()
                    .build();
        }

        Object items = request.get("items");

        if (!(items instanceof List<?> list) || list.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Your cart is empty."));
        }

        Map<String, Object> updatedOrder =
                new LinkedHashMap<>(request);

        updatedOrder.put("id", id);
        updatedOrder.put("status", "Order updated");

        orders.put(id, updatedOrder);

        return ResponseEntity.ok(updatedOrder);
    }
}
