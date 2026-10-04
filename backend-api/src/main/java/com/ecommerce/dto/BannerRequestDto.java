package com.ecommerce.dto;

public class BannerRequestDto {
    private String title;
    private String imageUrl;
    private String linkUrl;
    private Boolean active;

    public BannerRequestDto() {
    }

    public BannerRequestDto(String title, String imageUrl, String linkUrl, Boolean active) {
        this.title = title;
        this.imageUrl = imageUrl;
        this.linkUrl = linkUrl;
        this.active = active;
    }

    public static BannerRequestDtoBuilder builder() {
        return new BannerRequestDtoBuilder();
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getLinkUrl() {
        return linkUrl;
    }

    public void setLinkUrl(String linkUrl) {
        this.linkUrl = linkUrl;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public static class BannerRequestDtoBuilder {
        private String title;
        private String imageUrl;
        private String linkUrl;
        private Boolean active;

        public BannerRequestDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public BannerRequestDtoBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }

        public BannerRequestDtoBuilder linkUrl(String linkUrl) {
            this.linkUrl = linkUrl;
            return this;
        }

        public BannerRequestDtoBuilder active(Boolean active) {
            this.active = active;
            return this;
        }

        public BannerRequestDto build() {
            return new BannerRequestDto(title, imageUrl, linkUrl, active);
        }
    }
}
