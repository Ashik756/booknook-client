"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    title: "Add a book. Borrow a book. Return a book.",
    text: "Share favourite paperbacks and hardcovers with neighbours down the street, borrow a fresh read for a few days, and pass it along.",
  },
  {
    title: "Your next great read is next door.",
    text: "Browse books shared by neighbours and see which copies are available today.",
  },
  {
    title: "Share the books you have loved.",
    text: "Add a book from your home shelf and let someone nearby enjoy it too.",
  },
];

export default function HeroSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 5000 }}
      pagination={{ clickable: true }}
      loop
      className="rounded-2xl border border-line bg-cream"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.title}>
          <div className="grid items-center gap-8 p-5 pb-12 md:p-8 md:pb-12 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="-rotate-2 rounded border-2 border-stamp px-2.5 py-1 text-xs font-semibold text-stamp">
                  DUE: 7 DAYS
                </span>
                <span className="text-[13px] text-muted">Brookside Neighbourhood Library</span>
              </div>
              <h2 className="max-w-md font-heading text-3xl font-semibold md:text-[40px] md:leading-[48px]">
                {slide.title}
              </h2>
              <p className="text-muted">{slide.text}</p>
              <Link href="/books" className="bg-marigold px-6 py-3 text-sm font-semibold text-navy">
                Browse Books
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-5">
              <Image src="/banner.jpg" alt="Library books with a due-date slip" fill loading="eager"
                sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
