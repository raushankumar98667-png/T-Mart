package com.ecommerce.dto;

public class RegisterRequestDto {
    private String name;
    private String email;
    private String password;
    private String phone;
    private String address;

    public RegisterRequestDto() {
    }

    public RegisterRequestDto(String name, String email, String password, String phone, String address) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.address = address;
    }

    public static RegisterRequestDtoBuilder builder() {
        return new RegisterRequestDtoBuilder();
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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public static class RegisterRequestDtoBuilder {
        private String name;
        private String email;
        private String password;
        private String phone;
        private String address;

        public RegisterRequestDtoBuilder name(String name) {
            this.name = name;
            return this;
        }

        public RegisterRequestDtoBuilder email(String email) {
            this.email = email;
            return this;
        }

        public RegisterRequestDtoBuilder password(String password) {
            this.password = password;
            return this;
        }

        public RegisterRequestDtoBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public RegisterRequestDtoBuilder address(String address) {
            this.address = address;
            return this;
        }

        public RegisterRequestDto build() {
            return new RegisterRequestDto(name, email, password, phone, address);
        }
    }
}
