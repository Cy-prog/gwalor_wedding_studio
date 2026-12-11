package com.gwaliorstudio.wedding.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "site_settings")
public class SiteSettings {
    @Id
    private Long id = 1L;

    @Column(name = "agency_name", nullable = false)
    private String agencyName;

    @Column(name = "agency_name_hi", nullable = false)
    private String agencyNameHi;

    @Column(nullable = false)
    private String tagline;

    @Column(name = "tagline_hi", nullable = false)
    private String taglineHi;

    @Column(nullable = false)
    private String city;

    @Column(name = "city_hi", nullable = false)
    private String cityHi;

    @Column(nullable = false)
    private String phone;

    @Column(name = "whatsapp_number", nullable = false)
    private String whatsappNumber;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String address;

    @Column(name = "address_hi", nullable = false, columnDefinition = "TEXT")
    private String addressHi;

    @Column(name = "google_maps_url", nullable = false, columnDefinition = "TEXT")
    private String googleMapsUrl;

    @Column(name = "google_maps_embed_url", nullable = false, columnDefinition = "TEXT")
    private String googleMapsEmbedUrl;

    @Column(name = "hero_media_type", nullable = false)
    private String heroMediaType = "image";

    @Column(name = "hero_image_url", nullable = false, columnDefinition = "TEXT")
    private String heroImageUrl;

    @Column(name = "hero_video_url", columnDefinition = "TEXT")
    private String heroVideoUrl;

    @Column(name = "hero_poster_url", columnDefinition = "TEXT")
    private String heroPosterUrl;

    @Column(name = "instagram_url", columnDefinition = "TEXT")
    private String instagramUrl;

    @Column(name = "youtube_url", columnDefinition = "TEXT")
    private String youtubeUrl;

    @Column(name = "facebook_url", columnDefinition = "TEXT")
    private String facebookUrl;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getAgencyName() { return agencyName; }
    public void setAgencyName(String agencyName) { this.agencyName = agencyName; }
    public String getAgencyNameHi() { return agencyNameHi; }
    public void setAgencyNameHi(String agencyNameHi) { this.agencyNameHi = agencyNameHi; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getTaglineHi() { return taglineHi; }
    public void setTaglineHi(String taglineHi) { this.taglineHi = taglineHi; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getCityHi() { return cityHi; }
    public void setCityHi(String cityHi) { this.cityHi = cityHi; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getWhatsappNumber() { return whatsappNumber; }
    public void setWhatsappNumber(String whatsappNumber) { this.whatsappNumber = whatsappNumber; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getAddressHi() { return addressHi; }
    public void setAddressHi(String addressHi) { this.addressHi = addressHi; }
    public String getGoogleMapsUrl() { return googleMapsUrl; }
    public void setGoogleMapsUrl(String googleMapsUrl) { this.googleMapsUrl = googleMapsUrl; }
    public String getGoogleMapsEmbedUrl() { return googleMapsEmbedUrl; }
    public void setGoogleMapsEmbedUrl(String googleMapsEmbedUrl) { this.googleMapsEmbedUrl = googleMapsEmbedUrl; }
    public String getHeroMediaType() { return heroMediaType; }
    public void setHeroMediaType(String heroMediaType) { this.heroMediaType = heroMediaType; }
    public String getHeroImageUrl() { return heroImageUrl; }
    public void setHeroImageUrl(String heroImageUrl) { this.heroImageUrl = heroImageUrl; }
    public String getHeroVideoUrl() { return heroVideoUrl; }
    public void setHeroVideoUrl(String heroVideoUrl) { this.heroVideoUrl = heroVideoUrl; }
    public String getHeroPosterUrl() { return heroPosterUrl; }
    public void setHeroPosterUrl(String heroPosterUrl) { this.heroPosterUrl = heroPosterUrl; }
    public String getInstagramUrl() { return instagramUrl; }
    public void setInstagramUrl(String instagramUrl) { this.instagramUrl = instagramUrl; }
    public String getYoutubeUrl() { return youtubeUrl; }
    public void setYoutubeUrl(String youtubeUrl) { this.youtubeUrl = youtubeUrl; }
    public String getFacebookUrl() { return facebookUrl; }
    public void setFacebookUrl(String facebookUrl) { this.facebookUrl = facebookUrl; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
