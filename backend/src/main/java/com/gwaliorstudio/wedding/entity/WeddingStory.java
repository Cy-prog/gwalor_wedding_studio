package com.gwaliorstudio.wedding.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "wedding_stories")
public class WeddingStory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false)
    private String title;

    @Column(name = "title_hi", nullable = false)
    private String titleHi;

    @Column(name = "couple_name", nullable = false)
    private String coupleName;

    @Column(nullable = false)
    private String location;

    @Column(name = "location_hi", nullable = false)
    private String locationHi;

    @Column(nullable = false)
    private String category;

    @Column(name = "cover_image_url", nullable = false, columnDefinition = "TEXT")
    private String coverImageUrl;

    @Column(name = "cover_image_alt", nullable = false)
    private String coverImageAlt;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String summary;

    @Column(name = "summary_hi", nullable = false, columnDefinition = "TEXT")
    private String summaryHi;

    @Column(name = "story_text", nullable = false, columnDefinition = "TEXT")
    private String storyText;

    @Column(name = "story_text_hi", nullable = false, columnDefinition = "TEXT")
    private String storyTextHi;

    @Column(name = "video_url", columnDefinition = "TEXT")
    private String videoUrl;

    @Column(name = "behind_the_scenes_text", columnDefinition = "TEXT")
    private String behindTheScenesText;

    @Column(name = "behind_the_scenes_text_hi", columnDefinition = "TEXT")
    private String behindTheScenesTextHi;

    @Column(name = "behind_the_scenes_image_url", columnDefinition = "TEXT")
    private String behindTheScenesImageUrl;

    @Column(nullable = false)
    private boolean featured;

    @Column(name = "published_at", nullable = false)
    private LocalDate publishedAt = LocalDate.now();

    @OneToMany(mappedBy = "story", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<StoryPhoto> photos = new ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getTitleHi() { return titleHi; }
    public void setTitleHi(String titleHi) { this.titleHi = titleHi; }
    public String getCoupleName() { return coupleName; }
    public void setCoupleName(String coupleName) { this.coupleName = coupleName; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getLocationHi() { return locationHi; }
    public void setLocationHi(String locationHi) { this.locationHi = locationHi; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getCoverImageUrl() { return coverImageUrl; }
    public void setCoverImageUrl(String coverImageUrl) { this.coverImageUrl = coverImageUrl; }
    public String getCoverImageAlt() { return coverImageAlt; }
    public void setCoverImageAlt(String coverImageAlt) { this.coverImageAlt = coverImageAlt; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getSummaryHi() { return summaryHi; }
    public void setSummaryHi(String summaryHi) { this.summaryHi = summaryHi; }
    public String getStoryText() { return storyText; }
    public void setStoryText(String storyText) { this.storyText = storyText; }
    public String getStoryTextHi() { return storyTextHi; }
    public void setStoryTextHi(String storyTextHi) { this.storyTextHi = storyTextHi; }
    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
    public String getBehindTheScenesText() { return behindTheScenesText; }
    public void setBehindTheScenesText(String behindTheScenesText) { this.behindTheScenesText = behindTheScenesText; }
    public String getBehindTheScenesTextHi() { return behindTheScenesTextHi; }
    public void setBehindTheScenesTextHi(String behindTheScenesTextHi) { this.behindTheScenesTextHi = behindTheScenesTextHi; }
    public String getBehindTheScenesImageUrl() { return behindTheScenesImageUrl; }
    public void setBehindTheScenesImageUrl(String behindTheScenesImageUrl) { this.behindTheScenesImageUrl = behindTheScenesImageUrl; }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public LocalDate getPublishedAt() { return publishedAt; }
    public void setPublishedAt(LocalDate publishedAt) { this.publishedAt = publishedAt; }
    public List<StoryPhoto> getPhotos() { return photos; }
    public void setPhotos(List<StoryPhoto> photos) { this.photos = photos; }
}
