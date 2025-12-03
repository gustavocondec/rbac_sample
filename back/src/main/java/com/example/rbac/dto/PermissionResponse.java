package com.example.rbac.dto;

public record PermissionResponse(
        Long id,
        String name,
        String description
) {
}
