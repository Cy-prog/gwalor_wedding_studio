package com.gwaliorstudio.wedding.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "enquiries")
public class Enquiry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "enquiry_code", nullable = false, unique = true)
    private String enquiryCode;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String phone;

    private String email;

    @Column(name = "selected_package", nullable = false)
    private String selectedPackage;

    @Column(name = "wedding_date")
    private String weddingDate;

    @Column(name = "wedding_location")
    private String weddingLocation;

    @Column(name = "number_of_events")
    private Integer numberOfEvents;

    @Column(name = "services_required_json", nullable = false, columnDefinition = "TEXT")
    private String servicesRequiredJson = "[]";

    @Column(name = "additional_requirements", columnDefinition = "TEXT")
    private String additionalRequirements;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EnquiryStatus status = EnquiryStatus.NEW;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getEnquiryCode() { return enquiryCode; }
    public void setEnquiryCode(String enquiryCode) { this.enquiryCode = enquiryCode; }
    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getSelectedPackage() { return selectedPackage; }
    public void setSelectedPackage(String selectedPackage) { this.selectedPackage = selectedPackage; }
    public String getWeddingDate() { return weddingDate; }
    public void setWeddingDate(String weddingDate) { this.weddingDate = weddingDate; }
    public String getWeddingLocation() { return weddingLocation; }
    public void setWeddingLocation(String weddingLocation) { this.weddingLocation = weddingLocation; }
    public Integer getNumberOfEvents() { return numberOfEvents; }
    public void setNumberOfEvents(Integer numberOfEvents) { this.numberOfEvents = numberOfEvents; }
    public String getServicesRequiredJson() { return servicesRequiredJson; }
    public void setServicesRequiredJson(String servicesRequiredJson) { this.servicesRequiredJson = servicesRequiredJson; }
    public String getAdditionalRequirements() { return additionalRequirements; }
    public void setAdditionalRequirements(String additionalRequirements) { this.additionalRequirements = additionalRequirements; }
    public EnquiryStatus getStatus() { return status; }
    public void setStatus(EnquiryStatus status) { this.status = status; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
