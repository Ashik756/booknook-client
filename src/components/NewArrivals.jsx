import BookCard from "./BookCard";

export default async function NewArrivals() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books?limit=6`, { cache: "no-store" });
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
