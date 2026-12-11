package com.gwaliorstudio.wedding.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public class PublicDtos {

    public record SocialLinksDto(String instagram, String youtube, String facebook) {}

    public record SiteConfigDto(
            String agencyName,
            String agencyNameHi,
            String tagline,
            String taglineHi,
            String city,
            String cityHi,
            String phone,
            String whatsappNumber,
            String email,
            String address,
            String addressHi,
            String googleMapsUrl,
            String googleMapsEmbedUrl,
            String heroMediaType,
            String heroImageUrl,
            String heroVideoUrl,
            String heroPosterUrl,
            SocialLinksDto socialLinks
    ) {}

    public record TeamMemberDto(
            String id,
            String name,
            String role,
            String roleHi,
            String bio,
            String bioHi,
            String photoUrl
    ) {}

    public record StorySliceDto(
            String id,
            String title,
            String titleHi,
            String text,
            String textHi,
            String imageUrl,
            String imageAlt
    ) {}

    public record AboutContentDto(
            String headline,
            String headlineHi,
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
            List<String> storyParagraphs,
            List<String> storyParagraphsHi,
            String approachTitle,
            String approachTitleHi,
            List<String> approachPoints,
            List<String> approachPointsHi,
            String experienceSummary,
            String experienceSummaryHi,
            List<TeamMemberDto> teamMembers
    ) {}

    public record ServiceDto(
            String id,
            String slug,
            String name,
            String nameHi,
            String description,
            String descriptionHi,
            String shortDescription,
            String shortDescriptionHi,
            String imageUrl,
            List<String> samplePhotos,
            String sampleVideoUrl,
            String iconName,
            boolean enabled,
            int sortOrder
    ) {}

    public record PackageDto(
            String id,
            String tier,
            String name,
            String nameHi,
            String tagline,
            String taglineHi,
            String description,
            String descriptionHi,
            List<String> inclusions,
            List<String> inclusionsHi,
            boolean highlighted,
            String pricingLabel,
            String pricingLabelHi,
            int sortOrder
    ) {}

    public record StoryPhotoDto(
            String id,
            String url,
            String alt,
            String caption,
            Integer width,
            Integer height,
            int sortOrder
    ) {}

    public record StoryDto(
            String id,
            String slug,
            String title,
            String titleHi,
            String coupleName,
            String location,
            String locationHi,
            String category,
            String coverImageUrl,
            String coverImageAlt,
            String summary,
            String summaryHi,
            String storyText,
            String storyTextHi,
            String videoUrl,
            String behindTheScenesText,
            String behindTheScenesTextHi,
            String behindTheScenesImageUrl,
            boolean featured,
            String publishedAt,
            List<StoryPhotoDto> photos
    ) {}

    public record VideoDto(
            String id,
            String title,
            String titleHi,
            String category,
            String videoUrl,
            String thumbnailUrl,
            boolean featured,
            int sortOrder
    ) {}

    public record TestimonialDto(
            String id,
            String clientName,
            String location,
            String quote,
            String quoteHi,
            String eventType,
            boolean enabled,
            int sortOrder
    ) {}

    public record EnquiryCreateRequest(
            @NotBlank(message = "Full name is required")
            @Size(max = 180)
            String fullName,

            @NotBlank(message = "Mobile number is required")
            @Size(max = 30)
            String phone,

            @Email(message = "Please enter a valid email address")
            @Size(max = 180)
            String email,

            @Size(max = 60)
            String selectedPackage,

            @Size(max = 120)
            String weddingDate,

            @Size(max = 250)
            String weddingLocation,

            Integer numberOfEvents,
            List<String> servicesRequired,

            @Size(max = 2000)
            String additionalRequirements,

            String honeypot
    ) {}

    public record EnquiryCreateResponse(
            String enquiryCode,
            String message
    ) {}
}
