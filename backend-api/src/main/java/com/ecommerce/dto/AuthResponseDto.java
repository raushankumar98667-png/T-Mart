package com.ecommerce.dto;

public class AuthResponseDto {
    private String token;
    private String tokenType;
    private UserProfileDto user;

    public AuthResponseDto() {
    }

    public AuthResponseDto(String token, String tokenType, UserProfileDto user) {
        this.token = token;
        this.tokenType = tokenType;
        this.user = user;
    }

    public static AuthResponseDtoBuilder builder() {
        return new AuthResponseDtoBuilder();
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getTokenType() {
        return tokenType;
    }

    public void setTokenType(String tokenType) {
        this.tokenType = tokenType;
    }

    public UserProfileDto getUser() {
        return user;
    }

    public void setUser(UserProfileDto user) {
        this.user = user;
    }

    public static class AuthResponseDtoBuilder {
        private String token;
        private String tokenType;
        private UserProfileDto user;

        public AuthResponseDtoBuilder token(String token) {
            this.token = token;
            return this;
        }

        public AuthResponseDtoBuilder tokenType(String tokenType) {
            this.tokenType = tokenType;
            return this;
        }

        public AuthResponseDtoBuilder user(UserProfileDto user) {
            this.user = user;
            return this;
        }

        public AuthResponseDto build() {
            return new AuthResponseDto(token, tokenType, user);
        }
    }
}
