package com.example.nasaapod.service;

import com.example.nasaapod.model.ApodResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
public class NasaApodService {

    private final RestTemplate restTemplate;
    private final String apiKey;
    private final String baseUrl = "https://api.nasa.gov/planetary/apod";

    public NasaApodService(RestTemplate restTemplate, 
                          @Value("${nasa.api.key:DEMO_KEY}") String apiKey) {
        this.restTemplate = restTemplate;
        this.apiKey = apiKey;
    }

    @Cacheable(value = "apodCache", key = "#date")
    public ApodResponse getApodByDate(String date) {
        String url = UriComponentsBuilder.fromHttpUrl(baseUrl)
                .queryParam("api_key", apiKey)
                .queryParam("date", date)
                .toUriString();

        return restTemplate.getForObject(url, ApodResponse.class);
    }

    @Cacheable(value = "apodCache", key = "'today'")
    public ApodResponse getTodayApod() {
        String today = LocalDate.now().format(DateTimeFormatter.ISO_DATE);
        return getApodByDate(today);
    }

    @Cacheable(value = "apodCache", key = "'random'")
    public ApodResponse getRandomApod() {
        String url = UriComponentsBuilder.fromHttpUrl(baseUrl)
                .queryParam("api_key", apiKey)
                .queryParam("count", 1)
                .toUriString();

        ApodResponse[] responses = restTemplate.getForObject(url, ApodResponse[].class);
        return responses != null && responses.length > 0 ? responses[0] : null;
    }

    @Scheduled(fixedRate = 3600000) // Clear cache every hour
    @CacheEvict(value = "apodCache", allEntries = true)
    public void clearApodCache() {
        // This method will be called by the scheduler to clear the cache
    }
}
