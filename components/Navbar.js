"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  // menuOpen controls whether the mobile menu is visible
  const [menuOpen, setMenuOpen] = useState(false);

  // Same highlight rule is used by the desktop and mobile lists
  function linkClass(href) {
    return pathname === href
      ? "font-semibold text-blue-500"
      : "opacity-70 hover:opacity-100";
  }

  return (
    <header className="border-b border-gray-500/30 print:hidden">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          Richard Ayala
        </Link>

        <div className="flex items-center gap-4">
          {/* Desktop links: hidden on small screens, shown from md up */}
          <ul className="hidden gap-6 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          {/* Hamburger button: shown on small screens only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="rounded-lg border border-gray-500/40 px-3 py-1 text-sm hover:bg-gray-500/10 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile menu: only rendered when menuOpen is true */}
      {menuOpen && (
        <ul className="border-t border-gray-500/30 px-4 py-2 md:hidden">
          {links.map((link) => (
            <li key={link.href} className="py-2">
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={linkClass(link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}