"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Briefcase, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactInfo } from "../../data/contact";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

const themeChangeEvent = "peacecodes-theme-change";
let themeOverride: boolean | null = null;

function getThemeSnapshot() {
  if (themeOverride !== null) return themeOverride;

  try {
    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme !== null) return savedTheme === "dark";
  } catch {
    // Use the system preference when browser storage is unavailable.
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribeToTheme(onChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener(themeChangeEvent, onChange);
  mediaQuery.addEventListener("change", onChange);

  return () => {
    window.removeEventListener(themeChangeEvent, onChange);
    mediaQuery.removeEventListener("change", onChange);
  };
}

export default function Header() {
  const pathname = usePathname();
  const darkMode = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleTheme = () => {
    themeOverride = !darkMode;
    try {
      window.localStorage.setItem("theme", themeOverride ? "dark" : "light");
    } catch {
      // The selected theme still applies for this visit.
    }
    window.dispatchEvent(new Event(themeChangeEvent));
  };
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200/50 bg-zinc-50/90 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-950/90">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2 font-mono text-2xl font-extrabold tracking-tighter text-zinc-950 dark:text-zinc-50"
          aria-label="PeaceCodes home"
        >
          <Briefcase aria-hidden="true" className="size-7 text-sky-500" />
          <span>
            P<span className="ml-0.5 text-sky-500">e</span>O
            <span className="ml-0.5 text-zinc-500">/&gt;</span>
          </span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8 font-medium text-zinc-600 dark:text-zinc-300">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link aria-current={pathname === href ? "page" : undefined} className="transition hover:text-sky-500" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border border-zinc-200 bg-zinc-100 p-2.5 text-zinc-700 transition-colors hover:border-sky-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a
              href={`mailto:${contactInfo.email}`}
              className="rounded-lg bg-zinc-900 px-6 py-2.5 font-semibold text-zinc-50 transition hover:bg-sky-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-sky-400"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2.5 text-zinc-700 transition-colors dark:text-zinc-300"
            aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="text-zinc-950 dark:text-zinc-50"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 bottom-0 top-[73px] z-40 flex md:hidden"
        >
          <div className="flex h-full w-[80%] max-w-[400px] flex-col justify-between border-r border-zinc-200/50 bg-zinc-50 p-8 shadow-2xl dark:border-zinc-800/50 dark:bg-zinc-950">
            <ul className="flex flex-col gap-6 text-xl font-semibold text-zinc-800 dark:text-zinc-200">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={pathname === href ? "page" : undefined}
                    className="block hover:text-sky-500"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${contactInfo.email}`}
              onClick={closeMenu}
              className="block w-full rounded-xl bg-zinc-900 px-6 py-3.5 text-center text-lg font-bold text-zinc-50 transition hover:bg-sky-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-sky-400"
            >
              Hire Me
            </a>
          </div>
          <button
            type="button"
            onClick={closeMenu}
            className="h-full flex-1 cursor-pointer bg-black/20 backdrop-blur-sm dark:bg-black/40"
            aria-label="Close menu"
          />
        </div>
      )}
    </header>
  );
}
