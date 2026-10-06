package com.ecommerce.service;

import com.ecommerce.dto.BannerRequestDto;
import com.ecommerce.model.Banner;
import com.ecommerce.repository.BannerRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BannerService {

    private final BannerRepository bannerRepository;
    private final IdSequenceService idSequenceService;

    public BannerService(BannerRepository bannerRepository, IdSequenceService idSequenceService) {
        this.bannerRepository = bannerRepository;
        this.idSequenceService = idSequenceService;
    }

    public List<Banner> getActiveBanners() {
        return bannerRepository.findByActiveTrue();
    }

    public List<Banner> getAllBanners() {
        return bannerRepository.findAll();
    }

    public Banner createBanner(BannerRequestDto dto) {
        Banner banner = Banner.builder()
                .id(idSequenceService.nextId("banners"))
                .title(dto.getTitle())
                .imageUrl(dto.getImageUrl())
                .linkUrl(dto.getLinkUrl())
                .active(dto.getActive() != null ? dto.getActive() : true)
                .build();
        return bannerRepository.save(banner);
    }

    public Optional<Banner> toggleBannerStatus(Long id) {
        return bannerRepository.findById(id).map(banner -> {
            banner.setActive(!banner.getActive());
            return bannerRepository.save(banner);
        });
    }

    public boolean deleteBanner(Long id) {
        if (bannerRepository.existsById(id)) {
            bannerRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
