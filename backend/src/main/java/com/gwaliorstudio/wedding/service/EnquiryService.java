package com.gwaliorstudio.wedding.service;

import com.gwaliorstudio.wedding.dto.PublicDtos.EnquiryCreateRequest;
import com.gwaliorstudio.wedding.dto.PublicDtos.EnquiryCreateResponse;
import com.gwaliorstudio.wedding.entity.Customer;
import com.gwaliorstudio.wedding.entity.Enquiry;
import com.gwaliorstudio.wedding.entity.EnquiryStatus;
import com.gwaliorstudio.wedding.repository.CustomerRepository;
import com.gwaliorstudio.wedding.repository.EnquiryRepository;
import java.time.Instant;
import java.time.Year;
import java.util.Collections;
import java.util.Optional;
import java.util.regex.Pattern;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class EnquiryService {
    private static final Pattern INDIAN_MOBILE_PATTERN = Pattern.compile("^[6-9]\\d{9}$");

    private final EnquiryRepository enquiryRepo;
    private final CustomerRepository customerRepo;
    private final RateLimiterService rateLimiter;
    private final EmailNotificationService emailService;
    private final JsonCodec jsonCodec;

    public EnquiryService(
            EnquiryRepository enquiryRepo,
            CustomerRepository customerRepo,
            RateLimiterService rateLimiter,
            EmailNotificationService emailService,
            JsonCodec jsonCodec
    ) {
        this.enquiryRepo = enquiryRepo;
        this.customerRepo = customerRepo;
        this.rateLimiter = rateLimiter;
        this.emailService = emailService;
        this.jsonCodec = jsonCodec;
    }

    public String normalizeIndianPhone(String raw) {
        if (raw == null) return null;
        String digits = raw.replaceAll("\\D", "");
        if (digits.length() == 10 && INDIAN_MOBILE_PATTERN.matcher(digits).matches()) {
            return digits;
        }
        if (digits.length() == 12 && digits.startsWith("91")) {
            String sub = digits.substring(2);
            if (INDIAN_MOBILE_PATTERN.matcher(sub).matches()) return sub;
        }
        if (digits.length() == 11 && digits.startsWith("0")) {
            String sub = digits.substring(1);
            if (INDIAN_MOBILE_PATTERN.matcher(sub).matches()) return sub;
        }
        return null;
    }

    @Transactional
    public EnquiryCreateResponse submitEnquiry(EnquiryCreateRequest req, String clientIp) {
        if (req.honeypot() != null && !req.honeypot().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid enquiry submission.");
        }

        if (!rateLimiter.tryConsume(clientIp != null ? clientIp : "unknown")) {
            throw new ResponseStatusException(
                    HttpStatus.TOO_MANY_REQUESTS,
                    "Too many enquiry requests. Please wait a few minutes or message us on WhatsApp."
            );
        }

        String normalizedPhone = normalizeIndianPhone(req.phone());
        if (normalizedPhone == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please enter a valid 10-digit Indian mobile number."
            );
        }

        Customer customer = customerRepo.findByPhone(normalizedPhone).orElseGet(() -> {
            Customer created = new Customer();
            created.setPhone(normalizedPhone);
            created.setFullName(req.fullName().trim());
            created.setEmail(req.email() != null && !req.email().isBlank() ? req.email().trim() : null);
            created.setCity(req.weddingLocation() != null ? req.weddingLocation().trim() : null);
            return customerRepo.save(created);
        });

        customer.setFullName(req.fullName().trim());
        if (req.email() != null && !req.email().isBlank()) {
            customer.setEmail(req.email().trim());
        }
        if (req.weddingLocation() != null && !req.weddingLocation().isBlank()) {
            customer.setCity(req.weddingLocation().trim());
        }
        customer.setUpdatedAt(Instant.now());
        customerRepo.save(customer);

        String code = generateNextEnquiryCode();

        Enquiry enquiry = new Enquiry();
        enquiry.setEnquiryCode(code);
        enquiry.setCustomer(customer);
        enquiry.setFullName(req.fullName().trim());
        enquiry.setPhone(normalizedPhone);
        enquiry.setEmail(req.email() != null && !req.email().isBlank() ? req.email().trim() : null);
        enquiry.setSelectedPackage(
                req.selectedPackage() != null && !req.selectedPackage().isBlank()
                        ? req.selectedPackage().trim()
                        : "Custom"
        );
        enquiry.setWeddingDate(req.weddingDate() != null ? req.weddingDate().trim() : null);
        enquiry.setWeddingLocation(req.weddingLocation() != null ? req.weddingLocation().trim() : null);
        enquiry.setNumberOfEvents(req.numberOfEvents());
        enquiry.setServicesRequiredJson(
                jsonCodec.toJson(req.servicesRequired() != null ? req.servicesRequired() : Collections.emptyList())
        );
        enquiry.setAdditionalRequirements(
                req.additionalRequirements() != null ? req.additionalRequirements().trim() : null
        );
        enquiry.setStatus(EnquiryStatus.NEW);

        Enquiry saved = enquiryRepo.save(enquiry);
        emailService.sendNewEnquiryNotification(saved);

        return new EnquiryCreateResponse(
                saved.getEnquiryCode(),
                "Thank you! Your enquiry has been received."
        );
    }

    private synchronized String generateNextEnquiryCode() {
        String prefix = "ENQ-" + Year.now().getValue() + "-";
        Optional<Enquiry> latest = enquiryRepo.findTopByEnquiryCodeStartingWithOrderByEnquiryCodeDesc(prefix);
        int nextSeq = 1;
        if (latest.isPresent()) {
            String code = latest.get().getEnquiryCode();
            String suffix = code.substring(prefix.length());
            try {
                nextSeq = Integer.parseInt(suffix) + 1;
            } catch (NumberFormatException ignored) {
                nextSeq = 1;
            }
        }
        return prefix + String.format("%04d", nextSeq);
    }
}
