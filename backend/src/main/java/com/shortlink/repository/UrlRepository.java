package com.shortlink.repository;

import com.shortlink.entity.Url;
import com.shortlink.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface UrlRepository extends JpaRepository<Url, Long> {
    Optional<Url> findByShortCode(String shortCode);

    Page<Url> findByUser(User user, Pageable pageable);

    boolean existsByShortCode(String shortCode);

    List<Url> findByExpirationDateBefore(LocalDateTime dateTime);
}
