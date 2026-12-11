package com.gwaliorstudio.wedding;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@TestPropertySource(properties = {
        "app.admin.seed-username=testadmin",
        "app.admin.seed-password=StrongTestPassword123!"
})
class AdminApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void adminWorkflowEnquiryStatusQuotationPdfAndEmail() throws Exception {
        // 1. Admin endpoint rejects unauthenticated access
        mockMvc.perform(get("/api/admin/dashboard"))
                .andExpect(status().isUnauthorized());

        // 2. Login with seeded env-based admin user
        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"testadmin\",\"password\":\"StrongTestPassword123!\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn();

        String token = objectMapper.readTree(loginResult.getResponse().getContentAsString())
                .get("token").asText();

        // 3. Submit a public enquiry
        String enquiryPayload = """
                {
                  "fullName": "Priya Tiwari",
                  "phone": "9811223344",
                  "email": "priya@example.com",
                  "selectedPackage": "Platinum",
                  "weddingDate": "12 Dec 2026",
                  "weddingLocation": "Taj Usha Kiran Palace, Gwalior",
                  "numberOfEvents": 3,
                  "servicesRequired": ["Candid Photography", "Wedding Cinematography"]
                }
                """;

        mockMvc.perform(post("/api/public/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(enquiryPayload))
                .andExpect(status().isCreated());

        // 4. List enquiries in admin
        MvcResult listResult = mockMvc.perform(get("/api/admin/enquiries")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode listJson = objectMapper.readTree(listResult.getResponse().getContentAsString());
        assertThat(listJson.isArray()).isTrue();
        assertThat(listJson.size()).isGreaterThanOrEqualTo(1);
        long enquiryId = listJson.get(0).get("id").asLong();

        // 5. Update status to CONTACTED
        mockMvc.perform(patch("/api/admin/enquiries/" + enquiryId + "/status")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"CONTACTED\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONTACTED"));

        // 6. Create quotation
        String quoPayload = """
                {
                  "title": "Platinum Wedding Coverage",
                  "items": [
                    {"description": "Photography & Candid Team (3 Events)", "quantity": 1, "amount": 85000},
                    {"description": "Cinema Film + Drone", "quantity": 1, "amount": 65000}
                  ],
                  "notes": "Includes pre-wedding shoot in Gwalior",
                  "validUntil": "2026-11-30"
                }
                """;

        MvcResult quoResult = mockMvc.perform(post("/api/admin/enquiries/" + enquiryId + "/quotations")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(quoPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.totalAmount").value(150000))
                .andReturn();

        long quotationId = objectMapper.readTree(quoResult.getResponse().getContentAsString())
                .get("id").asLong();

        // 7. Download PDF
        MvcResult pdfResult = mockMvc.perform(get("/api/admin/quotations/" + quotationId + "/pdf")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_PDF))
                .andReturn();

        byte[] pdfBytes = pdfResult.getResponse().getContentAsByteArray();
        assertThat(new String(pdfBytes, 0, 5)).isEqualTo("%PDF-");

        // 8. Send quotation email -> marks sentViaEmail=true and enquiry status=QUOTATION_SENT
        mockMvc.perform(post("/api/admin/quotations/" + quotationId + "/send-email")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.sentViaEmail").value(true));

        mockMvc.perform(get("/api/admin/enquiries/" + enquiryId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.enquiry.status").value("QUOTATION_SENT"));
    }
}
