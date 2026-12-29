import Image from "next/image";
import Link from "next/link";

export default function BookCard({ book }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-4">
      <Image width={400} height={600}  src={book.image} alt={book.title} className="aspect-3/4 w-full object-cover" />
      <span className="mt-4 w-fit rounded bg-paper px-2 py-1 text-xs font-semibold">{book.category}</span>
      <h3 className="mt-2 font-heading text-lg font-semibold">{book.title}</h3>
      <p className="mb-4 text-[13px] text-muted">{book.author}</p>
      <div className="mt-auto border-t border-line pt-2">
        <Link href={`/books/${book._id}`} className="block border border-ink py-2 text-center text-[13px] font-semibold">
          View Details
        </Link>
      </div>
    </div>
  );
}
