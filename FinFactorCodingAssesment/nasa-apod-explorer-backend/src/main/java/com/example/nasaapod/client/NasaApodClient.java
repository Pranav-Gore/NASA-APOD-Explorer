package com.example.nasaapod.client;

import com.example.nasaapod.config.NasaApiConfig;
import com.example.nasaapod.dto.ApodResponseDto;
import com.example.nasaapod.exception.NasaApiException;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Objects;

@Component
@RequiredArgsConstructor
public class NasaApodClient {

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ISO_DATE;
    private final RestTemplate restTemplate;
    private final NasaApiConfig nasaApiConfig;

    public ApodResponseDto getTodayApod() {
        return getApod(LocalDate.now().format(DATE_FORMATTER));
    }

    public ApodResponseDto getApodByDate(LocalDate date) {
        return getApod(date.format(DATE_FORMATTER));
    }

    private ApodResponseDto getApod(String date) {
        try {
            String url = UriComponentsBuilder.fromHttpUrl(nasaApiConfig.getBaseUrl())
                    .queryParam("api_key", nasaApiConfig.getApiKey())
                    .queryParam("date", date)
                    .queryParam("thumbs", "true")
                    .toUriString();

            ResponseEntity<ApodResponseDto> response = restTemplate.getForEntity(
                    url, ApodResponseDto.class);

            if (!response.getStatusCode().is2xxSuccessful() || response.getBody() == null) {
                throw new NasaApiException("Failed to fetch APOD data: " + response.getStatusCode());
            }

            return response.getBody();
        } catch (HttpClientErrorException e) {
            throw new NasaApiException("NASA API request failed: " + e.getStatusText(), e);
        } catch (Exception e) {
            throw new NasaApiException("Error while calling NASA API", e);
        }
    }
}
