package restaraunt.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import restaraunt.backend.entity.Admin;
import restaraunt.backend.repository.AdminRepository;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.HexFormat;

@Service
public class AdminService implements CommandLineRunner {

    private static final int TOKEN_MINUTES = 30;

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final MailService mailService;
    private final SecureRandom secureRandom = new SecureRandom();

    @Value("${app.admin.email:admin@cuisine.com}")
    private String seedEmail;

    @Value("${app.admin.password:admin123}")
    private String seedPassword;

    @Value("${app.frontend.url}")
    private String frontendUrl;

    public AdminService(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder,
            MailService mailService
    ) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.mailService = mailService;
    }

    @Override
    public void run(String... args) {
        String email = normalize(seedEmail);

        if (adminRepository.count() == 0) {
            Admin admin = new Admin();
            admin.setEmail(email);
            admin.setPassword(passwordEncoder.encode(seedPassword));
            adminRepository.save(admin);
            return;
        }

        if (adminRepository.count() == 1 && !email.equals("admin@cuisine.com")) {
            Admin admin = adminRepository.findAll().getFirst();
            if (!email.equals(admin.getEmail())) {
                admin.setEmail(email);
                admin.setResetToken(null);
                admin.setResetTokenExpiry(null);
                adminRepository.save(admin);
            }
        }
    }

    public boolean login(String email, String password) {
        return adminRepository.findByEmail(normalize(email))
                .map(admin -> passwordEncoder.matches(password, admin.getPassword()))
                .orElse(false);
    }

    public void sendResetLink(String email) {
        String normalized = normalize(email);
        if (!normalized.contains("@")) {
            throw new IllegalArgumentException("Enter a valid email.");
        }

        if (!mailService.isConfigured()) {
            throw new IllegalStateException(
                    "Email sending isn't set up yet. Add the sender address and mail password in application.properties, then restart the server."
            );
        }

        Admin admin = adminRepository.findByEmail(normalized).orElseGet(this::findOrCreateAdmin);
        String previousEmail = admin.getEmail();
        String previousToken = admin.getResetToken();
        LocalDateTime previousExpiry = admin.getResetTokenExpiry();
        boolean created = admin.getId() == null;

        byte[] bytes = new byte[32];
        secureRandom.nextBytes(bytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        admin.setEmail(normalized);
        admin.setResetToken(hash(token));
        admin.setResetTokenExpiry(LocalDateTime.now().plusMinutes(TOKEN_MINUTES));
        if (admin.getPassword() == null || admin.getPassword().isBlank()) {
            admin.setPassword(passwordEncoder.encode(seedPassword));
        }
        adminRepository.save(admin);

        String link = frontendUrl.replaceAll("/$", "") + "/?reset=" + token;

        try {
            mailService.sendPasswordReset(normalized, link);
        } catch (RuntimeException exception) {
            if (created) {
                adminRepository.delete(admin);
            } else {
                admin.setEmail(previousEmail);
                admin.setResetToken(previousToken);
                admin.setResetTokenExpiry(previousExpiry);
                adminRepository.save(admin);
            }
            throw exception;
        }
    }

    private Admin findOrCreateAdmin() {
        return adminRepository.findAll().stream().findFirst().orElseGet(() -> {
            Admin admin = new Admin();
            admin.setPassword(passwordEncoder.encode(seedPassword));
            return admin;
        });
    }

    public void resetPassword(String token, String password) {
        if (password == null || password.length() < 6) {
            throw new IllegalArgumentException("Use at least 6 characters.");
        }

        Admin admin = adminRepository.findByResetToken(hash(token))
                .orElseThrow(() -> new IllegalArgumentException("This reset link is invalid or already used."));

        if (admin.getResetTokenExpiry() == null || admin.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            admin.setResetToken(null);
            admin.setResetTokenExpiry(null);
            adminRepository.save(admin);
            throw new IllegalArgumentException("This reset link has expired. Request a new one.");
        }

        admin.setPassword(passwordEncoder.encode(password));
        admin.setResetToken(null);
        admin.setResetTokenExpiry(null);
        adminRepository.save(admin);
    }

    private String normalize(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }

    private String hash(String token) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(token.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (Exception exception) {
            throw new IllegalStateException("Could not hash the reset token", exception);
        }
    }
}
