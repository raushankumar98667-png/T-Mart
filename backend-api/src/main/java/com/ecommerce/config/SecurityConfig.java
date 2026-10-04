package com.ecommerce.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final ApiKeySecurityFilter apiKeySecurityFilter;
    private final CorsConfig corsConfig;

    public SecurityConfig(ApiKeySecurityFilter apiKeySecurityFilter, CorsConfig corsConfig) {
        this.apiKeySecurityFilter = apiKeySecurityFilter;
        this.corsConfig = corsConfig;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(request -> {
                    var config = new org.springframework.web.cors.CorsConfiguration();
                    config.setAllowCredentials(true);
                    config.addAllowedOrigin("http://localhost:5500");
                    config.addAllowedOrigin("http://127.0.0.1:5500");
                    config.addAllowedOrigin("http://localhost:5501");
                    config.addAllowedOrigin("http://127.0.0.1:5501");
                    config.addAllowedOrigin("http://localhost:3000");
                    config.addAllowedOrigin("http://127.0.0.1:3000");
                    config.addAllowedHeader("*");
                    config.addAllowedMethod("*");
                    config.addExposedHeader("X-Owner-Key");
                    config.addExposedHeader("Authorization");
                    return config;
                }))
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/**").permitAll()
                        .anyRequest().permitAll()
                )
                .addFilterBefore(apiKeySecurityFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
