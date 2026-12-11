package com.gwaliorstudio.wedding;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PublicApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void publicCatalogEndpointsReturnSeededData() throws Exception {
        mockMvc.perform(get("/api/public/settings"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.agencyName").value("Agency Name"));

        mockMvc.perform(get("/api/public/services"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(10));

        mockMvc.perform(get("/api/public/packages"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4));

        mockMvc.perform(get("/api/public/stories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4));

        mockMvc.perform(get("/api/public/stories/sample-heritage-wedding-gwalior"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.photos.length()").value(4));
    }

    @Test
    void submitEnquiryGeneratesFriendlyCodeAndRejectsHoneypotOrBadPhone() throws Exception {
        String validJson = """
                {
                  "fullName": "Rajesh Sharma",
                  "phone": "+91 98765 43210",
                  "email": "rajesh@example.com",
                  "selectedPackage": "Gold",
                  "weddingDate": "25 Nov 2026",
                  "weddingLocation": "Gwalior",
                  "numberOfEvents": 3,
                  "servicesRequired": ["Candid Photography", "Wedding Cinematography"],
                  "additionalRequirements": "Morning haldi and evening wedding"
                }
                """;

        mockMvc.perform(post("/api/public/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.enquiryCode").value(org.hamcrest.Matchers.matchesPattern("ENQ-\\d{4}-\\d{4}")));

        String honeypotJson = """
                {
                  "fullName": "Spam Bot",
                  "phone": "9876543210",
                  "selectedPackage": "Silver",
                  "honeypot": "http://spam.example"
                }
                """;

        mockMvc.perform(post("/api/public/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(honeypotJson))
                .andExpect(status().isBadRequest());

        String badPhoneJson = """
                {
                  "fullName": "Invalid Phone",
                  "phone": "12345",
                  "selectedPackage": "Silver"
                }
                """;

        mockMvc.perform(post("/api/public/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(badPhoneJson))
                .andExpect(status().isBadRequest());
    }
}
