package com.example.nasaapod.controller;

import com.example.nasaapod.dto.ApodResponseDto;
import com.example.nasaapod.service.ApodService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.PastOrPresent;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/apod")
@RequiredArgsConstructor
@Validated
public class ApodController {

    private final ApodService apodService;

    @GetMapping("/today")
    public ResponseEntity<ApodResponseDto> getTodayApod() {
        return ResponseEntity.ok(apodService.getTodayApod());
    }

    @GetMapping("/date")
    public ResponseEntity<ApodResponseDto> getApodByDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) 
            @PastOrPresent(message = "Date must be today or in the past") 
            LocalDate date) {
        return ResponseEntity.ok(apodService.getApodByDate(date));
    }

    @GetMapping("/recent")
    public ResponseEntity<List<ApodResponseDto>> getRecentApods(
            @RequestParam(defaultValue = "10") 
            @Min(value = 1, message = "Days must be at least 1") 
            @Max(value = 30, message = "Days cannot exceed 30") 
            int days) {
        return ResponseEntity.ok(apodService.getRecentApods(days));
    }
}