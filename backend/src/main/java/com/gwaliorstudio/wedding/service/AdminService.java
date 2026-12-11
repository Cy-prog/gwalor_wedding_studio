package com.gwaliorstudio.wedding.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.gwaliorstudio.wedding.dto.AdminDtos.*;
import com.gwaliorstudio.wedding.dto.PublicDtos.*;
import com.gwaliorstudio.wedding.entity.*;
import com.gwaliorstudio.wedding.repository.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Year;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AdminService {
    private static final TypeReference<List<String>> STRING_LIST_TYPE = new TypeReference<>() {};
    private static final TypeReference<List<QuotationItemDto>> QUOTATION_ITEM_LIST_TYPE = new TypeReference<>() {};

    private final EnquiryRepository enquiryRepo;
    private final CustomerRepository customerRepo;
    private final QuotationRepository quotationRepo;
    private final WeddingStoryRepository storyRepo;
    private final VideoItemRepository videoRepo;
    private final WeddingPackageRepository packageRepo;
    private final ServiceItemRepository serviceRepo;
    private final TestimonialRepository testimonialRepo;
    private final AboutContentRepository aboutRepo;
    private final SiteSettingsRepository siteSettingsRepo;
    private final PublicCatalogService catalogService;
    private final QuotationPdfService pdfService;
    private final EmailNotificationService emailService;
    private final JsonCodec jsonCodec;

    public AdminService(
            EnquiryRepository enquiryRepo,
            CustomerRepository customerRepo,
            QuotationRepository quotationRepo,
            WeddingStoryRepository storyRepo,
            VideoItemRepository videoRepo,
            WeddingPackageRepository packageRepo,
            ServiceItemRepository serviceRepo,
            TestimonialRepository testimonialRepo,
            AboutContentRepository aboutRepo,
            SiteSettingsRepository siteSettingsRepo,
            PublicCatalogService catalogService,
            QuotationPdfService pdfService,
            EmailNotificationService emailService,
            JsonCodec jsonCodec
    ) {
        this.enquiryRepo = enquiryRepo;
        this.customerRepo = customerRepo;
        this.quotationRepo = quotationRepo;
        this.storyRepo = storyRepo;
        this.videoRepo = videoRepo;
        this.packageRepo = packageRepo;
        this.serviceRepo = serviceRepo;
        this.testimonialRepo = testimonialRepo;
        this.aboutRepo = aboutRepo;
        this.siteSettingsRepo = siteSettingsRepo;
        this.catalogService = catalogService;
        this.pdfService = pdfService;
        this.emailService = emailService;
        this.jsonCodec = jsonCodec;
    }

    @Transactional(readOnly = true)
    public DashboardSummaryDto getDashboardSummary() {
        Map<String, Long> statusCounts = new LinkedHashMap<>();
        for (EnquiryStatus st : EnquiryStatus.values()) {
            statusCounts.put(st.name(), enquiryRepo.countByStatus(st));
        }
        List<EnquirySummaryDto> recent = enquiryRepo.findAllByOrderByCreatedAtDesc().stream()
                .limit(6)
                .map(this::toEnquirySummaryDto)
                .toList();

        return new DashboardSummaryDto(
                statusCounts,
                enquiryRepo.count(),
                customerRepo.count(),
                storyRepo.count(),
                recent
        );
    }

    @Transactional(readOnly = true)
    public List<EnquirySummaryDto> listEnquiries(EnquiryStatus status, String query) {
        List<Enquiry> list = status != null
                ? enquiryRepo.findByStatusOrderByCreatedAtDesc(status)
                : enquiryRepo.findAllByOrderByCreatedAtDesc();

        if (query != null && !query.isBlank()) {
            String q = query.trim().toLowerCase();
            list = list.stream()
                    .filter(e -> contains(e.getEnquiryCode(), q)
                            || contains(e.getFullName(), q)
                            || contains(e.getPhone(), q)
                            || contains(e.getWeddingLocation(), q)
                            || contains(e.getSelectedPackage(), q))
                    .toList();
        }
        return list.stream().map(this::toEnquirySummaryDto).toList();
    }

    @Transactional(readOnly = true)
    public EnquiryDetailDto getEnquiryDetail(Long id) {
        Enquiry e = enquiryRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enquiry not found"));
        List<QuotationDto> quotations = quotationRepo.findByEnquiryIdOrderByCreatedAtDesc(id).stream()
                .map(this::toQuotationDto)
                .toList();
        return new EnquiryDetailDto(toEnquirySummaryDto(e), quotations);
    }

    @Transactional
    public EnquirySummaryDto updateEnquiryStatus(Long id, EnquiryStatus status) {
        Enquiry e = enquiryRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enquiry not found"));
        e.setStatus(status);
        e.setUpdatedAt(Instant.now());
        return toEnquirySummaryDto(enquiryRepo.save(e));
    }

    @Transactional
    public QuotationDto createQuotation(Long enquiryId, QuotationCreateRequest req) {
        Enquiry e = enquiryRepo.findById(enquiryId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enquiry not found"));

        BigDecimal total = req.items().stream()
                .map(item -> item.amount().multiply(BigDecimal.valueOf(Math.max(1, item.quantity()))))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Quotation q = new Quotation();
        q.setQuotationCode(generateNextQuotationCode());
        q.setEnquiry(e);
        q.setTitle(req.title().trim());
        q.setItemsJson(jsonCodec.toJson(req.items()));
        q.setTotalAmount(total);
        q.setNotes(req.notes() != null ? req.notes().trim() : null);
        if (req.validUntil() != null && !req.validUntil().isBlank()) {
            q.setValidUntil(LocalDate.parse(req.validUntil().trim()));
        }
        q.setSentViaEmail(false);

        return toQuotationDto(quotationRepo.save(q));
    }

    @Transactional(readOnly = true)
    public byte[] generateQuotationPdf(Long quotationId) {
        Quotation q = quotationRepo.findById(quotationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quotation not found"));
        SiteSettings settings = siteSettingsRepo.findById(1L)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Site settings missing"));
        List<QuotationItemDto> items = jsonCodec.fromJsonList(q.getItemsJson(), QUOTATION_ITEM_LIST_TYPE);
        return pdfService.generatePdf(settings, q.getEnquiry(), q, items);
    }

    @Transactional
    public QuotationDto sendQuotationEmail(Long quotationId) {
        Quotation q = quotationRepo.findById(quotationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quotation not found"));
        Enquiry e = q.getEnquiry();
        if (e.getEmail() == null || e.getEmail().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Customer email is missing on this enquiry");
        }
        SiteSettings settings = siteSettingsRepo.findById(1L)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Site settings missing"));
        List<QuotationItemDto> items = jsonCodec.fromJsonList(q.getItemsJson(), QUOTATION_ITEM_LIST_TYPE);
        byte[] pdfBytes = pdfService.generatePdf(settings, e, q, items);

        boolean sent = emailService.sendQuotationEmail(e, q, pdfBytes);
        if (!sent) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to send quotation email");
        }
        q.setSentViaEmail(true);
        e.setStatus(EnquiryStatus.QUOTATION_SENT);
        e.setUpdatedAt(Instant.now());
        enquiryRepo.save(e);
        return toQuotationDto(quotationRepo.save(q));
    }

    @Transactional(readOnly = true)
    public List<CustomerSummaryDto> listCustomers(String query) {
        List<Customer> customers = customerRepo.findAllByOrderByUpdatedAtDesc();
        if (query != null && !query.isBlank()) {
            String q = query.trim().toLowerCase();
            customers = customers.stream()
                    .filter(c -> contains(c.getFullName(), q)
                            || contains(c.getPhone(), q)
                            || contains(c.getEmail(), q)
                            || contains(c.getCity(), q))
                    .toList();
        }
        return customers.stream().map(this::toCustomerSummaryDto).toList();
    }

    @Transactional(readOnly = true)
    public CustomerDetailDto getCustomerDetail(Long id) {
        Customer c = customerRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found"));
        List<EnquirySummaryDto> enquiries = enquiryRepo.findByCustomerIdOrderByCreatedAtDesc(id).stream()
                .map(this::toEnquirySummaryDto)
                .toList();
        return new CustomerDetailDto(toCustomerSummaryDto(c), enquiries);
    }

    @Transactional(readOnly = true)
    public List<StoryDto> listAllStories() {
        return storyRepo.findAllByOrderByPublishedAtDesc().stream()
                .map(catalogService::toStoryDto)
                .toList();
    }

    @Transactional
    public StoryDto createStory(StoryUpsertRequest req) {
        WeddingStory story = new WeddingStory();
        applyStoryFields(story, req);
        return catalogService.toStoryDto(storyRepo.save(story));
    }

    @Transactional
    public StoryDto updateStory(Long id, StoryUpsertRequest req) {
        WeddingStory story = storyRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found"));
        applyStoryFields(story, req);
        return catalogService.toStoryDto(storyRepo.save(story));
    }

    @Transactional
    public void deleteStory(Long id) {
        if (!storyRepo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found");
        }
        storyRepo.deleteById(id);
    }

    private void applyStoryFields(WeddingStory story, StoryUpsertRequest req) {
        story.setSlug(req.slug().trim());
        story.setTitle(req.title().trim());
        story.setTitleHi(req.titleHi().trim());
        story.setCoupleName(req.coupleName().trim());
        story.setLocation(req.location().trim());
        story.setLocationHi(req.locationHi().trim());
        story.setCategory(req.category().trim());
        story.setCoverImageUrl(req.coverImageUrl().trim());
        story.setCoverImageAlt(req.coverImageAlt().trim());
        story.setSummary(req.summary().trim());
        story.setSummaryHi(req.summaryHi().trim());
        story.setStoryText(req.storyText().trim());
        story.setStoryTextHi(req.storyTextHi().trim());
        story.setVideoUrl(blankToNull(req.videoUrl()));
        story.setBehindTheScenesText(blankToNull(req.behindTheScenesText()));
        story.setBehindTheScenesTextHi(blankToNull(req.behindTheScenesTextHi()));
        story.setBehindTheScenesImageUrl(blankToNull(req.behindTheScenesImageUrl()));
        story.setFeatured(req.featured());
        if (req.publishedAt() != null && !req.publishedAt().isBlank()) {
            story.setPublishedAt(LocalDate.parse(req.publishedAt().trim()));
        }

        story.getPhotos().clear();
        if (req.photos() != null) {
            for (int i = 0; i < req.photos().size(); i++) {
                StoryPhotoUpsertDto p = req.photos().get(i);
                StoryPhoto photo = new StoryPhoto();
                photo.setStory(story);
                photo.setUrl(p.url().trim());
                photo.setAlt(p.alt().trim());
                photo.setCaption(blankToNull(p.caption()));
                photo.setWidth(p.width());
                photo.setHeight(p.height());
                photo.setSortOrder(p.sortOrder() > 0 ? p.sortOrder() : i + 1);
                story.getPhotos().add(photo);
            }
        }
    }

    @Transactional(readOnly = true)
    public List<VideoDto> listVideos() {
        return catalogService.getVideos();
    }

    @Transactional
    public VideoDto createVideo(VideoUpsertRequest req) {
        VideoItem v = new VideoItem();
        applyVideoFields(v, req);
        return catalogService.toVideoDto(videoRepo.save(v));
    }

    @Transactional
    public VideoDto updateVideo(Long id, VideoUpsertRequest req) {
        VideoItem v = videoRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Video not found"));
        applyVideoFields(v, req);
        return catalogService.toVideoDto(videoRepo.save(v));
    }

    @Transactional
    public void deleteVideo(Long id) {
        videoRepo.deleteById(id);
    }

    private void applyVideoFields(VideoItem v, VideoUpsertRequest req) {
        v.setTitle(req.title().trim());
        v.setTitleHi(req.titleHi().trim());
        v.setCategory(req.category().trim());
        v.setVideoUrl(req.videoUrl().trim());
        v.setThumbnailUrl(blankToNull(req.thumbnailUrl()));
        v.setFeatured(req.featured());
        v.setSortOrder(req.sortOrder());
    }

    @Transactional(readOnly = true)
    public List<PackageDto> listPackages() {
        return catalogService.getPackages();
    }

    @Transactional
    public PackageDto updatePackage(Long id, PackageUpdateRequest req) {
        WeddingPackage p = packageRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Package not found"));
        p.setName(req.name().trim());
        p.setNameHi(req.nameHi().trim());
        p.setTagline(req.tagline().trim());
        p.setTaglineHi(req.taglineHi().trim());
        p.setDescription(req.description().trim());
        p.setDescriptionHi(req.descriptionHi().trim());
        p.setInclusionsJson(jsonCodec.toJson(req.inclusions()));
        p.setInclusionsHiJson(jsonCodec.toJson(req.inclusionsHi()));
        p.setHighlighted(req.highlighted());
        p.setPricingLabel(req.pricingLabel().trim());
        p.setPricingLabelHi(req.pricingLabelHi().trim());
        p.setSortOrder(req.sortOrder());
        return catalogService.toPackageDto(packageRepo.save(p));
    }

    @Transactional(readOnly = true)
    public List<ServiceDto> listAllServices() {
        return serviceRepo.findAllByOrderBySortOrderAsc().stream()
                .map(catalogService::toServiceDto)
                .toList();
    }

    @Transactional
    public ServiceDto updateService(Long id, ServiceUpdateRequest req) {
        ServiceItem s = serviceRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Service not found"));
        s.setName(req.name().trim());
        s.setNameHi(req.nameHi().trim());
        s.setDescription(req.description().trim());
        s.setDescriptionHi(req.descriptionHi().trim());
        if (req.shortDescription() != null) s.setShortDescription(req.shortDescription().trim());
        if (req.shortDescriptionHi() != null) s.setShortDescriptionHi(req.shortDescriptionHi().trim());
        if (req.imageUrl() != null) s.setImageUrl(blankToNull(req.imageUrl()));
        if (req.samplePhotos() != null) s.setSamplePhotosJson(jsonCodec.toJson(req.samplePhotos()));
        s.setSampleVideoUrl(blankToNull(req.sampleVideoUrl()));
        s.setIconName(req.iconName().trim());
        s.setEnabled(req.enabled());
        s.setSortOrder(req.sortOrder());
        return catalogService.toServiceDto(serviceRepo.save(s));
    }

    @Transactional(readOnly = true)
    public List<TestimonialDto> listAllTestimonials() {
        return testimonialRepo.findAllByOrderBySortOrderAsc().stream()
                .map(catalogService::toTestimonialDto)
                .toList();
    }

    @Transactional
    public TestimonialDto createTestimonial(TestimonialUpsertRequest req) {
        Testimonial t = new Testimonial();
        applyTestimonialFields(t, req);
        return catalogService.toTestimonialDto(testimonialRepo.save(t));
    }

    @Transactional
    public TestimonialDto updateTestimonial(Long id, TestimonialUpsertRequest req) {
        Testimonial t = testimonialRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Testimonial not found"));
        applyTestimonialFields(t, req);
        return catalogService.toTestimonialDto(testimonialRepo.save(t));
    }

    @Transactional
    public void deleteTestimonial(Long id) {
        testimonialRepo.deleteById(id);
    }

    private void applyTestimonialFields(Testimonial t, TestimonialUpsertRequest req) {
        t.setClientName(req.clientName().trim());
        t.setLocation(req.location().trim());
        t.setQuote(req.quote().trim());
        t.setQuoteHi(req.quoteHi().trim());
        t.setEventType(req.eventType().trim());
        t.setEnabled(req.enabled());
        t.setSortOrder(req.sortOrder());
    }

    @Transactional
    public SiteConfigDto updateSiteSettings(SiteSettingsUpdateRequest req) {
        SiteSettings s = siteSettingsRepo.findById(1L).orElseGet(SiteSettings::new);
        s.setId(1L);
        s.setAgencyName(req.agencyName().trim());
        s.setAgencyNameHi(req.agencyNameHi().trim());
        s.setTagline(req.tagline().trim());
        s.setTaglineHi(req.taglineHi().trim());
        s.setCity(req.city().trim());
        s.setCityHi(req.cityHi().trim());
        s.setPhone(req.phone().trim());
        s.setWhatsappNumber(req.whatsappNumber().trim());
        s.setEmail(req.email().trim());
        s.setAddress(req.address().trim());
        s.setAddressHi(req.addressHi().trim());
        s.setGoogleMapsUrl(req.googleMapsUrl().trim());
        s.setGoogleMapsEmbedUrl(req.googleMapsEmbedUrl().trim());
        s.setHeroMediaType(req.heroMediaType().trim());
        s.setHeroImageUrl(req.heroImageUrl().trim());
        s.setHeroVideoUrl(blankToNull(req.heroVideoUrl()));
        s.setHeroPosterUrl(blankToNull(req.heroPosterUrl()));
        s.setInstagramUrl(blankToNull(req.instagram()));
        s.setYoutubeUrl(blankToNull(req.youtube()));
        s.setFacebookUrl(blankToNull(req.facebook()));
        s.setUpdatedAt(Instant.now());
        return catalogService.toSiteConfigDto(siteSettingsRepo.save(s));
    }

    @Transactional
    public AboutContentDto updateAboutContent(AboutContentUpdateRequest req) {
        AboutContent a = aboutRepo.findById(1L).orElseGet(AboutContent::new);
        a.setId(1L);
        a.setHeadline(req.headline().trim());
        a.setHeadlineHi(req.headlineHi().trim());
        a.setHeroImageUrl(blankToNull(req.heroImageUrl()));
        a.setTagline(blankToNull(req.tagline()));
        a.setTaglineHi(blankToNull(req.taglineHi()));
        a.setWhyTitle(blankToNull(req.whyTitle()));
        a.setWhyTitleHi(blankToNull(req.whyTitleHi()));
        a.setWhyBody(blankToNull(req.whyBody()));
        a.setWhyBodyHi(blankToNull(req.whyBodyHi()));
        if (req.storySlices() != null) {
            a.setStorySlicesJson(jsonCodec.toJson(req.storySlices()));
        }
        a.setClosingLine(blankToNull(req.closingLine()));
        a.setClosingLineHi(blankToNull(req.closingLineHi()));
        a.setStoryParagraphsJson(jsonCodec.toJson(req.storyParagraphs()));
        a.setStoryParagraphsHiJson(jsonCodec.toJson(req.storyParagraphsHi()));
        a.setApproachTitle(req.approachTitle().trim());
        a.setApproachTitleHi(req.approachTitleHi().trim());
        a.setApproachPointsJson(jsonCodec.toJson(req.approachPoints()));
        a.setApproachPointsHiJson(jsonCodec.toJson(req.approachPointsHi()));
        a.setExperienceSummary(req.experienceSummary().trim());
        a.setExperienceSummaryHi(req.experienceSummaryHi().trim());
        a.setTeamMembersJson(jsonCodec.toJson(req.teamMembers()));
        a.setUpdatedAt(Instant.now());
        return catalogService.toAboutDto(aboutRepo.save(a));
    }

    private EnquirySummaryDto toEnquirySummaryDto(Enquiry e) {
        return new EnquirySummaryDto(
                e.getId(),
                e.getEnquiryCode(),
                e.getCustomer().getId(),
                e.getFullName(),
                e.getPhone(),
                e.getEmail(),
                e.getSelectedPackage(),
                e.getWeddingDate(),
                e.getWeddingLocation(),
                e.getNumberOfEvents(),
                jsonCodec.fromJsonList(e.getServicesRequiredJson(), STRING_LIST_TYPE),
                e.getAdditionalRequirements(),
                e.getStatus(),
                e.getCreatedAt().toString(),
                e.getUpdatedAt().toString()
        );
    }

    private QuotationDto toQuotationDto(Quotation q) {
        return new QuotationDto(
                q.getId(),
                q.getQuotationCode(),
                q.getEnquiry().getId(),
                q.getEnquiry().getEnquiryCode(),
                q.getTitle(),
                jsonCodec.fromJsonList(q.getItemsJson(), QUOTATION_ITEM_LIST_TYPE),
                q.getTotalAmount(),
                q.getNotes(),
                q.getValidUntil() != null ? q.getValidUntil().toString() : null,
                q.isSentViaEmail(),
                q.getCreatedAt().toString()
        );
    }

    private CustomerSummaryDto toCustomerSummaryDto(Customer c) {
        int count = enquiryRepo.findByCustomerIdOrderByCreatedAtDesc(c.getId()).size();
        return new CustomerSummaryDto(
                c.getId(),
                c.getFullName(),
                c.getPhone(),
                c.getEmail(),
                c.getCity(),
                c.getNotes(),
                count,
                c.getCreatedAt().toString(),
                c.getUpdatedAt().toString()
        );
    }

    private synchronized String generateNextQuotationCode() {
        String prefix = "QUO-" + Year.now().getValue() + "-";
        Optional<Quotation> latest = quotationRepo.findTopByQuotationCodeStartingWithOrderByQuotationCodeDesc(prefix);
        int nextSeq = 1;
        if (latest.isPresent()) {
            String suffix = latest.get().getQuotationCode().substring(prefix.length());
            try {
                nextSeq = Integer.parseInt(suffix) + 1;
            } catch (NumberFormatException ignored) {
                nextSeq = 1;
            }
        }
        return prefix + String.format("%04d", nextSeq);
    }

    private static boolean contains(String field, String q) {
        return field != null && field.toLowerCase().contains(q);
    }

    private static String blankToNull(String val) {
        return (val == null || val.isBlank()) ? null : val.trim();
    }
}
