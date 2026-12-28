"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import banner from "@/assets/banner.png";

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
  const [current, setCurrent] = useState(0);

  // ৫ সেকেন্ড পর পর slide বদলায়
  useEffect(() => {
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 5000);
    return () => clearTimeout(timer);
  }, [current]);

  const slide = slides[current];

  return (
    <section className="grid items-center gap-8 rounded-2xl border border-[#c5c7c8] bg-[#fdf8ec] p-5 md:p-8 lg:grid-cols-12 dark:border-line dark:bg-surface">
      <div className="flex min-h-80 flex-col items-start justify-center gap-4 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="-rotate-2 rounded border-2 border-stamp bg-[#ffedea] px-2.5 py-1.5 text-xs font-semibold text-[#8a1b18]">
            DUE: 7 DAYS
          </span>
          <span className="text-[13px] text-muted">Brookside Neighbourhood Library</span>
        </div>

        <h1 className="font-heading text-3xl font-semibold md:text-[40px] md:leading-[48px]">
          {slide.title}
        </h1>
        <p className="text-muted">{slide.text}</p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Link href="/books" className="bg-marigold px-6 py-3 text-[15px] font-semibold text-navy">
            Browse Books
          </Link>
          <div className="flex gap-2">
            {slides.map((item, index) => (
              <button
                key={item.title}
                aria-label={`Slide ${index + 1}`}
                onClick={() => setCurrent(index)}
                className={`h-2.5 rounded-full ${
                  index === current ? "w-6 bg-ink" : "w-2.5 bg-[#c5c7c8]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line lg:col-span-5">
        <Image
          src={banner}
          alt="Stacked books with a library due-date slip and date stamp"
          fill
          priority
          sizes="(min-width: 1024px) 460px, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}