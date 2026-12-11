package com.gwaliorstudio.wedding.controller;

import com.gwaliorstudio.wedding.dto.AdminDtos.LoginRequest;
import com.gwaliorstudio.wedding.dto.AdminDtos.LoginResponse;
import com.gwaliorstudio.wedding.entity.AdminUser;
import com.gwaliorstudio.wedding.repository.AdminUserRepository;
import com.gwaliorstudio.wedding.security.JwtService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AdminUserRepository adminRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(
            AdminUserRepository adminRepo,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {
        this.adminRepo = adminRepo;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest req) {
        AdminUser admin = adminRepo.findByUsername(req.username().trim())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password"));

        if (!passwordEncoder.matches(req.password(), admin.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password");
        }

        String token = jwtService.generateToken(admin.getUsername(), admin.getRole());
        return new LoginResponse(token, admin.getUsername(), admin.getFullName(), admin.getRole());
    }

    @GetMapping("/me")
    public Map<String, String> me(Authentication authentication) {
        AdminUser admin = adminRepo.findByUsername(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
        return Map.of(
                "username", admin.getUsername(),
                "fullName", admin.getFullName(),
                "role", admin.getRole()
        );
    }
}
