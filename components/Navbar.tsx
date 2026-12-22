"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeCopy } from "@/data/redesign";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const pathname = usePathname();

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("portfolio-theme", next);
    } catch {
      // The selected theme remains active for the current page view.
    }
  };

  const themeButton = (
    <button
      type="button"
      className="icon-button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      aria-pressed={theme === "dark"}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <header className="site-header">
      <nav className="container nav-shell" aria-label="Main navigation">
        <Link href="/" className="wordmark" aria-label="Khalil Etana home">Khalil Etana</Link>
        <div className="desktop-nav">
          {homeCopy.navigation.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href || (pathname === "/" && link.href === "/#home") ? "page" : undefined}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <div className="desktop-theme">{themeButton}</div>
          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <div
        id="mobile-navigation"
        className="container mobile-nav"
        data-open={isOpen}
        aria-hidden={!isOpen}
      >
        {homeCopy.navigation.map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={isOpen ? 0 : -1}
            aria-current={pathname === link.href || (pathname === "/" && link.href === "/#home") ? "page" : undefined}
            className="nav-link"
          >
            {link.label}
          </a>
        ))}
        <div className="mobile-actions">{themeButton}</div>
      </div>
    </header>
  );
}
