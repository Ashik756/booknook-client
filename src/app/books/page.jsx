import BookCard from "@/components/BookCard";

export const metadata = {
  title: "BookNook | All Books",
};

export default async function BooksPage() {
  const res = await fetch("http://localhost:5000/books", {
    cache: "no-store",
  });
  const books = await res.json();

  return (
    <section className="space-y-6">
      <h1 className="font-serif text-3xl font-bold text-[#162238]">All Books</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </section>
  );
}
