package com.gwaliorstudio.wedding.repository;

import com.gwaliorstudio.wedding.entity.ServiceItem;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceItemRepository extends JpaRepository<ServiceItem, Long> {
    List<ServiceItem> findAllByOrderBySortOrderAsc();
    List<ServiceItem> findByEnabledTrueOrderBySortOrderAsc();
}
