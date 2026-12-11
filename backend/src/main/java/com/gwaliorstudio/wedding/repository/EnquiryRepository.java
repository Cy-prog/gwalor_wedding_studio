package com.gwaliorstudio.wedding.repository;

import com.gwaliorstudio.wedding.entity.Enquiry;
import com.gwaliorstudio.wedding.entity.EnquiryStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {
    Optional<Enquiry> findTopByEnquiryCodeStartingWithOrderByEnquiryCodeDesc(String prefix);

    @EntityGraph(attributePaths = "customer")
    List<Enquiry> findAllByOrderByCreatedAtDesc();

    @EntityGraph(attributePaths = "customer")
    List<Enquiry> findByStatusOrderByCreatedAtDesc(EnquiryStatus status);

    @EntityGraph(attributePaths = "customer")
    List<Enquiry> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    long countByStatus(EnquiryStatus status);
}
