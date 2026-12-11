package com.gwaliorstudio.wedding.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "about_content")
public class AboutContent {
    @Id
    private Long id = 1L;

    @Column(nullable = false)
    private String headline;

    @Column(name = "headline_hi", nullable = false)
    private String headlineHi;

    @Column(name = "story_paragraphs_json", nullable = false, columnDefinition = "TEXT")
    private String storyParagraphsJson;

    @Column(name = "story_paragraphs_hi_json", nullable = false, columnDefinition = "TEXT")
    private String storyParagraphsHiJson;

    @Column(name = "approach_title", nullable = false)
    private String approachTitle;

    @Column(name = "approach_title_hi", nullable = false)
    private String approachTitleHi;

    @Column(name = "approach_points_json", nullable = false, columnDefinition = "TEXT")
    private String approachPointsJson;

    @Column(name = "approach_points_hi_json", nullable = false, columnDefinition = "TEXT")
    private String approachPointsHiJson;

    @Column(name = "experience_summary", nullable = false, columnDefinition = "TEXT")
    private String experienceSummary;

    @Column(name = "experience_summary_hi", nullable = false, columnDefinition = "TEXT")
    private String experienceSummaryHi;

    @Column(name = "team_members_json", nullable = false, columnDefinition = "TEXT")
    private String teamMembersJson;

    @Column(name = "hero_image_url", columnDefinition = "TEXT")
    private String heroImageUrl;

    @Column(columnDefinition = "TEXT")
    private String tagline;

    @Column(name = "tagline_hi", columnDefinition = "TEXT")
    private String taglineHi;

    @Column(name = "why_title")
    private String whyTitle;

    @Column(name = "why_title_hi")
    private String whyTitleHi;

    @Column(name = "why_body", columnDefinition = "TEXT")
    private String whyBody;

    @Column(name = "why_body_hi", columnDefinition = "TEXT")
    private String whyBodyHi;

    @Column(name = "story_slices_json", nullable = false, columnDefinition = "TEXT")
    private String storySlicesJson = "[]";

    @Column(name = "closing_line", columnDefinition = "TEXT")
    private String closingLine;

    @Column(name = "closing_line_hi", columnDefinition = "TEXT")
    private String closingLineHi;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getHeadline() { return headline; }
    public void setHeadline(String headline) { this.headline = headline; }
    public String getHeadlineHi() { return headlineHi; }
    public void setHeadlineHi(String headlineHi) { this.headlineHi = headlineHi; }
    public String getStoryParagraphsJson() { return storyParagraphsJson; }
    public void setStoryParagraphsJson(String storyParagraphsJson) { this.storyParagraphsJson = storyParagraphsJson; }
    public String getStoryParagraphsHiJson() { return storyParagraphsHiJson; }
    public void setStoryParagraphsHiJson(String storyParagraphsHiJson) { this.storyParagraphsHiJson = storyParagraphsHiJson; }
    public String getApproachTitle() { return approachTitle; }
    public void setApproachTitle(String approachTitle) { this.approachTitle = approachTitle; }
    public String getApproachTitleHi() { return approachTitleHi; }
    public void setApproachTitleHi(String approachTitleHi) { this.approachTitleHi = approachTitleHi; }
    public String getApproachPointsJson() { return approachPointsJson; }
    public void setApproachPointsJson(String approachPointsJson) { this.approachPointsJson = approachPointsJson; }
    public String getApproachPointsHiJson() { return approachPointsHiJson; }
    public void setApproachPointsHiJson(String approachPointsHiJson) { this.approachPointsHiJson = approachPointsHiJson; }
    public String getExperienceSummary() { return experienceSummary; }
    public void setExperienceSummary(String experienceSummary) { this.experienceSummary = experienceSummary; }
    public String getExperienceSummaryHi() { return experienceSummaryHi; }
    public void setExperienceSummaryHi(String experienceSummaryHi) { this.experienceSummaryHi = experienceSummaryHi; }
    public String getTeamMembersJson() { return teamMembersJson; }
    public void setTeamMembersJson(String teamMembersJson) { this.teamMembersJson = teamMembersJson; }
    public String getHeroImageUrl() { return heroImageUrl; }
    public void setHeroImageUrl(String heroImageUrl) { this.heroImageUrl = heroImageUrl; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getTaglineHi() { return taglineHi; }
    public void setTaglineHi(String taglineHi) { this.taglineHi = taglineHi; }
    public String getWhyTitle() { return whyTitle; }
    public void setWhyTitle(String whyTitle) { this.whyTitle = whyTitle; }
    public String getWhyTitleHi() { return whyTitleHi; }
    public void setWhyTitleHi(String whyTitleHi) { this.whyTitleHi = whyTitleHi; }
    public String getWhyBody() { return whyBody; }
    public void setWhyBody(String whyBody) { this.whyBody = whyBody; }
    public String getWhyBodyHi() { return whyBodyHi; }
    public void setWhyBodyHi(String whyBodyHi) { this.whyBodyHi = whyBodyHi; }
    public String getStorySlicesJson() { return storySlicesJson; }
    public void setStorySlicesJson(String storySlicesJson) { this.storySlicesJson = storySlicesJson; }
    public String getClosingLine() { return closingLine; }
    public void setClosingLine(String closingLine) { this.closingLine = closingLine; }
    public String getClosingLineHi() { return closingLineHi; }
    public void setClosingLineHi(String closingLineHi) { this.closingLineHi = closingLineHi; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
