package com.gwaliorstudio.wedding.dto;

import com.gwaliorstudio.wedding.dto.PublicDtos.StorySliceDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.TeamMemberDto;
import com.gwaliorstudio.wedding.entity.EnquiryStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public class AdminDtos {

    public record LoginRequest(
            @NotBlank String username,
            @NotBlank String password
    ) {}

    public record LoginResponse(
            String token,
            String username,
            String fullName,
            String role
    ) {}

    public record EnquirySummaryDto(
            Long id,
            String enquiryCode,
            Long customerId,
            String fullName,
            String phone,
            String email,
            String selectedPackage,
            String weddingDate,
            String weddingLocation,
            Integer numberOfEvents,
            List<String> servicesRequired,
            String additionalRequirements,
            EnquiryStatus status,
            String createdAt,
            String updatedAt
    ) {}

    public record QuotationItemDto(
            @NotBlank String description,
            int quantity,
            @NotNull BigDecimal amount
    ) {}

    public record QuotationCreateRequest(
            @NotBlank String title,
            @NotEmpty @Valid List<QuotationItemDto> items,
            String notes,
            String validUntil
    ) {}

    public record QuotationDto(
            Long id,
            String quotationCode,
            Long enquiryId,
            String enquiryCode,
            String title,
            List<QuotationItemDto> items,
            BigDecimal totalAmount,
            String notes,
            String validUntil,
            boolean sentViaEmail,
            String createdAt
    ) {}

    public record EnquiryDetailDto(
            EnquirySummaryDto enquiry,
            List<QuotationDto> quotations
    ) {}

    public record EnquiryStatusUpdateRequest(@NotNull EnquiryStatus status) {}

    public record DashboardSummaryDto(
            Map<String, Long> statusCounts,
            long totalEnquiries,
            long totalCustomers,
            long totalStories,
            List<EnquirySummaryDto> recentEnquiries
    ) {}

    public record CustomerSummaryDto(
            Long id,
            String fullName,
            String phone,
            String email,
            String city,
            String notes,
            int enquiryCount,
            String createdAt,
            String updatedAt
    ) {}

    public record CustomerDetailDto(
            CustomerSummaryDto customer,
            List<EnquirySummaryDto> enquiries
    ) {}

    public record StoryPhotoUpsertDto(
            @NotBlank String url,
            @NotBlank String alt,
            String caption,
            Integer width,
            Integer height,
            int sortOrder
    ) {}

    public record StoryUpsertRequest(
            @NotBlank String slug,
            @NotBlank String title,
            @NotBlank String titleHi,
            @NotBlank String coupleName,
            @NotBlank String location,
            @NotBlank String locationHi,
            @NotBlank String category,
            @NotBlank String coverImageUrl,
            @NotBlank String coverImageAlt,
            @NotBlank String summary,
            @NotBlank String summaryHi,
            @NotBlank String storyText,
            @NotBlank String storyTextHi,
            String videoUrl,
            String behindTheScenesText,
            String behindTheScenesTextHi,
            String behindTheScenesImageUrl,
            boolean featured,
            String publishedAt,
            List<@Valid StoryPhotoUpsertDto> photos
    ) {}

    public record VideoUpsertRequest(
            @NotBlank String title,
            @NotBlank String titleHi,
            @NotBlank String category,
            @NotBlank String videoUrl,
            String thumbnailUrl,
            boolean featured,
            int sortOrder
    ) {}

    public record PackageUpdateRequest(
            @NotBlank String name,
            @NotBlank String nameHi,
            @NotBlank String tagline,
            @NotBlank String taglineHi,
            @NotBlank String description,
            @NotBlank String descriptionHi,
            @NotNull List<String> inclusions,
            @NotNull List<String> inclusionsHi,
            boolean highlighted,
            @NotBlank String pricingLabel,
            @NotBlank String pricingLabelHi,
            int sortOrder
    ) {}

    public record ServiceUpdateRequest(
            @NotBlank String name,
            @NotBlank String nameHi,
            @NotBlank String description,
            @NotBlank String descriptionHi,
            String shortDescription,
            String shortDescriptionHi,
            String imageUrl,
            List<String> samplePhotos,
            String sampleVideoUrl,
            @NotBlank String iconName,
            boolean enabled,
            int sortOrder
    ) {}

    public record TestimonialUpsertRequest(
            @NotBlank String clientName,
            @NotBlank String location,
            @NotBlank String quote,
            @NotBlank String quoteHi,
            @NotBlank String eventType,
            boolean enabled,
            int sortOrder
    ) {}

    public record SiteSettingsUpdateRequest(
            @NotBlank String agencyName,
            @NotBlank String agencyNameHi,
            @NotBlank String tagline,
            @NotBlank String taglineHi,
            @NotBlank String city,
            @NotBlank String cityHi,
            @NotBlank String phone,
            @NotBlank String whatsappNumber,
            @NotBlank String email,
            @NotBlank String address,
            @NotBlank String addressHi,
            @NotBlank String googleMapsUrl,
            @NotBlank String googleMapsEmbedUrl,
            @NotBlank String heroMediaType,
            @NotBlank String heroImageUrl,
            String heroVideoUrl,
            String heroPosterUrl,
            String instagram,
            String youtube,
            String facebook
    ) {}

    public record AboutContentUpdateRequest(
            @NotBlank String headline,
            @NotBlank String headlineHi,
            String heroImageUrl,
            String tagline,
            String taglineHi,
            String whyTitle,
            String whyTitleHi,
            String whyBody,
            String whyBodyHi,
            List<StorySliceDto> storySlices,
            String closingLine,
            String closingLineHi,
            @NotNull List<String> storyParagraphs,
            @NotNull List<String> storyParagraphsHi,
            @NotBlank String approachTitle,
            @NotBlank String approachTitleHi,
            @NotNull List<String> approachPoints,
            @NotNull List<String> approachPointsHi,
            @NotBlank String experienceSummary,
            @NotBlank String experienceSummaryHi,
            @NotNull List<TeamMemberDto> teamMembers
    ) {}
}
