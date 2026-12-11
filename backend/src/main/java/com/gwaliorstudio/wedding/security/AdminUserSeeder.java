package com.gwaliorstudio.wedding.security;

import com.gwaliorstudio.wedding.entity.AdminUser;
import com.gwaliorstudio.wedding.repository.AdminUserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminUserSeeder implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(AdminUserSeeder.class);

    private final AdminUserRepository adminRepo;
    private final PasswordEncoder passwordEncoder;
    private final String seedUsername;
    private final String seedPassword;
    private final String seedFullName;

    public AdminUserSeeder(
            AdminUserRepository adminRepo,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.seed-username:}") String seedUsername,
            @Value("${app.admin.seed-password:}") String seedPassword,
            @Value("${app.admin.seed-full-name:Studio Admin}") String seedFullName
    ) {
        this.adminRepo = adminRepo;
        this.passwordEncoder = passwordEncoder;
        this.seedUsername = seedUsername;
        this.seedPassword = seedPassword;
        this.seedFullName = seedFullName;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (seedUsername == null || seedUsername.isBlank() || seedPassword == null || seedPassword.isBlank()) {
            if (adminRepo.count() == 0) {
                log.warn("No admin users exist and ADMIN_USERNAME / ADMIN_PASSWORD environment variables are not set. Set them to seed the first admin account.");
            }
            return;
        }

        if (adminRepo.findByUsername(seedUsername.trim()).isEmpty()) {
            AdminUser admin = new AdminUser();
            admin.setUsername(seedUsername.trim());
            admin.setPasswordHash(passwordEncoder.encode(seedPassword));
            admin.setFullName(seedFullName != null && !seedFullName.isBlank() ? seedFullName.trim() : "Studio Admin");
            admin.setRole("ADMIN");
            adminRepo.save(admin);
            log.info("Seeded initial admin user '{}'", seedUsername.trim());
        }
    }
}
