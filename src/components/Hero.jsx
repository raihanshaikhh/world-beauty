
import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import heroImg from "../assets/hero-sect-abaya.png";
import premiumHeroImg from "../assets/products/premium_hero.png";

function Hero() {
  return (
    <section className="hero-slide hero-swiper w-full">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="w-full"
      >
        {/* EXISTING HERO SLIDE */}
        <SwiperSlide>
          <section
            className="hero-slide relative w-full flex items-center bg-cover bg-no-repeat bg-[position:70%_top] md:bg-top"
            style={{
              backgroundImage: `url(${heroImg})`,
              minHeight: "clamp(500px, 75vh, 750px)",
            }}
          >
            <div className="absolute inset-0 bg-black/20" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
              <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm px-4 py-1.5 rounded-full mb-6 border border-white/30">
                New Collection 2026
              </span>

              <h1 className="text-5xl lg:text-6xl font-playfair text-white leading-tight max-w-xl mb-6">
                Beauty That Speaks Elegance
              </h1>

              <p className="text-white/80 text-lg max-w-lg mb-10">
                Discover premium beauty essentials crafted to enhance
                confidence, comfort, and timeless style.
              </p>

              <div className="flex items-center gap-4 flex-wrap">
                <Link
                  to="/#collections"
                  className="bg-[#7d4a4a] hover:bg-[#3a2c2c] text-white font-semibold px-8 py-3 rounded-full transition-colors"
                >
                  Shop Collection
                </Link>

                <Link
                  to="/#about"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-3 rounded-full border border-white/40 transition-colors"
                >
                  Explore More
                </Link>
              </div>
            </div>
          </section>
        </SwiperSlide>

        {/* PREMIUM COLLECTION SLIDE */}
        <SwiperSlide>
          <section
            className="relative w-full flex items-center bg-cover bg-no-repeat bg-[position:70%_top] md:bg-top"
            style={{
              backgroundImage: `url(${premiumHeroImg})`,
              minHeight: "clamp(500px, 75vh, 750px)",
            }}
          >
            <div className="absolute inset-0 bg-black/25" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
              <div className="ml-auto max-w-xl text-right">
                <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm px-4 py-1.5 rounded-full mb-6 border border-white/30">
                  Exclusively Curated
                </span>

                <h2 className="text-5xl lg:text-6xl font-playfair text-white leading-tight mb-6">
                  The Premium Collection
                </h2>

                <p className="text-white/85 text-lg mb-10">
                  Experience elevated modest fashion with exclusive
                  designs crafted for timeless elegance.
                </p>

                <Link
                  to="/premium-collection"
                  className="inline-block bg-[#7d4a4a] hover:bg-[#3a2c2c] text-white font-semibold px-8 py-3 rounded-full transition-colors"
                >
                  Discover Premium
                </Link>
              </div>
            </div>
          </section>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}

export default Hero;
