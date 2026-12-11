package com.gwaliorstudio.wedding.repository;

import com.gwaliorstudio.wedding.entity.WeddingPackage;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WeddingPackageRepository extends JpaRepository<WeddingPackage, Long> {
    List<WeddingPackage> findAllByOrderBySortOrderAsc();
}
