import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface text-[13px] text-muted">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col gap-6 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="flex items-center gap-2 font-heading text-lg font-semibold text-ink">
              BookNook
            </p>
            <p className="mt-1">A friendly neighbourhood library for sharing books close to home.</p>
          </div>
          <div className="flex items-center gap-6">
            <address className="not-italic">
              hello@booknook.local<br />42 Maple Lane, Brookside
            </address>
            <a href="https://x.com" aria-label="BookNook on X"
              className="grid h-10 w-10 place-items-center border border-line text-base text-ink">
              <FaXTwitter />
            </a>
          </div>
        </div>
        <p className="pt-4">© 2026 BookNook Neighbourhood Library. All rights reserved.</p>
      </div>
    </footer>
  );
}