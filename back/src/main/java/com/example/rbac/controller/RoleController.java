package com.example.rbac.controller;

import com.example.rbac.dto.CreateRoleRequest;
import com.example.rbac.dto.RoleResponse;
import com.example.rbac.dto.UpdateRolePermissionsRequest;
import com.example.rbac.service.RoleService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
public class RoleController {

    private final RoleService roleService;

    public RoleController(RoleService roleService) {
        this.roleService = roleService;
    }

    @GetMapping
    @PreAuthorize("hasAuthority('roles:read')")
    public ResponseEntity<List<RoleResponse>> list() {
        return ResponseEntity.ok(roleService.findAll());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('roles:write')")
    public ResponseEntity<RoleResponse> create(@Valid @RequestBody CreateRoleRequest request) {
        return ResponseEntity.ok(roleService.create(request));
    }

    @PatchMapping("/{id}/permissions")
    @PreAuthorize("hasAuthority('roles:write')")
    public ResponseEntity<RoleResponse> updatePermissions(@PathVariable Long id,
                                                          @Valid @RequestBody UpdateRolePermissionsRequest request) {
        return ResponseEntity.ok(roleService.updatePermissions(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('roles:write')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        roleService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
