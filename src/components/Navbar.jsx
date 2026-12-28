"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { FiMenu, FiX, FiMoon, FiSun, FiChevronDown } from "react-icons/fi";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const user = null; // BetterAuth part-e real user boshbe

  const links = [
    ["/", "Home"],
    ["/books", "All Books"],
    ...(user
      ? [["/add-book", "Add Book"], ["/my-books", "My Books"], ["/my-borrows", "My Borrows"]]
      : []),
  ];

  const navLinks = links.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)}
      className={pathname === href ? "font-semibold underline decoration-marigold decoration-2 underline-offset-8" : ""}>
      {label}
    </Link>
  ));

  return (
    <header className="bg-surface shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="font-heading text-xl font-bold">BookNook</Link>
        <div className="hidden gap-6 md:flex">{navLinks}</div>

        <div className="flex items-center gap-3">
          <button aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <FiMoon className="dark:hidden" />
            <FiSun className="hidden dark:block" />
          </button>

          {user ? (
            <details className="relative">
              <summary className="cursor-pointer list-none">

                <Image width={60} src={user.image} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
              </summary>
              <div className="absolute right-0 z-10 mt-2 flex w-44 flex-col gap-2 rounded-lg bg-surface p-3 shadow-lg">
                <p className="font-semibold">{user.name}</p>
                <Link href="/profile">My Profile</Link>
                <button className="text-left text-stamp">Logout</button>
              </div>
            </details>
          ) : (
            <>
              <Link href="/login" className="rounded-lg border border-ink px-3 py-1.5">Login</Link>
              <Link href="/register" className="rounded-lg bg-marigold px-3 py-1.5 text-navy">Register</Link>
            </>
          )}

          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      {open && <div className="flex flex-col gap-3 px-4 pb-4 md:hidden">{navLinks}</div>}
    </header>
  );
}