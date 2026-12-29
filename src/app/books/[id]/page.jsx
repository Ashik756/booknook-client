import { Suspense } from "react";
import BookDetails from "@/components/BookDetails";

export const metadata = { title: "BookNook | Book Details" };

export default function BookDetailsPage() {
  return (
    <Suspense fallback={<span className="loading loading-spinner loading-lg mx-auto block" />}>
      <BookDetails />
    </Suspense>
  );
}