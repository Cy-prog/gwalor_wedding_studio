package com.gwaliorstudio.wedding.controller;

import com.gwaliorstudio.wedding.dto.AdminDtos.*;
import com.gwaliorstudio.wedding.dto.PublicDtos.*;
import com.gwaliorstudio.wedding.entity.EnquiryStatus;
import com.gwaliorstudio.wedding.service.AdminService;
import com.gwaliorstudio.wedding.service.CloudinaryService;
import com.gwaliorstudio.wedding.service.PublicCatalogService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final AdminService adminService;
    private final PublicCatalogService catalogService;
    private final CloudinaryService cloudinaryService;

    public AdminController(
            AdminService adminService,
            PublicCatalogService catalogService,
            CloudinaryService cloudinaryService
    ) {
        this.adminService = adminService;
        this.catalogService = catalogService;
        this.cloudinaryService = cloudinaryService;
    }

    @GetMapping("/dashboard")
    public DashboardSummaryDto dashboard() {
        return adminService.getDashboardSummary();
    }

    // Enquiries & Quotations
    @GetMapping("/enquiries")
    public List<EnquirySummaryDto> listEnquiries(
            @RequestParam(required = false) EnquiryStatus status,
            @RequestParam(required = false) String q
    ) {
        return adminService.listEnquiries(status, q);
    }

    @GetMapping("/enquiries/{id}")
    public EnquiryDetailDto getEnquiry(@PathVariable Long id) {
        return adminService.getEnquiryDetail(id);
    }

    @PatchMapping("/enquiries/{id}/status")
    public EnquirySummaryDto updateEnquiryStatus(
            @PathVariable Long id,
            @Valid @RequestBody EnquiryStatusUpdateRequest req
    ) {
        return adminService.updateEnquiryStatus(id, req.status());
    }

    @PostMapping("/enquiries/{enquiryId}/quotations")
    public ResponseEntity<QuotationDto> createQuotation(
            @PathVariable Long enquiryId,
            @Valid @RequestBody QuotationCreateRequest req
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createQuotation(enquiryId, req));
    }

    @GetMapping("/quotations/{id}/pdf")
    public ResponseEntity<byte[]> downloadQuotationPdf(@PathVariable Long id) {
        byte[] pdf = adminService.generateQuotationPdf(id);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=quotation-" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    @PostMapping("/quotations/{id}/send-email")
    public QuotationDto sendQuotationEmail(@PathVariable Long id) {
        return adminService.sendQuotationEmail(id);
    }

    // Customers
    @GetMapping("/customers")
    public List<CustomerSummaryDto> listCustomers(@RequestParam(required = false) String q) {
        return adminService.listCustomers(q);
    }

    @GetMapping("/customers/{id}")
    public CustomerDetailDto getCustomer(@PathVariable Long id) {
        return adminService.getCustomerDetail(id);
    }

    // Stories & Portfolio
    @GetMapping("/stories")
    public List<StoryDto> listStories() {
        return adminService.listAllStories();
    }

    @PostMapping("/stories")
    public ResponseEntity<StoryDto> createStory(@Valid @RequestBody StoryUpsertRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createStory(req));
    }

    @PutMapping("/stories/{id}")
    public StoryDto updateStory(@PathVariable Long id, @Valid @RequestBody StoryUpsertRequest req) {
        return adminService.updateStory(id, req);
    }

    @DeleteMapping("/stories/{id}")
    public Map<String, String> deleteStory(@PathVariable Long id) {
        adminService.deleteStory(id);
        return Map.of("status", "deleted");
    }

    // Cloudinary Image Upload
    @PostMapping(value = "/uploads/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public CloudinaryService.UploadResult uploadImage(@RequestParam("file") MultipartFile file) {
        return cloudinaryService.uploadImage(file);
    }

    // Videos
    @GetMapping("/videos")
    public List<VideoDto> listVideos() {
        return adminService.listVideos();
    }

    @PostMapping("/videos")
    public ResponseEntity<VideoDto> createVideo(@Valid @RequestBody VideoUpsertRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createVideo(req));
    }

    @PutMapping("/videos/{id}")
    public VideoDto updateVideo(@PathVariable Long id, @Valid @RequestBody VideoUpsertRequest req) {
        return adminService.updateVideo(id, req);
    }

    @DeleteMapping("/videos/{id}")
    public Map<String, String> deleteVideo(@PathVariable Long id) {
        adminService.deleteVideo(id);
        return Map.of("status", "deleted");
    }

    // Packages
    @GetMapping("/packages")
    public List<PackageDto> listPackages() {
        return adminService.listPackages();
    }

    @PutMapping("/packages/{id}")
    public PackageDto updatePackage(@PathVariable Long id, @Valid @RequestBody PackageUpdateRequest req) {
        return adminService.updatePackage(id, req);
    }

    // Services
    @GetMapping("/services")
    public List<ServiceDto> listServices() {
        return adminService.listAllServices();
    }

    @PutMapping("/services/{id}")
    public ServiceDto updateService(@PathVariable Long id, @Valid @RequestBody ServiceUpdateRequest req) {
        return adminService.updateService(id, req);
    }

    // Testimonials
    @GetMapping("/testimonials")
    public List<TestimonialDto> listTestimonials() {
        return adminService.listAllTestimonials();
    }

    @PostMapping("/testimonials")
    public ResponseEntity<TestimonialDto> createTestimonial(@Valid @RequestBody TestimonialUpsertRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createTestimonial(req));
    }

    @PutMapping("/testimonials/{id}")
    public TestimonialDto updateTestimonial(@PathVariable Long id, @Valid @RequestBody TestimonialUpsertRequest req) {
        return adminService.updateTestimonial(id, req);
    }

    @DeleteMapping("/testimonials/{id}")
    public Map<String, String> deleteTestimonial(@PathVariable Long id) {
        adminService.deleteTestimonial(id);
        return Map.of("status", "deleted");
    }

    // Site Settings & About
    @GetMapping("/settings")
    public SiteConfigDto getSettings() {
        return catalogService.getSiteSettings();
    }

    @PutMapping("/settings")
    public SiteConfigDto updateSettings(@Valid @RequestBody SiteSettingsUpdateRequest req) {
        return adminService.updateSiteSettings(req);
    }

    @GetMapping("/about")
    public AboutContentDto getAbout() {
        return catalogService.getAboutContent();
    }

    @PutMapping("/about")
    public AboutContentDto updateAbout(@Valid @RequestBody AboutContentUpdateRequest req) {
        return adminService.updateAboutContent(req);
    }
}
