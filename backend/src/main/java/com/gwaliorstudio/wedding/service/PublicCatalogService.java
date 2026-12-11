package com.gwaliorstudio.wedding.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.gwaliorstudio.wedding.dto.PublicDtos.AboutContentDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.PackageDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.ServiceDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.SiteConfigDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.SocialLinksDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.StoryDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.StoryPhotoDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.StorySliceDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.TeamMemberDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.TestimonialDto;
import com.gwaliorstudio.wedding.dto.PublicDtos.VideoDto;
import com.gwaliorstudio.wedding.entity.AboutContent;
import com.gwaliorstudio.wedding.entity.ServiceItem;
import com.gwaliorstudio.wedding.entity.SiteSettings;
import com.gwaliorstudio.wedding.entity.Testimonial;
import com.gwaliorstudio.wedding.entity.VideoItem;
import com.gwaliorstudio.wedding.entity.WeddingPackage;
import com.gwaliorstudio.wedding.entity.WeddingStory;
import com.gwaliorstudio.wedding.repository.AboutContentRepository;
import com.gwaliorstudio.wedding.repository.ServiceItemRepository;
import com.gwaliorstudio.wedding.repository.SiteSettingsRepository;
import com.gwaliorstudio.wedding.repository.TestimonialRepository;
import com.gwaliorstudio.wedding.repository.VideoItemRepository;
import com.gwaliorstudio.wedding.repository.WeddingPackageRepository;
import com.gwaliorstudio.wedding.repository.WeddingStoryRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PublicCatalogService {
    private static final TypeReference<List<String>> STRING_LIST_TYPE = new TypeReference<>() {};
    private static final TypeReference<List<TeamMemberDto>> TEAM_LIST_TYPE = new TypeReference<>() {};
    private static final TypeReference<List<StorySliceDto>> SLICE_LIST_TYPE = new TypeReference<>() {};

    private final SiteSettingsRepository siteSettingsRepo;
    private final AboutContentRepository aboutRepo;
    private final ServiceItemRepository serviceRepo;
    private final WeddingPackageRepository packageRepo;
    private final WeddingStoryRepository storyRepo;
    private final VideoItemRepository videoRepo;
    private final TestimonialRepository testimonialRepo;
    private final JsonCodec jsonCodec;

    public PublicCatalogService(
            SiteSettingsRepository siteSettingsRepo,
            AboutContentRepository aboutRepo,
            ServiceItemRepository serviceRepo,
            WeddingPackageRepository packageRepo,
            WeddingStoryRepository storyRepo,
            VideoItemRepository videoRepo,
            TestimonialRepository testimonialRepo,
            JsonCodec jsonCodec
    ) {
        this.siteSettingsRepo = siteSettingsRepo;
        this.aboutRepo = aboutRepo;
        this.serviceRepo = serviceRepo;
        this.packageRepo = packageRepo;
        this.storyRepo = storyRepo;
        this.videoRepo = videoRepo;
        this.testimonialRepo = testimonialRepo;
        this.jsonCodec = jsonCodec;
    }

    public SiteConfigDto getSiteSettings() {
        SiteSettings s = siteSettingsRepo.findById(1L)
                .orElseThrow(() -> new IllegalStateException("Site settings not initialized"));
        return toSiteConfigDto(s);
    }

    public AboutContentDto getAboutContent() {
        AboutContent a = aboutRepo.findById(1L)
                .orElseThrow(() -> new IllegalStateException("About content not initialized"));
        return toAboutDto(a);
    }

    public List<ServiceDto> getEnabledServices() {
        return serviceRepo.findByEnabledTrueOrderBySortOrderAsc().stream()
                .map(this::toServiceDto)
                .toList();
    }

    public List<PackageDto> getPackages() {
        return packageRepo.findAllByOrderBySortOrderAsc().stream()
                .map(this::toPackageDto)
                .toList();
    }

    public List<StoryDto> getStories(String category, Boolean featured) {
        List<WeddingStory> stories;
        if (Boolean.TRUE.equals(featured)) {
            stories = storyRepo.findByFeaturedTrueOrderByPublishedAtDesc();
        } else if (category != null && !category.isBlank() && !"all".equalsIgnoreCase(category)) {
            stories = storyRepo.findByCategoryOrderByPublishedAtDesc(category);
        } else {
            stories = storyRepo.findAllByOrderByPublishedAtDesc();
        }
        return stories.stream().map(this::toStoryDto).toList();
    }

    public Optional<StoryDto> getStoryBySlug(String slug) {
        return storyRepo.findBySlug(slug).map(this::toStoryDto);
    }

    public List<VideoDto> getVideos() {
        return videoRepo.findAllByOrderBySortOrderAsc().stream()
                .map(this::toVideoDto)
                .toList();
    }

    public List<TestimonialDto> getEnabledTestimonials() {
        return testimonialRepo.findByEnabledTrueOrderBySortOrderAsc().stream()
                .map(this::toTestimonialDto)
                .toList();
    }

    public SiteConfigDto toSiteConfigDto(SiteSettings s) {
        return new SiteConfigDto(
                s.getAgencyName(),
                s.getAgencyNameHi(),
                s.getTagline(),
                s.getTaglineHi(),
                s.getCity(),
                s.getCityHi(),
                s.getPhone(),
                s.getWhatsappNumber(),
                s.getEmail(),
                s.getAddress(),
                s.getAddressHi(),
                s.getGoogleMapsUrl(),
                s.getGoogleMapsEmbedUrl(),
                s.getHeroMediaType(),
                s.getHeroImageUrl(),
                s.getHeroVideoUrl(),
                s.getHeroPosterUrl(),
                new SocialLinksDto(s.getInstagramUrl(), s.getYoutubeUrl(), s.getFacebookUrl())
        );
    }

    public AboutContentDto toAboutDto(AboutContent a) {
        return new AboutContentDto(
                a.getHeadline(),
                a.getHeadlineHi(),
                a.getHeroImageUrl(),
                a.getTagline(),
                a.getTaglineHi(),
                a.getWhyTitle(),
                a.getWhyTitleHi(),
                a.getWhyBody(),
                a.getWhyBodyHi(),
                jsonCodec.fromJsonList(a.getStorySlicesJson(), SLICE_LIST_TYPE),
                a.getClosingLine(),
                a.getClosingLineHi(),
                jsonCodec.fromJsonList(a.getStoryParagraphsJson(), STRING_LIST_TYPE),
                jsonCodec.fromJsonList(a.getStoryParagraphsHiJson(), STRING_LIST_TYPE),
                a.getApproachTitle(),
                a.getApproachTitleHi(),
                jsonCodec.fromJsonList(a.getApproachPointsJson(), STRING_LIST_TYPE),
                jsonCodec.fromJsonList(a.getApproachPointsHiJson(), STRING_LIST_TYPE),
                a.getExperienceSummary(),
                a.getExperienceSummaryHi(),
                jsonCodec.fromJsonList(a.getTeamMembersJson(), TEAM_LIST_TYPE)
        );
    }

    public ServiceDto toServiceDto(ServiceItem s) {
        return new ServiceDto(
                String.valueOf(s.getId()),
                s.getSlug(),
                s.getName(),
                s.getNameHi(),
                s.getDescription(),
                s.getDescriptionHi(),
                s.getShortDescription(),
                s.getShortDescriptionHi(),
                s.getImageUrl(),
                jsonCodec.fromJsonList(s.getSamplePhotosJson(), STRING_LIST_TYPE),
                s.getSampleVideoUrl(),
                s.getIconName(),
                s.isEnabled(),
                s.getSortOrder()
        );
    }

    public PackageDto toPackageDto(WeddingPackage p) {
        return new PackageDto(
                String.valueOf(p.getId()),
                p.getTier(),
                p.getName(),
                p.getNameHi(),
                p.getTagline(),
                p.getTaglineHi(),
                p.getDescription(),
                p.getDescriptionHi(),
                jsonCodec.fromJsonList(p.getInclusionsJson(), STRING_LIST_TYPE),
                jsonCodec.fromJsonList(p.getInclusionsHiJson(), STRING_LIST_TYPE),
                p.isHighlighted(),
                p.getPricingLabel(),
                p.getPricingLabelHi(),
                p.getSortOrder()
        );
    }

    public StoryDto toStoryDto(WeddingStory st) {
        List<StoryPhotoDto> photos = st.getPhotos().stream()
                .map(ph -> new StoryPhotoDto(
                        String.valueOf(ph.getId()),
                        ph.getUrl(),
                        ph.getAlt(),
                        ph.getCaption(),
                        ph.getWidth(),
                        ph.getHeight(),
                        ph.getSortOrder()
                ))
                .toList();

        return new StoryDto(
                String.valueOf(st.getId()),
                st.getSlug(),
                st.getTitle(),
                st.getTitleHi(),
                st.getCoupleName(),
                st.getLocation(),
                st.getLocationHi(),
                st.getCategory(),
                st.getCoverImageUrl(),
                st.getCoverImageAlt(),
                st.getSummary(),
                st.getSummaryHi(),
                st.getStoryText(),
                st.getStoryTextHi(),
                st.getVideoUrl(),
                st.getBehindTheScenesText(),
                st.getBehindTheScenesTextHi(),
                st.getBehindTheScenesImageUrl(),
                st.isFeatured(),
                st.getPublishedAt().toString(),
                photos
        );
    }

    public VideoDto toVideoDto(VideoItem v) {
        return new VideoDto(
                String.valueOf(v.getId()),
                v.getTitle(),
                v.getTitleHi(),
                v.getCategory(),
                v.getVideoUrl(),
                v.getThumbnailUrl(),
                v.isFeatured(),
                v.getSortOrder()
        );
    }

    public TestimonialDto toTestimonialDto(Testimonial t) {
        return new TestimonialDto(
                String.valueOf(t.getId()),
                t.getClientName(),
                t.getLocation(),
                t.getQuote(),
                t.getQuoteHi(),
                t.getEventType(),
                t.isEnabled(),
                t.getSortOrder()
        );
    }
}
