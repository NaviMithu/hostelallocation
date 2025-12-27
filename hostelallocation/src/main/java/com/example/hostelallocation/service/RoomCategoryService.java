package com.example.hostelallocation.service;

import com.example.hostelallocation.model.RoomCategory;
import com.example.hostelallocation.repository.RoomCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RoomCategoryService {
    
    @Autowired
    private RoomCategoryRepository roomCategoryRepository;
    
    public RoomCategory createRoomCategory(RoomCategory roomCategory) {
        return roomCategoryRepository.save(roomCategory);
    }
    
    public List<RoomCategory> getAllRoomCategories() {
        return roomCategoryRepository.findAll();
    }
    
    public Optional<RoomCategory> getRoomCategoryById(Long id) {
        return roomCategoryRepository.findById(id);
    }
    
    public RoomCategory updateRoomCategory(Long id, RoomCategory roomCategory) {
        roomCategory.setCategoryId(id);
        return roomCategoryRepository.save(roomCategory);
    }
    
    public void deleteRoomCategory(Long id) {
        roomCategoryRepository.deleteById(id);
    }
}












