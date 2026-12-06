import Reveal from "@/components/ui/Reveal";
import Stagger, { StaggerItem } from "@/components/ui/Stagger";

const milestones = [
  {
    period: "Ongoing",
    title: "Independent Software Development",
    organization: "Self-Directed Learning",
    description:
      "Developing software engineering foundations through independent study, hands-on practice, experimentation, and building personal projects.",
    type: "Learning Journey",
  },
  {
    period: "Ongoing",
    title: "Personal Project Development",
    organization: "Independent Projects",
    description:
      "Applying HTML, CSS, and JavaScript to practical projects, including a YouTube interface clone, Number Quest, and the North Studios website.",
    type: "Practical Experience",
  },
  {
    period: "Future Goals",
    title: "Continued Professional Growth",
    organization: "Software Engineering",
    description:
      "Expanding my capabilities across modern web development, application development, cybersecurity, artificial intelligence, and backend engineering.",
    type: "Professional Development",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal direction="up">
          <div className="mb-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              My development journey
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Experience & <span className="text-accent">Growth.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              Every project, challenge, and learning experience contributes to
              my growth as a software engineer.
            </p>
          </div>
        </Reveal>

        {/* Timeline */}
        <Stagger
          delay={0.1}
          staggerDelay={0.15}
          className="relative space-y-8 border-l border-border pl-8 sm:pl-12"
        >
          {milestones.map((milestone) => (
            <StaggerItem key={milestone.title}>
              <article className="relative">
                {/* Timeline marker */}
                <span className="absolute -left-9.25 top-2 h-3 w-3 rounded-full border-2 border-accent bg-background sm:-left-13.25" />

                <div className="rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent/40 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-accent">
                      {milestone.period}
                    </span>

                    <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                      {milestone.type}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-foreground sm:text-2xl">
                    {milestone.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-muted">
                    {milestone.organization}
                  </p>

                  <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">
                    {milestone.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Education */}
        <Reveal direction="up" delay={0.25}>
          <div className="mt-12 rounded-2xl border border-border bg-surface p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Academic Background
            </p>

            <h3 className="mt-4 text-xl font-semibold text-foreground">
              Secondary Education
            </h3>

            <p className="mt-2 text-sm font-medium text-muted">
              O-Level Education
            </p>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
              I have completed my secondary O-Level education and am continuing
              to develop my technical knowledge through independent learning,
              practical projects, and online educational resources.
            </p>

            <div className="mt-6 border-t border-border pt-5">
              <h4 className="text-sm font-semibold text-foreground">
                Future Learning
              </h4>

              <p className="mt-2 text-sm leading-7 text-muted">
                Preparing to pursue online certifications and expand my
                knowledge across software development and emerging technologies.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
