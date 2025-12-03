package com.example.rbac.service;

import com.example.rbac.dto.CreatePermissionRequest;
import com.example.rbac.dto.PermissionResponse;
import com.example.rbac.entity.Permission;
import com.example.rbac.repository.PermissionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PermissionService {

    private final PermissionRepository permissionRepository;

    public PermissionService(PermissionRepository permissionRepository) {
        this.permissionRepository = permissionRepository;
    }

    @Transactional(readOnly = true)
    public List<PermissionResponse> findAll() {
        return permissionRepository.findAll().stream()
                .map(p -> new PermissionResponse(p.getId(), p.getName(), p.getDescription()))
                .toList();
    }

    @Transactional
    public PermissionResponse create(CreatePermissionRequest request) {
        if (permissionRepository.existsByName(request.name())) {
            throw new IllegalArgumentException("Permission name already exists");
        }
        Permission permission = Permission.builder()
                .name(request.name())
                .description(request.description())
                .build();
        Permission saved = permissionRepository.save(permission);
        return new PermissionResponse(saved.getId(), saved.getName(), saved.getDescription());
    }

    @Transactional
    public void delete(Long id) {
        permissionRepository.deleteById(id);
    }
}
