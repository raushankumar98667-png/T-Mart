package com.ecommerce.dto;

import java.util.List;

public class UserProfileDto {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String avatarInitials;
    private List<String> savedAddresses;
    private String sessionToken;

    public UserProfileDto() {
    }

    public UserProfileDto(Long id, String name, String email, String phone, String avatarInitials, List<String> savedAddresses, String sessionToken) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.avatarInitials = avatarInitials;
        this.savedAddresses = savedAddresses;
        this.sessionToken = sessionToken;
    }

    public static UserProfileDtoBuilder builder() {
        return new UserProfileDtoBuilder();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAvatarInitials() {
        return avatarInitials;
    }

    public void setAvatarInitials(String avatarInitials) {
        this.avatarInitials = avatarInitials;
    }

    public List<String> getSavedAddresses() {
        return savedAddresses;
    }

    public void setSavedAddresses(List<String> savedAddresses) {
        this.savedAddresses = savedAddresses;
    }

    public String getSessionToken() {
        return sessionToken;
    }

    public void setSessionToken(String sessionToken) {
        this.sessionToken = sessionToken;
    }

    public static class UserProfileDtoBuilder {
        private Long id;
        private String name;
        private String email;
        private String phone;
        private String avatarInitials;
        private List<String> savedAddresses;
        private String sessionToken;

        public UserProfileDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public UserProfileDtoBuilder name(String name) {
            this.name = name;
            return this;
        }

        public UserProfileDtoBuilder email(String email) {
            this.email = email;
            return this;
        }

        public UserProfileDtoBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public UserProfileDtoBuilder avatarInitials(String avatarInitials) {
            this.avatarInitials = avatarInitials;
            return this;
        }

        public UserProfileDtoBuilder savedAddresses(List<String> savedAddresses) {
            this.savedAddresses = savedAddresses;
            return this;
        }

        public UserProfileDtoBuilder sessionToken(String sessionToken) {
            this.sessionToken = sessionToken;
            return this;
        }

        public UserProfileDto build() {
            return new UserProfileDto(id, name, email, phone, avatarInitials, savedAddresses, sessionToken);
        }
    }
}
