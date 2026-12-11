package com.gwaliorstudio.wedding.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "services")
public class ServiceItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false)
    private String name;

    @Column(name = "name_hi", nullable = false)
    private String nameHi;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "description_hi", nullable = false, columnDefinition = "TEXT")
    private String descriptionHi;

    @Column(name = "icon_name", nullable = false)
    private String iconName;

    @Column(nullable = false)
    private boolean enabled = true;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    @Column(name = "image_url", columnDefinition = "TEXT")
    private String imageUrl;

    @Column(name = "short_description", columnDefinition = "TEXT")
    private String shortDescription;

    @Column(name = "short_description_hi", columnDefinition = "TEXT")
    private String shortDescriptionHi;

    @Column(name = "sample_photos_json", nullable = false, columnDefinition = "TEXT")
    private String samplePhotosJson = "[]";

    @Column(name = "sample_video_url", columnDefinition = "TEXT")
    private String sampleVideoUrl;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getNameHi() { return nameHi; }
    public void setNameHi(String nameHi) { this.nameHi = nameHi; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getDescriptionHi() { return descriptionHi; }
    public void setDescriptionHi(String descriptionHi) { this.descriptionHi = descriptionHi; }
    public String getIconName() { return iconName; }
    public void setIconName(String iconName) { this.iconName = iconName; }
    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
    public int getSortOrder() { return sortOrder; }
    public void setSortOrder(int sortOrder) { this.sortOrder = sortOrder; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public String getShortDescriptionHi() { return shortDescriptionHi; }
    public void setShortDescriptionHi(String shortDescriptionHi) { this.shortDescriptionHi = shortDescriptionHi; }
    public String getSamplePhotosJson() { return samplePhotosJson; }
    public void setSamplePhotosJson(String samplePhotosJson) { this.samplePhotosJson = samplePhotosJson; }
    public String getSampleVideoUrl() { return sampleVideoUrl; }
    public void setSampleVideoUrl(String sampleVideoUrl) { this.sampleVideoUrl = sampleVideoUrl; }
}
