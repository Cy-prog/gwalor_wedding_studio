package com.gwaliorstudio.wedding.controller;

import com.gwaliorstudio.wedding.dto.PublicDtos.AboutContentDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.EnquiryCreateRequest;
import com.gwaliorstudio.wedding.dto.PublicDtos.EnquiryCreateResponse;
import com.gwaliorstudio.wedding.dto.PublicDtos.PackageDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.ServiceDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.SiteConfigDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.StoryDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.TestimonialDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.VideoDto;
import com.gwaliorstudio.wedding.service.EnquiryService;
import com.gwaliorstudio.wedding.service.PublicCatalogService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/public")
public class PublicController {
    private final PublicCatalogService catalogService;
    private final EnquiryService enquiryService;

    public PublicController(PublicCatalogService catalogService, EnquiryService enquiryService) {
        this.catalogService = catalogService;
        this.enquiryService = enquiryService;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP");
    }

    @GetMapping("/settings")
    public SiteConfigDto settings() {
        return catalogService.getSiteSettings();
    }

    @GetMapping("/about")
    public AboutContentDto about() {
        return catalogService.getAboutContent();
    }

    @GetMapping("/services")
    public List<ServiceDto> services() {
        return catalogService.getEnabledServices();
    }

    @GetMapping("/packages")
    public List<PackageDto> packages() {
        return catalogService.getPackages();
    }

    @GetMapping("/stories")
    public List<StoryDto> stories(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Boolean featured
    ) {
        return catalogService.getStories(category, featured);
    }

    @GetMapping("/stories/{slug}")
    public StoryDto storyBySlug(@PathVariable String slug) {
        return catalogService.getStoryBySlug(slug)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found"));
    }

    @GetMapping("/videos")
    public List<VideoDto> videos() {
        return catalogService.getVideos();
    }

    @GetMapping("/testimonials")
    public List<TestimonialDto> testimonials() {
        return catalogService.getEnabledTestimonials();
    }

    @PostMapping("/enquiries")
    public ResponseEntity<EnquiryCreateResponse> submitEnquiry(
            @Valid @RequestBody EnquiryCreateRequest request,
            HttpServletRequest httpRequest
    ) {
        String forwarded = httpRequest.getHeader("X-Forwarded-For");
        String clientIp = (forwarded != null && !forwarded.isBlank())
                ? forwarded.split(",")[0].trim()
                : httpRequest.getRemoteAddr();

        EnquiryCreateResponse created = enquiryService.submitEnquiry(request, clientIp);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
