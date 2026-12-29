"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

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

export default function HeroSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 5000 }}
      pagination={{ clickable: true }}
      loop
      className="rounded-2xl border border-line bg-[#fdf8ec] dark:bg-surface"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.title}>
          <div className="grid items-center gap-8 p-5 pb-12 md:p-8 md:pb-12 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-7">
              <span className="-rotate-2 rounded border-2 border-stamp px-2.5 py-1.5 text-xs font-semibold text-stamp">
                DUE: 7 DAYS
              </span>
              <h2 className="font-heading text-3xl font-semibold md:text-[40px] md:leading-[48px]">{slide.title}</h2>
              <p className="text-muted">{slide.text}</p>
              <Link href="/books" className="bg-marigold px-6 py-3 text-[15px] font-semibold text-navy">
                Browse Books
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-5">
              <Image src={banner} alt="Library books with a due-date slip" fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
