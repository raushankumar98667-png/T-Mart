package com.ecommerce.service;

import com.ecommerce.config.JwtService;
import com.ecommerce.dto.AuthResponseDto;
import com.ecommerce.dto.LoginRequestDto;
import com.ecommerce.dto.RegisterRequestDto;
import com.ecommerce.dto.UserProfileDto;
import com.ecommerce.model.UserProfile;
import com.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final IdSequenceService idSequenceService;

    public UserService(UserRepository userRepository, JwtService jwtService, IdSequenceService idSequenceService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.idSequenceService = idSequenceService;
    }

    public AuthResponseDto register(RegisterRequestDto dto) {
        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new IllegalArgumentException("An account with this email address already exists.");
        }

        String initials = computeInitials(dto.getName());
        List<String> addresses = new ArrayList<>();
        if (dto.getAddress() != null && !dto.getAddress().isBlank()) {
            addresses.add(dto.getAddress());
        }

        UserProfile user = UserProfile.builder()
                .id(idSequenceService.nextId("users"))
                .name(dto.getName())
                .email(dto.getEmail().toLowerCase().trim())
                .phone(dto.getPhone())
                .password(dto.getPassword()) // In production, hash with BCrypt
                .avatarInitials(initials)
                .savedAddresses(addresses)
                .sessionToken("init")
                .build();

        user = userRepository.save(user);

        String jwt = jwtService.generateToken(user.getEmail(), user.getId());
        user.setSessionToken(jwt);
        user = userRepository.save(user);

        return AuthResponseDto.builder()
                .token(jwt)
                .tokenType("Bearer")
                .user(toDto(user))
                .build();
    }

    public AuthResponseDto login(LoginRequestDto dto) {
        UserProfile user = userRepository.findByEmail(dto.getEmail().toLowerCase().trim())
                .orElseThrow(() -> new IllegalArgumentException("No account found with this email address."));

        if (!user.getPassword().equals(dto.getPassword())) {
            throw new IllegalArgumentException("Incorrect password. Please try again.");
        }

        String jwt = jwtService.generateToken(user.getEmail(), user.getId());
        user.setSessionToken(jwt);
        user = userRepository.save(user);

        return AuthResponseDto.builder()
                .token(jwt)
                .tokenType("Bearer")
                .user(toDto(user))
                .build();
    }

    public Optional<UserProfile> getUserByToken(String authHeader) {
        if (authHeader == null || authHeader.isBlank()) {
            return Optional.empty();
        }

        String token = authHeader.startsWith("Bearer ") ? authHeader.substring(7).trim() : authHeader.trim();

        // 1. Try JWT Validation
        if (jwtService.validateToken(token)) {
            String email = jwtService.extractEmail(token);
            if (email != null) {
                return userRepository.findByEmail(email);
            }
        }

        // 2. Direct session token lookup (e.g. demo token)
        return userRepository.findBySessionToken(token);
    }

    public UserProfile getDefaultUser() {
        return userRepository.findAll().stream().findFirst().orElseGet(() -> {
            UserProfile defaultUser = UserProfile.builder()
                    .id(idSequenceService.nextId("users"))
                    .name("Raushan Kumar")
                    .email("raushan.kumar@example.com")
                    .phone("+91 98765 43210")
                    .password("secret123")
                    .avatarInitials("RK")
                    .savedAddresses(new ArrayList<>(List.of(
                            "Flat 402, Skyline Towers, Sector 62, Noida, UP - 201301",
                            "Plot 12, Indiranagar 100ft Road, Bengaluru, Karnataka - 560038"
                    )))
                    .sessionToken("user-demo-session-token-2026")
                    .build();
            return userRepository.save(defaultUser);
        });
    }

    public UserProfile addSavedAddress(String authHeader, String newAddress) {
        UserProfile user = getUserByToken(authHeader).orElseGet(this::getDefaultUser);
        if (newAddress != null && !newAddress.isBlank() && !user.getSavedAddresses().contains(newAddress)) {
            user.getSavedAddresses().add(newAddress);
            return userRepository.save(user);
        }
        return user;
    }

    public UserProfileDto toDto(UserProfile user) {
        return UserProfileDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .avatarInitials(user.getAvatarInitials())
                .savedAddresses(user.getSavedAddresses())
                .sessionToken(user.getSessionToken())
                .build();
    }

    private String computeInitials(String name) {
        if (name == null || name.isBlank()) return "U";
        String[] parts = name.trim().split("\\s+");
        if (parts.length >= 2) {
            return ("" + parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
        }
        return name.substring(0, Math.min(2, name.length())).toUpperCase();
    }
}
