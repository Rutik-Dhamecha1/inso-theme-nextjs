"use client";

import { useEffect, useRef } from "react";
import Splide from "@splidejs/splide";

export function BannerSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sliderRef.current) return;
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
  }, []);

  return (
    <section id="section-banner" className="section section-banner p-0">
      <div
        id="main-slider"
        ref={sliderRef}
        className="splide js-scroll fade-in-top scrolled"
      >
        <div className="splide__track">
          <ul className="splide__list">
            <li className="splide__slide">
              <div className="banner-image">
                <picture>
                  <source
                    media="(max-width:600px)"
                    srcSet="/images/banner/banner-1-sm.webp"
                    type="image/webp"
                  />
                  <source
                    media="(max-width:1000px)"
                    srcSet="/images/banner/banner-1-md.webp"
                    type="image/webp"
                  />
                  <source
                    media="(max-width:1350px)"
                    srcSet="/images/banner/banner-1-lg.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/banner/banner-1-xl.webp"
                    width={1920}
                    height={880}
                    alt="Banner"
                  />
                </picture>
              </div>
            </li>
            <li className="splide__slide">
              <div className="banner-image">
                <picture>
                  <source
                    media="(max-width:600px)"
                    srcSet="/images/banner/banner-2-sm.webp"
                    type="image/webp"
                  />
                  <source
                    media="(max-width:1000px)"
                    srcSet="/images/banner/banner-2-md.webp"
                    type="image/webp"
                  />
                  <source
                    media="(max-width:1350px)"
                    srcSet="/images/banner/banner-2-lg.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/banner/banner-2-xl.webp"
                    width={1920}
                    height={880}
                    alt="Banner"
                  />
                </picture>
              </div>
            </li>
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

