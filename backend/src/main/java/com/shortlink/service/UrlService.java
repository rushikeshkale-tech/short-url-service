package com.shortlink.service;

import com.shortlink.dto.UrlRequest;
import com.shortlink.dto.UrlResponse;
import com.shortlink.entity.Analytics;
import com.shortlink.entity.Url;
import com.shortlink.entity.User;
import com.shortlink.repository.AnalyticsRepository;
import com.shortlink.repository.UrlRepository;
import com.shortlink.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class UrlService {
    private final UrlRepository urlRepository;
    private final UserRepository userRepository;
    private final AnalyticsRepository analyticsRepository;
    private final Base62Service base62Service;

    @org.springframework.beans.factory.annotation.Value("${app.base-url}")
    private String baseUrl;

    @Transactional
    @SuppressWarnings("null")
    public UrlResponse shortenURL(UrlRequest request, Long userId) {
        // 1. Validate Custom Alias
        if (request.getCustomAlias() != null && !request.getCustomAlias().isEmpty()) {
            if (!request.getCustomAlias().matches("^[a-zA-Z0-9]{4,12}$")) {
                throw new IllegalArgumentException("Custom alias must be alphanumeric and 4-12 characters long");
            }
            if (urlRepository.existsByShortCode(request.getCustomAlias())) {
                throw new IllegalArgumentException("Custom alias already in use");
            }
        }

        User user = null;
        if (userId != null) {
            user = userRepository.findById(userId).orElse(null);
        }

        // 2. Create URL entity with temp code
        Url url = Url.builder()
                .originalUrl(request.getOriginalUrl())
                .creationDate(LocalDateTime.now())
                .expirationDate(LocalDateTime.now().plusDays(30))
                .user(user)
                .clickCount(0)
                .shortCode(java.util.UUID.randomUUID().toString().substring(0, 10))
                .build();

        url = urlRepository.save(url);

        // 3. Generate Short Code
        String shortCode;
        if (request.getCustomAlias() != null && !request.getCustomAlias().isEmpty()) {
            shortCode = request.getCustomAlias();
        } else {
            // Use offset to ensure length (approx 10 billion start)
            long idWithOffset = url.getId() + 10000000000L;
            shortCode = base62Service.encode(idWithOffset);
        }

        // Loop not really needed unless collision with custom alias happens
        // (rare/handled by unique constraint)
        url.setShortCode(shortCode);
        urlRepository.save(url);

        return mapToResponse(url);
    }

    @Transactional
    @SuppressWarnings("null")
    public String getOriginalUrl(String shortCode, String ipAddress, String userAgent) {
        Url url = urlRepository.findByShortCode(shortCode)
                .orElseThrow(() -> new RuntimeException("URL not found"));

        if (url.getExpirationDate() != null && url.getExpirationDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("URL expired");
        }

        // Track Click
        url.setClickCount(url.getClickCount() + 1);
        urlRepository.save(url);

        Analytics analytics = Analytics.builder()
                .url(url)
                .clickDate(LocalDateTime.now())
                .ipAddress(ipAddress)
                .userAgent(userAgent)
                .build();
        analyticsRepository.save(analytics);

        return url.getOriginalUrl();
    }

    public Page<UrlResponse> getUserUrls(Long userId, Pageable pageable) {
        if (userId == null) {
            throw new IllegalArgumentException("User ID cannot be null");
        }
        User user = userRepository.findById(userId).orElseThrow();
        return urlRepository.findByUser(user, pageable).map(this::mapToResponse);
    }

    public UrlResponse getUrlStats(String shortCode, Long userId) {
        Url url = urlRepository.findByShortCode(shortCode).orElseThrow();
        if (url.getUser() == null || !url.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }
        return mapToResponse(url);
    }

    private UrlResponse mapToResponse(Url url) {
        return UrlResponse.builder()
                .originalUrl(url.getOriginalUrl())
                // Returning full URL using configured base URL
                .shortUrl(baseUrl + "/" + url.getShortCode())
                .shortCode(url.getShortCode())
                .expirationDate(url.getExpirationDate())
                .clickCount(url.getClickCount())
                .build();
    }

    @Scheduled(cron = "0 0 0 * * ?")
    public void deleteExpiredUrls() {
        // Implementation for cleanup if needed
    }

    public java.util.List<Analytics> getAnalyticsHistory(String shortCode, Long userId) {
        Url url = urlRepository.findByShortCode(shortCode).orElseThrow(() -> new RuntimeException("URL not found"));
        if (url.getUser() == null || !url.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }
        return analyticsRepository.findByUrl(url);
    }
}
