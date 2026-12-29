import Link from "next/link";
import Image from "next/image";

export default function BookCard({ book, priority = false }) {
  const {
    _id,
    title = "Untitled Book",
    author = "Unknown Author",
    category = "Others",
    image,
  } = book || {};

  const fallbackImage = "/book-placeholder.png";
  const imageSrc =
    typeof image === "string" && image.trim().length > 0 ? image : fallbackImage;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#E6E0D4] bg-white p-4 shadow-xs transition hover:border-[#CBD3E0] hover:shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="relative aspect-3/4 w-full overflow-hidden rounded-lg bg-[#EFECE6] dark:bg-slate-800">
        <Image
          src={imageSrc}
          alt={title}
          fill
          priority={priority}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover object-center transition duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div>
          <span className="inline-block rounded-md bg-[#F2F2F2] px-2.5 py-1 text-xs font-medium text-[#3A3A3A] dark:bg-slate-800 dark:text-slate-200">
            {category}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 font-serif text-lg font-bold leading-snug text-[#162238] dark:text-slate-100">
          {title}
        </h3>

        <p className="mt-1 line-clamp-1 text-sm text-[#5A5A5A] dark:text-slate-400">
          {author}
        </p>

        <div className="mt-auto pt-5">
          <div className="mb-4 border-t border-[#ECE8E0] dark:border-slate-800" />
          <Link
            href={`/books/${_id}`}
            className="flex w-full items-center justify-center rounded-md border border-[#1E3A5F] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E3A5F] transition hover:bg-[#1E3A5F] hover:text-white dark:border-slate-600 dark:bg-transparent dark:text-slate-100 dark:hover:bg-slate-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
