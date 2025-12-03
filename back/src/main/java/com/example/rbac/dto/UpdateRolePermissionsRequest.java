package com.example.rbac.dto;

import jakarta.validation.constraints.NotNull;

import java.util.Set;

public record UpdateRolePermissionsRequest(
        @NotNull Set<Long> permissionIds
) {
}
