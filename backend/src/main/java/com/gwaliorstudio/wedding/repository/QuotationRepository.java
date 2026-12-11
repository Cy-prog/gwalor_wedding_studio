package com.gwaliorstudio.wedding.repository;

import com.gwaliorstudio.wedding.entity.Quotation;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuotationRepository extends JpaRepository<Quotation, Long> {
    Optional<Quotation> findTopByQuotationCodeStartingWithOrderByQuotationCodeDesc(String prefix);
    List<Quotation> findByEnquiryIdOrderByCreatedAtDesc(Long enquiryId);
    List<Quotation> findAllByOrderByCreatedAtDesc();
}
