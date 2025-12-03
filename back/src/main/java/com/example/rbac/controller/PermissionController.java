package com.example.rbac.controller;

import com.example.rbac.dto.CreatePermissionRequest;
import com.example.rbac.dto.PermissionResponse;
import com.example.rbac.service.PermissionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/permissions")
public class PermissionController {

    private final PermissionService permissionService;

    public PermissionController(PermissionService permissionService) {
        this.permissionService = permissionService;
    }

    @GetMapping
    @PreAuthorize("hasAuthority('permissions:read')")
    public ResponseEntity<List<PermissionResponse>> list() {
        return ResponseEntity.ok(permissionService.findAll());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('permissions:write')")
    public ResponseEntity<PermissionResponse> create(@Valid @RequestBody CreatePermissionRequest request) {
        return ResponseEntity.ok(permissionService.create(request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('permissions:write')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        permissionService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
