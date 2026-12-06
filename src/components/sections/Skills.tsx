import Reveal from "@/components/ui/Reveal";
import Stagger, { StaggerItem } from "@/components/ui/Stagger";

const skillGroups = [
  {
    number: "01",
    title: "Web Technologies",
    description: "My strongest areas of development.",
    skills: [
      { name: "HTML", level: "Strong foundation" },
      { name: "CSS", level: "Strong foundation" },
    ],
  },
  {
    number: "02",
    title: "Programming",
    description: "Languages I use to build and explore software.",
    skills: [
      { name: "JavaScript", level: "Strong foundation" },
      { name: "Python", level: "Basic knowledge" },
    ],
  },
];

const learningAreas = [
  "Frontend Development",
  "Backend Engineering",
  "Mobile Development",
  "Cybersecurity",
  "Artificial Intelligence",
  "Machine Learning",
  "AI Model Training & Fine-Tuning",
  "Software Architecture",
];

export default function Skills() {
  return (
    <section id="skills" className="overflow-x-clip px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 max-w-3xl sm:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent sm:text-sm">
            My capabilities
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Technical <span className="text-accent">Skills.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Technologies I&apos;m learning, practicing, and using to build
            meaningful digital experiences.
          </p>
        </div>

        {/* Skill groups */}
        <Stagger className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {skillGroups.map((group) => (
            <StaggerItem key={group.number}>
              <article className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_12px_40px_rgba(16,185,129,0.07)] sm:p-8">
                {/* Accent line */}
                <div className="absolute left-0 top-0 h-full w-1 bg-accent/40 transition-colors group-hover:bg-accent" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {group.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      {group.description}
                    </p>
                  </div>

                  <span className="font-mono text-2xl font-semibold text-accent/60">
                    {group.number}
                  </span>
                </div>

                {/* Individual skills */}
                <div className="mt-8 space-y-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-border/80 bg-background/60 p-5 transition-colors hover:border-accent/30"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-semibold text-foreground">
                          {skill.name}
                        </span>

                        <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                          {skill.level}
                        </span>
                      </div>

                      <div
                        className={`mt-4 h-1 overflow-hidden rounded-full ${
                          skill.level === "Strong foundation"
                            ? "bg-accent/15"
                            : "bg-border"
                        }`}
                      >
                        <div
                          className={`h-full rounded-full ${
                            skill.level === "Strong foundation"
                              ? "w-full bg-accent"
                              : "w-1/3 bg-muted"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Learning direction */}
        <Reveal delay={0.25} direction="up">
          <div className="relative mt-10 overflow-hidden rounded-2xl border border-accent/20 bg-surface p-7 sm:p-9">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_#10B981]" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  Growth & Development
                </p>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-foreground">
                Currently Exploring
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                I&apos;m expanding my knowledge across different areas of
                technology, continuously learning new concepts and exploring
                opportunities to grow as a software engineer.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {learningAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-accent/20 bg-accent/5 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-accent/10"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
