package com.shortlink.repository;

import com.shortlink.entity.Analytics;
import com.shortlink.entity.Url;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AnalyticsRepository extends JpaRepository<Analytics, Long> {
    List<Analytics> findByUrl(Url url);
}
