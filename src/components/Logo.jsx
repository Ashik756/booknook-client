import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center gap-0.5 rounded-lg bg-navy">
        <span className="h-4 w-1.5 rounded-sm bg-marigold" />
        <span className="h-4 w-1.5 rounded-sm bg-white" />
      </span>
      <span className="font-heading text-xl font-bold">BookNook</span>
    </Link>
  );
}
