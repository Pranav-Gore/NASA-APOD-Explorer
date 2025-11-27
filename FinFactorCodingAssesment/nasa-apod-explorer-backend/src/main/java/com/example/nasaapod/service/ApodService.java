package com.example.nasaapod.service;

import com.example.nasaapod.client.NasaApodClient;
import com.example.nasaapod.config.CacheConfig;
import com.example.nasaapod.dto.ApodResponseDto;
import com.example.nasaapod.exception.NasaApiException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ApodService {

    private final NasaApodClient nasaApodClient;

    @Cacheable(cacheNames = CacheConfig.APOD_CACHE, key = "'today'")
    public ApodResponseDto getTodayApod() {
        log.debug("Fetching today's APOD from NASA API");
        return nasaApodClient.getTodayApod();
    }

    @Cacheable(cacheNames = CacheConfig.APOD_CACHE, key = "#date.toString()")
    public ApodResponseDto getApodByDate(LocalDate date) {
        log.debug("Fetching APOD for date: {} from NASA API", date);
        return nasaApodClient.getApodByDate(date);
    }

    public List<ApodResponseDto> getRecentApods(int days) {
        if (days <= 0 || days > 30) {
            throw new IllegalArgumentException("Days must be between 1 and 30");
        }

        List<ApodResponseDto> apods = new ArrayList<>();
        LocalDate today = LocalDate.now();
        
        for (int i = 0; i < days; i++) {
            LocalDate date = today.minusDays(i);
            try {
                ApodResponseDto apod = getApodByDate(date);
                apods.add(apod);
            } catch (Exception e) {
                log.warn("Failed to fetch APOD for date: {}", date, e);
            }
        }
        
        return apods;
    }

    @CacheEvict(cacheNames = CacheConfig.APOD_CACHE, allEntries = true)
    @Scheduled(fixedRateString = "${apod.cache.ttl:43200000}", initialDelay = 43200000) // 12 hours
    public void clearApodCache() {
        log.info("Clearing APOD cache");
    }
}