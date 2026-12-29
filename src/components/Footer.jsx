import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo";

const socials = [
  { label: "X", href: "https://x.com", Icon: FaXTwitter },
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface text-[13px] text-muted">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-6 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <Logo />
            <p>A friendly neighbourhood library for sharing books close to home.</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <address className="not-italic">
              hello@booknook.local
              <br />
              42 Maple Lane, Brookside
            </address>
            <div className="flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"
                  className="grid h-10 w-10 place-items-center border border-line text-ink">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="pt-4">© 2026 BookNook Neighbourhood Library. All rights reserved.</p>
      </div>
    </footer>
  );
}
