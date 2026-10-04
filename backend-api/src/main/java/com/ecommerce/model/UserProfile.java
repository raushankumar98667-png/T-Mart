package com.ecommerce.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document(collection = "user_profiles")
public class UserProfile {

    @Id
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String password;
    private String avatarInitials;
    private List<String> savedAddresses = new ArrayList<>();
    private String sessionToken;

    public UserProfile() {
    }

    public UserProfile(Long id, String name, String email, String phone, String password, String avatarInitials, List<String> savedAddresses, String sessionToken) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.password = password;
        this.avatarInitials = avatarInitials;
        this.savedAddresses = savedAddresses != null ? savedAddresses : new ArrayList<>();
        this.sessionToken = sessionToken;
    }

    public static UserProfileBuilder builder() {
        return new UserProfileBuilder();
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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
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

    public static class UserProfileBuilder {
        private Long id;
        private String name;
        private String email;
        private String phone;
        private String password;
        private String avatarInitials;
        private List<String> savedAddresses = new ArrayList<>();
        private String sessionToken;

        public UserProfileBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public UserProfileBuilder name(String name) {
            this.name = name;
            return this;
        }

        public UserProfileBuilder email(String email) {
            this.email = email;
            return this;
        }

        public UserProfileBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public UserProfileBuilder password(String password) {
            this.password = password;
            return this;
        }

        public UserProfileBuilder avatarInitials(String avatarInitials) {
            this.avatarInitials = avatarInitials;
            return this;
        }

        public UserProfileBuilder savedAddresses(List<String> savedAddresses) {
            this.savedAddresses = savedAddresses;
            return this;
        }

        public UserProfileBuilder sessionToken(String sessionToken) {
            this.sessionToken = sessionToken;
            return this;
        }

        public UserProfile build() {
            return new UserProfile(id, name, email, phone, password, avatarInitials, savedAddresses, sessionToken);
        }
    }
}
