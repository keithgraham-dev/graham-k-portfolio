import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full min-w-0 max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Hero text */}
        <Reveal direction="left" className="w-full min-w-0 max-w-2xl">
          <div className="w-full min-w-0 max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Hello, I&apos;m
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Graham K<span className="text-accent">.</span>
            </h1>

            <h2 className="mt-6 text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
              Software Engineer <span className="text-accent">|</span> Designing
              and Engineering the Future.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              I build digital experiences through creativity, problem-solving,
              and continuous learning. Explore my work, discover my interests,
              and follow my journey in software engineering.
            </p>

            {/* Action buttons */}
            <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="#projects"
                className="w-full rounded-full bg-accent px-7 py-3.5 text-center text-sm font-semibold text-background transition-all duration-200 hover:brightness-110 sm:w-auto"
              >
                View My Work
              </Link>

              <Link
                href="#contact"
                className="w-full rounded-full border border-border px-7 py-3.5 text-center text-sm font-semibold text-foreground transition-all duration-200 hover:border-accent hover:text-accent sm:w-auto"
              >
                Let&apos;s Talk
              </Link>
            </div>

            {/* Availability */}
            <div className="mt-12 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_#10B981]" />
              <p className="text-sm text-muted">
                Open to opportunities and collaborations
              </p>
            </div>
          </div>
        </Reveal>

        {/* Developer-themed visual */}
        <Reveal direction="right" delay={0.2} className="w-full min-w-0">
          <div className="relative mx-auto flex aspect-square w-full min-w-0 max-w-md items-center justify-center">
            {/* Background glow */}
            <div className="absolute inset-8 rounded-full bg-accent/10 blur-3xl" />

            {/* Decorative circles */}
            {/* Main developer panel */}
            <div className="relative z-10 w-full min-w-0 max-w-sm rounded-2xl border border-border bg-surface/95 p-4 shadow-[0_0_70px_rgba(16,185,129,0.12)] sm:p-5">
              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-accent" />
                </div>

                <span className="text-xs text-muted">developer.tsx</span>
              </div>

              {/* Code display */}
              <div className="min-w-0 space-y-5 wrap-break-word py-7 font-mono text-xs sm:text-sm">
                <p className="text-muted">
                  <span className="text-accent">01</span>
                  {"  "}const developer = {"{"}
                </p>

                <p className="pl-7 text-foreground">
                  name:{" "}
                  <span className="text-accent">&quot;Graham K&quot;</span>,
                </p>

                <p className="pl-7 text-foreground">
                  role:{" "}
                  <span className="text-accent">
                    &quot;Software Engineer&quot;
                  </span>
                  ,
                </p>

                <p className="pl-7 text-foreground">
                  mindset:{" "}
                  <span className="text-accent">
                    &quot;Always Learning&quot;
                  </span>
                </p>

                <p className="text-muted">{"};"}</p>

                <div className="border-t border-border pt-5">
                  <p className="text-accent">{"// Building the future..."}</p>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-background">
                    <div className="h-full w-3/4 rounded-full bg-accent" />
                  </div>
                </div>
              </div>

              {/* Brand */}
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-lg font-bold text-foreground">
                  GK<span className="text-accent">.</span>
                </span>

                <span className="text-xs text-muted">
                  One project at a time.
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
