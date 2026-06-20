import { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import useDarkMode from "../../hooks/useDarkMode";
import { navLinks } from "../../data/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, setIsDark } = useDarkMode();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-stone-200/70 bg-stone-50/90 backdrop-blur-md transition-colors dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          className="font-serif text-2xl font-bold tracking-tight text-emerald-800 dark:text-emerald-500"
        >
          NayePankh
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-stone-600 transition-colors duration-200 hover:text-emerald-700 dark:text-stone-300 dark:hover:text-emerald-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => setIsDark(!isDark)}
            className="rounded-full p-2 text-stone-600 transition hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-600">
            Donate
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-stone-700 dark:text-stone-300 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <nav className="border-t border-stone-200 bg-stone-50 px-6 py-5 dark:border-stone-800 dark:bg-stone-950 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-stone-600 dark:text-stone-300"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={() => setIsDark(!isDark)}
              className="flex items-center gap-2 text-stone-600 dark:text-stone-300"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
              {isDark ? "Light Mode" : "Dark Mode"}
            </button>

            <button className="mt-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-medium text-white">
              Donate
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
