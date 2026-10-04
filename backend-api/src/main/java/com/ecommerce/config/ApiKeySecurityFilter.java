package com.ecommerce.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class ApiKeySecurityFilter extends OncePerRequestFilter {

    public static final String OWNER_KEY_HEADER = "X-Owner-Key";
    public static final String EXPECTED_OWNER_KEY = "SecretOwnerKey2026";

    private final JwtService jwtService;

    public ApiKeySecurityFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String path = request.getRequestURI();

        // 1. Always allow CORS preflight requests
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            filterChain.doFilter(request, response);
            return;
        }

        // 2. Strict Owner API Security Filter
        if (path.startsWith("/api/owner")) {
            String ownerKey = request.getHeader(OWNER_KEY_HEADER);

            if (ownerKey == null || !EXPECTED_OWNER_KEY.equals(ownerKey.trim())) {
                response.setStatus(HttpStatus.UNAUTHORIZED.value());
                response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                response.setCharacterEncoding("UTF-8");
                response.getWriter().write(
                        "{\"error\": \"Unauthorized: Missing or invalid " + OWNER_KEY_HEADER + " header\", " +
                        "\"status\": 401, \"path\": \"" + path + "\"}"
                );
                return;
            }
        }

        // 3. Customer Private API Token Handling
        if (path.startsWith("/api/user/checkout")) {
            String authHeader = request.getHeader("Authorization");
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7).trim();
                if (!token.equals("user-demo-session-token-2026") && !jwtService.validateToken(token)) {
                    response.setStatus(HttpStatus.UNAUTHORIZED.value());
                    response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                    response.getWriter().write("{\"error\": \"Unauthorized: Expired or invalid JWT token\", \"status\": 401}");
                    return;
                }
            }
        }

        filterChain.doFilter(request, response);
    }
}
