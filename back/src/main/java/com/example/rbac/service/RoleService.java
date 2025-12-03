package com.example.rbac.service;

import com.example.rbac.dto.CreateRoleRequest;
import com.example.rbac.dto.RoleResponse;
import com.example.rbac.dto.UpdateRolePermissionsRequest;
import com.example.rbac.entity.Permission;
import com.example.rbac.entity.Role;
import com.example.rbac.repository.PermissionRepository;
import com.example.rbac.repository.RoleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class RoleService {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;

    public RoleService(RoleRepository roleRepository, PermissionRepository permissionRepository) {
        this.roleRepository = roleRepository;
        this.permissionRepository = permissionRepository;
    }

    @Transactional(readOnly = true)
    public List<RoleResponse> findAll() {
        return roleRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public RoleResponse create(CreateRoleRequest request) {
        if (roleRepository.existsByName(request.name())) {
            throw new IllegalArgumentException("Role name already exists");
        }
        Set<Permission> permissions = new HashSet<>(permissionRepository.findAllById(request.permissionIds()));
        Role role = Role.builder()
                .name(request.name())
                .description(request.description())
                .permissions(permissions)
                .build();
        Role saved = roleRepository.save(role);
        return toResponse(saved);
    }

    @Transactional
    public RoleResponse updatePermissions(Long roleId, UpdateRolePermissionsRequest request) {
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new IllegalArgumentException("Role not found"));
        Set<Permission> permissions = new HashSet<>(permissionRepository.findAllById(request.permissionIds()));
        role.setPermissions(permissions);
        Role saved = roleRepository.save(role);
        return toResponse(saved);
    }

    @Transactional
    public void delete(Long id) {
        roleRepository.deleteById(id);
    }

    private RoleResponse toResponse(Role role) {
        Set<String> permissionNames = role.getPermissions().stream()
                .map(Permission::getName)
                .collect(Collectors.toSet());
        return new RoleResponse(role.getId(), role.getName(), role.getDescription(), permissionNames);
    }
}
