package com.gwaliorstudio.wedding.repository;

import com.gwaliorstudio.wedding.entity.VideoItem;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideoItemRepository extends JpaRepository<VideoItem, Long> {
    List<VideoItem> findAllByOrderBySortOrderAsc();
}
