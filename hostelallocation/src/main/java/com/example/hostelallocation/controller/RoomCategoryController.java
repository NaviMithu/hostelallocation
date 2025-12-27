package com.example.hostelallocation.controller;

import com.example.hostelallocation.model.RoomCategory;
import com.example.hostelallocation.service.RoomCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/room-categories")
public class RoomCategoryController {
    
    @Autowired
    private RoomCategoryService roomCategoryService;
    
    @PostMapping
    public ResponseEntity<?> createRoomCategory(@RequestBody RoomCategory roomCategory) {
        try {
            RoomCategory created = roomCategoryService.createRoomCategory(roomCategory);
            return new ResponseEntity<>(created, HttpStatus.CREATED);
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.badRequest().body("Room category with this name already exists");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error creating room category: " + e.getMessage());
        }
    }
    
    @GetMapping
    public ResponseEntity<List<RoomCategory>> getAllRoomCategories() {
        List<RoomCategory> categories = roomCategoryService.getAllRoomCategories();
        return ResponseEntity.ok(categories);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<RoomCategory> getRoomCategoryById(@PathVariable Long id) {
        Optional<RoomCategory> category = roomCategoryService.getRoomCategoryById(id);
        return category.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoomCategory(@PathVariable Long id) {
        try {
            roomCategoryService.deleteRoomCategory(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error deleting room category: " + e.getMessage());
        }
    }
}









