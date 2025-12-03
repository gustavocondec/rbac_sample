package com.example.rbac.dto;

import java.time.Instant;
import java.util.Set;

public record UserResponse(
        Long id,
        String email,
        String fullName,
        boolean enabled,
        Instant createdAt,
        Set<String> roles,
        Set<String> permissions
) {
}
