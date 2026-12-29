"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, A11y } from "swiper/modules";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/effect-fade";

const SLIDES = [
  {
    id: 1,
    stamp: "DUE: 7 DAYS",
    library: "BookNook Neighbourhood Library",
    title: "Add a book. Borrow a book. Return a book.",
    description:
      "Share favourite paperbacks and hardcovers with readers nearby, borrow a fresh read for a few days, and pass it along.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80",
    alt: "Stacked books with a library due date card on a wooden desk",
  },
  {
    id: 2,
    stamp: "NEW SHELF",
    library: "BookNook Reading Circle",
    title: "Fresh arrivals across Fiction, Science & History.",
    description:
      "Explore recently added titles, check live copy counts, and reserve your next weekend read in one click.",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=80",
    alt: "Rows of books in a warm reading room",
  },
  {
    id: 3,
    stamp: "ZERO FEE",
    library: "BookNook Community Shelves",
    title: "Turn personal shelves into a shared library.",
    description:
      "Add books from your collection, track active borrows cleanly, and keep every return on schedule.",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80",
    alt: "Classic bookshelf filled with hardcover volumes",
  },
];

export default function HeroBanner() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentSlide = SLIDES[activeIndex] || SLIDES[0];

  const goToSlide = (index) => {
    if (!swiperInstance) return;
    swiperInstance.slideToLoop(index);
  };

  return (
    <section className="w-full rounded-3xl bg-[#FAF6EC] px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-block -rotate-2 rounded-sm border-[1.5px] border-[#C83E37] bg-[#FFF8F6] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#C83E37]">
              {currentSlide.stamp}
            </span>
            <span className="text-sm font-medium text-[#5A554C]">
              {currentSlide.library}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-bold leading-[1.12] tracking-tight text-[#162238] sm:text-4xl lg:text-[48px]">
            {currentSlide.title}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#4E4A42] sm:text-base">
            {currentSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 rounded-md bg-[#F2B729] px-6 py-3 text-sm font-semibold text-[#162238] transition hover:bg-[#E2A81D] active:scale-[0.99]"
            >
              Browse Books
              <FiArrowRight className="h-4 w-4" />
            </Link>

            <div className="flex items-center gap-2" role="tablist" aria-label="Banner slides">
              {SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => goToSlide(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-[#162238]"
                        : "w-2.5 bg-[#C5C0B6] hover:bg-[#9C968B]"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          {mounted ? (
            <Swiper
              modules={[Autoplay, EffectFade, A11y]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              slidesPerView={1}
              loop={true}
              speed={650}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              onSwiper={setSwiperInstance}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="overflow-hidden rounded-2xl shadow-sm"
            >
              {SLIDES.map((slide, index) => (
                <SwiperSlide key={slide.id}>
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-[#EAE3D2]">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl bg-[#EAE3D2]">
              <Image
                src={SLIDES[0].image}
                alt={SLIDES[0].alt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          )}

          <div className="mt-3 flex justify-end gap-2 lg:mt-0">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD5C5] bg-white text-[#162238] transition hover:bg-[#F3EDE0] lg:absolute lg:bottom-3.5 lg:right-14 lg:z-10 lg:bg-white/90 lg:backdrop-blur-xs"
            >
              <FiChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD5C5] bg-white text-[#162238] transition hover:bg-[#F3EDE0] lg:absolute lg:bottom-3.5 lg:right-3.5 lg:z-10 lg:bg-white/90 lg:backdrop-blur-xs"
            >
              <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
