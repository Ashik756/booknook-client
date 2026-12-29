import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-heading text-lg font-bold">
            <BookOpen className="text-primary" /> BookNook
          </p>
          <p className="text-sm">A friendly neighbourhood library for sharing books close to home.</p>
        </div>
        <div className="text-sm">
          <p>hello@booknook.local</p>
          <p>42 Maple Lane, Brookside</p>
          <div className="mt-2 flex gap-4">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">𝕏</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
      <p className="pb-4 text-center text-xs">© 2026 BookNook. All rights reserved.</p>
    </footer>
  );
}