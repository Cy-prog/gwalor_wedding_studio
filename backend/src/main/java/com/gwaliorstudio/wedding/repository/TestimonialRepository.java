package com.gwaliorstudio.wedding.repository;

import com.gwaliorstudio.wedding.entity.Testimonial;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TestimonialRepository extends JpaRepository<Testimonial, Long> {
    List<Testimonial> findAllByOrderBySortOrderAsc();
    List<Testimonial> findByEnabledTrueOrderBySortOrderAsc();
}
