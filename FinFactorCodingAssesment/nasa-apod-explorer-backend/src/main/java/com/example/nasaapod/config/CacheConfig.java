package com.example.nasaapod.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.lang.NonNull;

import java.util.concurrent.TimeUnit;

@Configuration
@EnableCaching
public class CacheConfig {

    public static final String APOD_CACHE = "apodCache";
    private static final int MAX_ENTRIES = 100;
    private static final int CACHE_DURATION_HOURS = 12;

    @Bean
    public CacheManager cacheManager() {
        CaffeineCacheManager cacheManager = new CaffeineCacheManager(APOD_CACHE);
        cacheManager.setCaffeine(cacheProperties());
        return cacheManager;
    }

    @Bean
    public Caffeine<Object, Object> cacheProperties() {
        return Caffeine.newBuilder()
                .initialCapacity(10)
                .maximumSize(MAX_ENTRIES)
                .expireAfterWrite(CACHE_DURATION_HOURS, TimeUnit.HOURS)
                .recordStats();
    }
}
