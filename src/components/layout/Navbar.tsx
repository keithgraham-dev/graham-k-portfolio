"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navigationLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed top-0 right-0 left-0 z-50 border-b border-border bg-background/90 backdrop-blur-lg"
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        {/* Brand */}
        <Link
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          GK<span className="text-accent">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors duration-200 hover:text-accent"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop contact button */}
        <Link
          href="#contact"
          className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-all duration-200 hover:brightness-110 md:inline-flex"
        >
          Let&apos;s Talk
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center rounded-lg border border-border p-2 text-foreground transition-colors hover:border-accent hover:text-accent md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile navigation */}
        {isOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full z-50 border-b border-border bg-[#0B1220] px-6 py-6 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-5">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-muted transition-colors hover:text-accent"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 flex w-full items-center justify-center rounded-full bg-[#10B981] px-5 py-3 text-sm font-semibold text-[#0B1220] transition-all hover:brightness-110"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>
        )}
      </nav>
    </motion.header>
  );
}
