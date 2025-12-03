package com.example.rbac.config;

import com.example.rbac.entity.Permission;
import com.example.rbac.entity.Role;
import com.example.rbac.entity.User;
import com.example.rbac.repository.PermissionRepository;
import com.example.rbac.repository.RoleRepository;
import com.example.rbac.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    private final PermissionRepository permissionRepository;
    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String adminEmail;
    private final String adminPassword;

    private static final List<String> DEFAULT_PERMISSIONS = Arrays.asList(
            "users:read", "users:write",
            "roles:read", "roles:write",
            "permissions:read", "permissions:write"
    );

    public DataInitializer(PermissionRepository permissionRepository,
                           RoleRepository roleRepository,
                           UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           @Value("${app.admin.email}") String adminEmail,
                           @Value("${app.admin.password}") String adminPassword) {
        this.permissionRepository = permissionRepository;
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(String... args) {
        seedPermissions();
        seedRoles();
        seedAdminUser();
    }

    private void seedPermissions() {
        DEFAULT_PERMISSIONS.forEach(p -> permissionRepository.findByName(p)
                .orElseGet(() -> permissionRepository.save(Permission.builder()
                        .name(p)
                        .description("Auto-created permission " + p)
                        .build())));
    }

    private void seedRoles() {
        Set<Permission> allPerms = new HashSet<>(permissionRepository.findAll());

        Role adminRole = roleRepository.findByName("ADMIN")
                .orElseGet(() -> Role.builder()
                        .name("ADMIN")
                        .description("Full access role")
                        .build());
        adminRole.setPermissions(allPerms);

        Role viewerRole = roleRepository.findByName("VIEWER")
                .orElseGet(() -> Role.builder()
                        .name("VIEWER")
                        .description("Read-only role")
                        .build());
        viewerRole.setPermissions(filterPermissions(allPerms, ".*:read"));

        roleRepository.save(adminRole);
        roleRepository.save(viewerRole);
    }

    private Set<Permission> filterPermissions(Set<Permission> permissions, String regex) {
        Set<Permission> filtered = new HashSet<>();
        permissions.stream()
                .filter(p -> p.getName().matches(regex))
                .forEach(filtered::add);
        return filtered;
    }

    private void seedAdminUser() {
        if (userRepository.existsByEmail(adminEmail)) {
            return;
        }
        Role adminRole = roleRepository.findByName("ADMIN")
                .orElseThrow(() -> new IllegalStateException("ADMIN role missing"));
        User admin = User.builder()
                .email(adminEmail)
                .fullName("Admin")
                .passwordHash(passwordEncoder.encode(adminPassword))
                .enabled(true)
                .roles(Set.of(adminRole))
                .build();
        userRepository.save(admin);
    }
}
