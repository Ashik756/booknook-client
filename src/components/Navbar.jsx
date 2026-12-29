"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import toast from "react-hot-toast";
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import Logo from "./Logo";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (error) return toast.error(error.message);
    toast.success("Logged out");
    router.push("/");
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/books", label: "All Books" },
    ...(user
      ? [
        { href: "/add-book", label: "Add Book" },
        { href: "/my-books", label: "My Books" },
        { href: "/my-borrows", label: "My Borrows" },
      ]
      : []),
  ];

  const navLinks = links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className={`w-fit border-b-2 pb-1 text-sm ${pathname === href ? "border-marigold font-semibold" : "border-transparent"
        }`}
    >
      {label}
    </Link>
  ));

  return (
    <header className="border-b border-line bg-surface">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Logo />
        <div className="hidden gap-6 md:flex">{navLinks}</div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="grid h-9 w-9 place-items-center border border-line"
          >
            <FiMoon className="dark:hidden" />
            <FiSun className="hidden dark:block" />
          </button>
          {user ? (
            <details className="relative">
              <summary className="grid h-9 w-9 cursor-pointer list-none place-items-center overflow-hidden rounded-full bg-marigold font-semibold text-navy">
                {user.image ? <Image width={50} height={50} src={user.image} alt={user.name} className="h-full w-full object-cover" /> : user.name[0]}
              </summary>
              <div className="absolute right-0 z-20 mt-2 flex w-48 flex-col gap-2 border border-line bg-surface p-3 text-sm shadow-lg">
                <p className="font-semibold">{user.name}</p>
                <Link href="/profile">My Profile</Link>
                <button onClick={handleLogout} className="text-left text-stamp">Logout</button>
              </div>
            </details>
          ) : (
            !isPending && (
              <>
                <Link href="/login" className="hidden border border-ink px-4 py-1.5 text-sm font-semibold sm:block">
                  Login
                </Link>
                <Link href="/register" className="hidden bg-marigold px-4 py-2 text-sm font-semibold text-navy sm:block">
                  Register
                </Link>
              </>
            )
          )}
          <button className="p-2 md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-3 px-4 pb-4 md:hidden">
          {navLinks}
          {!user && (
            <>
              <Link href="/login" onClick={() => setOpen(false)} className="text-sm sm:hidden">Login</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="text-sm sm:hidden">Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
