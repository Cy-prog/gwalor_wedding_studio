package com.gwaliorstudio.wedding.repository;

import com.gwaliorstudio.wedding.entity.WeddingStory;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WeddingStoryRepository extends JpaRepository<WeddingStory, Long> {
    @EntityGraph(attributePaths = "photos")
    List<WeddingStory> findAllByOrderByPublishedAtDesc();

    @EntityGraph(attributePaths = "photos")
    List<WeddingStory> findByCategoryOrderByPublishedAtDesc(String category);

    @EntityGraph(attributePaths = "photos")
    List<WeddingStory> findByFeaturedTrueOrderByPublishedAtDesc();

    @EntityGraph(attributePaths = "photos")
    Optional<WeddingStory> findBySlug(String slug);
}
