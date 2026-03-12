package com.shortlink.controller;

import com.shortlink.dto.UrlRequest;
import com.shortlink.dto.UrlResponse;
import com.shortlink.entity.User;
import com.shortlink.service.RateLimitService;
import com.shortlink.service.UrlService;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.ConsumptionProbe;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/url")
@RequiredArgsConstructor
public class UrlController {

    private final UrlService urlService;
    private final RateLimitService rateLimitService;

    @PostMapping
    public ResponseEntity<?> shortenURL(@RequestBody UrlRequest request, Authentication authentication,
            HttpServletRequest servletRequest) {
        Long userId = null;
        if (authentication != null && authentication.getPrincipal() instanceof User user) {
            userId = user.getId();
        } else {

            String ip = servletRequest.getRemoteAddr();
            Bucket bucket = rateLimitService.resolveBucket(ip);
            ConsumptionProbe probe = bucket.tryConsumeAndReturnRemaining(1);
            if (!probe.isConsumed()) {
                return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                        .body(java.util.Collections.singletonMap("message", "Rate limit exceeded. Try again later."));
            }
        }
        return ResponseEntity.ok(urlService.shortenURL(request, userId));
    }

    @GetMapping("/my-urls")
    public ResponseEntity<Page<UrlResponse>> getUserUrls(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        if (authentication == null || !(authentication.getPrincipal() instanceof User user)) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(urlService.getUserUrls(user.getId(), PageRequest.of(page, size)));
    }

    @GetMapping("/analytics/{shortCode}")
    public ResponseEntity<UrlResponse> getAnalytics(@PathVariable String shortCode, Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof User user)) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(urlService.getUrlStats(shortCode, user.getId()));
    }

    @GetMapping("/analytics/{shortCode}/history")
    public ResponseEntity<java.util.List<com.shortlink.entity.Analytics>> getAnalyticsHistory(
            @PathVariable String shortCode, Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof User user)) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(urlService.getAnalyticsHistory(shortCode, user.getId()));
    }
}
