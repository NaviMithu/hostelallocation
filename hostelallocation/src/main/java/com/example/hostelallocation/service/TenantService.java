package com.example.hostelallocation.service;

import com.example.hostelallocation.model.Tenant;
import com.example.hostelallocation.repository.TenantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TenantService {
    
    @Autowired
    private TenantRepository tenantRepository;
    
    public Tenant createTenant(Tenant tenant) {
        return tenantRepository.save(tenant);
    }
    
    public List<Tenant> getAllTenants() {
        return tenantRepository.findAll();
    }
    
    public Optional<Tenant> getTenantById(Long id) {
        return tenantRepository.findById(id);
    }
    
    public Tenant updateTenant(Long id, Tenant tenant) {
        tenant.setTenantId(id);
        return tenantRepository.save(tenant);
    }
    
    public void deleteTenant(Long id) {
        tenantRepository.deleteById(id);
    }
}













