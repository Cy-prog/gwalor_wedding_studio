package com.gwaliorstudio.wedding.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "wedding_packages")
public class WeddingPackage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String tier;

    @Column(nullable = false)
    private String name;

    @Column(name = "name_hi", nullable = false)
    private String nameHi;

    @Column(nullable = false)
    private String tagline;

    @Column(name = "tagline_hi", nullable = false)
    private String taglineHi;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "description_hi", nullable = false, columnDefinition = "TEXT")
    private String descriptionHi;

    @Column(name = "inclusions_json", nullable = false, columnDefinition = "TEXT")
    private String inclusionsJson;

    @Column(name = "inclusions_hi_json", nullable = false, columnDefinition = "TEXT")
    private String inclusionsHiJson;

    @Column(nullable = false)
    private boolean highlighted;

    @Column(name = "pricing_label", nullable = false)
    private String pricingLabel = "Price on Enquiry";

    @Column(name = "pricing_label_hi", nullable = false)
    private String pricingLabelHi = "पूछताछ पर मूल्य";

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTier() { return tier; }
    public void setTier(String tier) { this.tier = tier; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getNameHi() { return nameHi; }
    public void setNameHi(String nameHi) { this.nameHi = nameHi; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getTaglineHi() { return taglineHi; }
    public void setTaglineHi(String taglineHi) { this.taglineHi = taglineHi; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getDescriptionHi() { return descriptionHi; }
    public void setDescriptionHi(String descriptionHi) { this.descriptionHi = descriptionHi; }
    public String getInclusionsJson() { return inclusionsJson; }
    public void setInclusionsJson(String inclusionsJson) { this.inclusionsJson = inclusionsJson; }
    public String getInclusionsHiJson() { return inclusionsHiJson; }
    public void setInclusionsHiJson(String inclusionsHiJson) { this.inclusionsHiJson = inclusionsHiJson; }
    public boolean isHighlighted() { return highlighted; }
    public void setHighlighted(boolean highlighted) { this.highlighted = highlighted; }
    public String getPricingLabel() { return pricingLabel; }
    public void setPricingLabel(String pricingLabel) { this.pricingLabel = pricingLabel; }
    public String getPricingLabelHi() { return pricingLabelHi; }
    public void setPricingLabelHi(String pricingLabelHi) { this.pricingLabelHi = pricingLabelHi; }
    public int getSortOrder() { return sortOrder; }
    public void setSortOrder(int sortOrder) { this.sortOrder = sortOrder; }
}
