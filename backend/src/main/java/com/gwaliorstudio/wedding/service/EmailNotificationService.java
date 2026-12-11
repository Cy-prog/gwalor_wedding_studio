package com.gwaliorstudio.wedding.service;

import com.gwaliorstudio.wedding.entity.Enquiry;
import com.gwaliorstudio.wedding.entity.Quotation;
import jakarta.mail.internet.MimeMessage;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

public interface EmailNotificationService {
    void sendNewEnquiryNotification(Enquiry enquiry);
    boolean sendQuotationEmail(Enquiry enquiry, Quotation quotation, byte[] pdfBytes);
}

@Service
class PluggableEmailNotificationService implements EmailNotificationService {
    private static final Logger log = LoggerFactory.getLogger(PluggableEmailNotificationService.class);

    private final Optional<JavaMailSender> mailSender;
    private final boolean mailEnabled;
    private final String fromAddress;
    private final String ownerEmail;
    private final String smtpHost;

    PluggableEmailNotificationService(
            Optional<JavaMailSender> mailSender,
            @Value("${app.mail.enabled:false}") boolean mailEnabled,
            @Value("${app.mail.from:noreply@agencyname.example}") String fromAddress,
            @Value("${app.mail.owner-email:}") String ownerEmail,
            @Value("${spring.mail.host:}") String smtpHost
    ) {
        this.mailSender = mailSender;
        this.mailEnabled = mailEnabled;
        this.fromAddress = fromAddress;
        this.ownerEmail = ownerEmail;
        this.smtpHost = smtpHost;
    }

    private boolean isReady() {
        return mailEnabled && mailSender.isPresent() && smtpHost != null && !smtpHost.isBlank();
    }

    @Override
    public void sendNewEnquiryNotification(Enquiry enquiry) {
        String subject = "New Wedding Enquiry: " + enquiry.getEnquiryCode() + " (" + enquiry.getFullName() + ")";
        String body = """
                New wedding enquiry received:

                Enquiry ID: %s
                Name: %s
                Phone: %s
                Email: %s
                Package: %s
                Wedding Date: %s
                Location: %s
                Events: %s
                Notes: %s
                """.formatted(
                enquiry.getEnquiryCode(),
                enquiry.getFullName(),
                enquiry.getPhone(),
                enquiry.getEmail() != null ? enquiry.getEmail() : "-",
                enquiry.getSelectedPackage(),
                enquiry.getWeddingDate() != null ? enquiry.getWeddingDate() : "-",
                enquiry.getWeddingLocation() != null ? enquiry.getWeddingLocation() : "-",
                enquiry.getNumberOfEvents() != null ? enquiry.getNumberOfEvents() : "-",
                enquiry.getAdditionalRequirements() != null ? enquiry.getAdditionalRequirements() : "-"
        );

        if (!isReady() || ownerEmail == null || ownerEmail.isBlank()) {
            log.info("[Email Preview - SMTP disabled] To: {}, Subject: {}\n{}", ownerEmail, subject, body);
            return;
        }

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromAddress);
            message.setTo(ownerEmail);
            message.setSubject(subject);
            message.setText(body);
            mailSender.get().send(message);
        } catch (Exception ex) {
            log.warn("Failed to send owner enquiry email for {}: {}", enquiry.getEnquiryCode(), ex.getMessage());
        }
    }

    @Override
    public boolean sendQuotationEmail(Enquiry enquiry, Quotation quotation, byte[] pdfBytes) {
        if (enquiry.getEmail() == null || enquiry.getEmail().isBlank()) {
            return false;
        }

        String subject = "Your Wedding Photography Quotation (" + quotation.getQuotationCode() + ")";
        String text = """
                Namaste %s,

                Thank you for reaching out regarding your wedding celebrations.
                Please find attached your personalised quotation (%s) for Enquiry %s.

                Warm regards,
                Wedding Storytelling Studio
                """.formatted(enquiry.getFullName(), quotation.getQuotationCode(), enquiry.getEnquiryCode());

        if (!isReady()) {
            log.info("[Quotation Email Preview - SMTP disabled] To: {}, Subject: {}, PDF size: {} bytes",
                    enquiry.getEmail(), subject, pdfBytes.length);
            return true;
        }

        try {
            MimeMessage mime = mailSender.get().createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mime, true, "UTF-8");
            helper.setFrom(fromAddress);
            helper.setTo(enquiry.getEmail());
            helper.setSubject(subject);
            helper.setText(text);
            helper.addAttachment(quotation.getQuotationCode() + ".pdf", new ByteArrayResource(pdfBytes));
            mailSender.get().send(mime);
            return true;
        } catch (Exception ex) {
            log.warn("Failed to send quotation email {}: {}", quotation.getQuotationCode(), ex.getMessage());
            return false;
        }
    }
}
