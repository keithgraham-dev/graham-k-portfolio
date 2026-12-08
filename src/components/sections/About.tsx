import Reveal from "@/components/ui/Reveal";

export default function About() {
  const highlights = [
    {
      number: "01",
      title: "Self-Taught",
      description:
        "Building my foundation through independent learning, practice, and experimentation.",
    },
    {
      number: "02",
      title: "Problem Solver",
      description:
        "Approaching challenges with curiosity, creativity, and thoughtful solutions.",
    },
    {
      number: "03",
      title: "Always Learning",
      description:
        "Continuously developing my skills and exploring emerging technologies.",
    },
    {
      number: "04",
      title: "Future Focused",
      description:
        "Exploring new possibilities across the evolving world of software engineering.",
    },
  ];

  return (
    <section id="about" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal direction="up">
          <div className="mb-14 max-w-3xl sm:mb-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent sm:text-sm">
              Get to know me
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              About <span className="text-accent">Me.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              The person behind the code, the curiosity, and the continuous
              pursuit of better solutions.
            </p>
          </div>
        </Reveal>

        {/* Main content */}
        <Reveal direction="up" delay={0.15}>
          <div className="grid min-w-0 gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Personal introduction */}
            <div className="min-w-0">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-accent" />

                <h3 className="text-2xl font-semibold text-foreground">
                  Who I Am
                </h3>
              </div>

              <div className="space-y-5 text-sm leading-8 text-muted sm:text-base">
                <p>
                  I&apos;m Graham K, a self-taught software developer with a
                  growing passion for building useful, engaging digital
                  experiences. My journey has been shaped by independent
                  learning, hands-on experimentation, and developing practical
                  projects that turn ideas into working solutions.
                </p>

                <p>
                  My current foundation is in frontend development, with
                  experience working with HTML, CSS, and JavaScript. Through
                  projects such as interactive web applications and website
                  templates, I continue to strengthen my skills while learning
                  how to build better, more responsive user experiences.
                </p>

                <p>
                  Beyond web development, I&apos;m interested in mobile
                  development, backend engineering, cybersecurity, and
                  artificial intelligence. I&apos;m committed to continuous
                  learning, expanding my technical abilities, and taking on
                  opportunities that challenge me to grow as a software
                  engineer.
                </p>
              </div>

              {/* Personal philosophy */}
              <div className="mt-9 border-l-2 border-accent/40 py-2 pl-5">
                <p className="text-sm font-medium leading-7 text-foreground">
                  &quot;Engineering the future, one project at a time.&quot;
                </p>
                <p className="mt-2 text-xs text-muted">Graham K.</p>
              </div>
            </div>

            {/* Personal highlights */}
            <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">
              {highlights.map((highlight) => (
                <article
                  key={highlight.number}
                  className="group relative min-w-0 overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_40px_rgba(16,185,129,0.07)] sm:p-7"
                >
                  {/* Subtle accent line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="font-mono text-3xl font-semibold text-accent/70 transition-colors group-hover:text-accent">
                    {highlight.number}
                  </span>

                  <h4 className="mt-6 text-lg font-semibold text-foreground">
                    {highlight.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {highlight.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
