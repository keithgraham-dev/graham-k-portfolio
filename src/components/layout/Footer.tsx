import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  return (
    <Reveal direction="up">
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row lg:px-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link
              href="#home"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              Graham K<span className="text-accent">.</span>
            </Link>

            <p className="mt-2 text-sm text-muted">
              Software Engineer | Designing and Engineering the Future.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/keithgraham-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              GitHub
            </a>

            <a
              href="mailto:grahamkeith288@gmail.com"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              Email
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-xs text-muted md:text-right">
            © 2026 Graham K. All rights reserved.
          </p>
        </div>
      </footer>
    </Reveal>
  );
}
