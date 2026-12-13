"use client";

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
  // usePathname tells us the current route so we can highlight the active link
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-500/30">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          Richard Ayala
        </Link>
        <div className="flex items-center gap-4">
          <ul className="flex gap-4 text-sm sm:gap-6 sm:text-base">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={
                    pathname === link.href
                      ? "font-semibold text-blue-500"
                      : "opacity-70 hover:opacity-100"
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}