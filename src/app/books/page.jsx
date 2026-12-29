import { Suspense } from "react";
import BookCard from "@/components/BookCard";
import SectionTitle from "@/components/SectionTitle";

export const metadata = { title: "BookNook | All Books" };

async function BookList() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books`, { cache: "no-store" });
  if (!res.ok) return <p className="text-stamp">Could not load books.</p>;

  const books = await res.json();
  if (books.length === 0) return <p className="text-muted">No books have been added yet.</p>;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book._id} book={book} />
      ))}
    </div>
  );
}

export default function BooksPage() {
  return (
    <section>
      <SectionTitle title="All Books" text="Every book shared by your neighbours." />
      <Suspense fallback={<span className="loading loading-spinner loading-lg mx-auto block" />}>
        <BookList />
      </Suspense>
    </section>
  );
}