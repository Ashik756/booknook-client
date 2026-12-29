import { Suspense } from "react";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import NewArrivals from "@/components/NewArrivals";
import SectionTitle from "@/components/SectionTitle";
import HowItWorks from "@/components/HowItWorks";
import TopCategories from "@/components/TopCategories";

export default function Home() {
  return (
    <div className="space-y-14">
      <Suspense fallback={<div className="h-96" />}>
        <HeroSlider />
      </Suspense>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-x-4">
          <SectionTitle title="New Arrivals" text="The six latest titles added by neighbours." />
          <Link href="/books" className="mb-6 border border-ink px-6 py-2.5 text-sm font-semibold">
            See All Books
          </Link>
        </div>
        <Suspense fallback={<span className="loading loading-spinner loading-lg mx-auto block" />}>
          <NewArrivals />
        </Suspense>
      </section>

      <HowItWorks />
      <TopCategories />
    </div>
  );
}
