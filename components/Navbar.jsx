"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  const links = [
    { name: "Home", href: "#top", id: "top" },
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#work", id: "work" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  // Theme + scroll effects
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
      setDark(true);
    }

    setScrolled(window.scrollY > 10);

    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy
  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        threshold: 0.4,
      }
    );

    sections.forEach((sec) => {
      if (sec) observer.observe(sec);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  // FIX: use scrollIntoView so Lenis picks it up correctly
  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/60 dark:bg-black/40 backdrop-blur-xl border-b border-slate-200 dark:border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="section-container h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
          className="text-xl font-semibold tracking-tight"
        >
          <span className="text-slate-900 dark:text-white">Nusrat</span>
          <span className="text-violet-500">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-sm font-medium transition ${
                  active === item.id
                    ? "text-violet-500"
                    : "text-slate-600 dark:text-slate-300 hover:text-violet-500 dark:hover:text-violet-400"
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side — desktop */}
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="text-slate-600 dark:text-slate-300">
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* FIX: was lg:flex — now md:flex so it shows on all non-mobile screens */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="hidden md:flex px-5 py-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-medium"
          >
            Hire Me
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden text-slate-700 dark:text-slate-200"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>

        {/* Mobile drawer */}
        {/* Backdrop */}
        {open && (
          <div
            className="fixed inset-0 bg-black/20 dark:bg-black/40 md:hidden"
            onClick={() => setOpen(false)}
          />
        )}

        <div
          className={`fixed top-0 right-0 h-screen w-72 bg-white dark:bg-[#0b0b0f] p-8 shadow-2xl transition-transform duration-300 md:hidden z-50 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="absolute top-6 right-6 text-slate-700 dark:text-slate-200"
            onClick={() => setOpen(false)}
          >
            <X size={22} />
          </button>

          <ul className="flex flex-col gap-7 mt-20">
            {links.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`text-base font-medium transition ${
                    active === item.id
                      ? "text-violet-500"
                      : "text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* FIX: Hire Me inside mobile menu */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="mt-10 inline-flex w-full items-center justify-center px-5 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-medium"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}