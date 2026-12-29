import Link from "next/link";

export const metadata = { title: "BookNook | Page Not Found" };

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="font-heading text-6xl font-semibold">404</h1>
      <p className="my-4 text-muted">This page is not on our shelves.</p>
      <Link href="/" className="inline-block bg-marigold px-6 py-3 text-sm font-semibold text-navy">
        Back to Home
      </Link>
    </div>
  );
}