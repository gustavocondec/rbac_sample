package com.example.rbac.dto;

import jakarta.validation.constraints.NotNull;

import java.util.Set;

public record UpdateUserRolesRequest(
        @NotNull Set<Long> roleIds
) {
}
