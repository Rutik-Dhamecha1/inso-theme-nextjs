"use client";

import { useEffect, useRef } from "react";
import Splide from "@splidejs/splide";
import type { PublicBannerSlide } from "@/lib/banners";

function BannerPicture({ slide }: { slide: PublicBannerSlide }) {
  return (
    <div className="banner-image">
      <picture>
        <source media="(max-width:480px)" srcSet={slide.xs} />
        <source media="(max-width:600px)" srcSet={slide.sm} />
        <source media="(max-width:1000px)" srcSet={slide.md} />
        <source media="(max-width:1350px)" srcSet={slide.lg} />
        <img src={slide.xl} width={1920} height={880} alt={slide.name} />
      </picture>
    </div>
  );
}

export function BannerSlider({ banners }: { banners: PublicBannerSlide[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isMultiple = banners.length > 1;

  useEffect(() => {
    if (!isMultiple || !sliderRef.current) return;
    const splide = new Splide(sliderRef.current, {
      gap: "0px",
      type: "loop",
      autoplay: true,
      perPage: 1,
      pagination: false,
      lazyLoad: "nearby",
    });
    splide.mount();
    return () => {
      splide.destroy();
    };
  }, [isMultiple, banners]);

  if (!isMultiple && banners.length === 1) {
    return (
      <section id="section-banner" className="section section-banner p-0">
        <div className="js-scroll fade-in-top scrolled">
          <BannerPicture slide={banners[0]} />
        </div>
      </section>
    );
  }

  return (
    <section id="section-banner" className="section section-banner p-0">
      <div
        id="main-slider"
        ref={sliderRef}
        className="splide js-scroll fade-in-top scrolled"
      >
        <div className="splide__track">
          <ul className="splide__list">
            {banners.map((slide) => (
              <li key={slide.id} className="splide__slide">
                <BannerPicture slide={slide} />
              </li>
            ))}
          </ul>
        </div>
        <div className="splide__arrows">
          <button
            className="splide__arrow splide__arrow--prev"
            type="button"
            aria-label="Go to last slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-arrow-right"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
          <button
            className="splide__arrow splide__arrow--next"
            type="button"
            aria-label="Next slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-arrow-right"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
