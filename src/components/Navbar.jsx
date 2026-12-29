"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, Moon } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const user = null; // BetterAuth ধাপে আসল user বসবে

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

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.dataset.theme = saved;
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "booknookdark" ? "booknook" : "booknookdark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  const items = links.map((link) => (
    <li key={link.href}>
      <Link
        href={link.href}
        className={pathname === link.href ? "border-b-2 border-primary font-semibold" : ""}
      >
        {link.label}
      </Link>
    </li>
  ));

  return (
    <header className="border-b border-base-300 bg-base-100">
      <nav className="navbar mx-auto max-w-6xl px-4">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" aria-label="Menu" className="btn btn-ghost btn-square">
              <Menu size={20} />
            </div>
            <ul tabIndex={0} className="dropdown-content menu z-20 w-48 rounded-box bg-base-100 p-2 shadow">
              {items}
            </ul>
          </div>
          <Link href="/" className="flex items-center gap-2 font-heading text-xl font-bold">
            <BookOpen className="text-primary" /> BookNook
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2">{items}</ul>
        </div>

        <div className="navbar-end gap-2">
          <button onClick={toggleTheme} aria-label="Change theme" className="btn btn-ghost btn-square btn-sm">
            <Moon size={18} />
          </button>

          {user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="avatar">
                <div className="w-9 rounded-full">
                  <img src={user.image} alt={user.name} />
                </div>
              </div>
              <ul tabIndex={0} className="dropdown-content menu z-20 w-48 rounded-box bg-base-100 p-2 shadow">
                <li className="menu-title">{user.name}</li>
                <li><Link href="/profile">My Profile</Link></li>
                <li><button>Logout</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline btn-secondary btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}