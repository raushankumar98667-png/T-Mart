package com.ecommerce.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "banners")
public class Banner {

    @Id
    private Long id;

    private String title;
    private String imageUrl;
    private String linkUrl;
    private Boolean active;

    public Banner() {
    }

    public Banner(Long id, String title, String imageUrl, String linkUrl, Boolean active) {
        this.id = id;
        this.title = title;
        this.imageUrl = imageUrl;
        this.linkUrl = linkUrl;
        this.active = active;
    }

    public static BannerBuilder builder() {
        return new BannerBuilder();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public static class BannerBuilder {
        private Long id;
        private String title;
        private String imageUrl;
        private String linkUrl;
        private Boolean active;

        public BannerBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public BannerBuilder title(String title) {
            this.title = title;
            return this;
        }

        public BannerBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }

        public BannerBuilder linkUrl(String linkUrl) {
            this.linkUrl = linkUrl;
            return this;
        }

        public BannerBuilder active(Boolean active) {
            this.active = active;
            return this;
        }

        public Banner build() {
            return new Banner(id, title, imageUrl, linkUrl, active);
        }
    }
}
