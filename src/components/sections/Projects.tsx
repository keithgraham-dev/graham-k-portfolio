import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Stagger, { StaggerItem } from "@/components/ui/Stagger";

const projects = [
  {
    number: "01",
    title: "YouTube Clone",
    category: "Frontend Development",
    description:
      "A frontend recreation of YouTube featuring a responsive header, search bar, sidebar navigation, and video grid layout.",
    technologies: ["HTML", "CSS"],
    github: "https://github.com/keithgraham-dev/youtube-clone",
    status: "Completed",
    preview: "youtube",
  },
  {
    number: "02",
    title: "Number Quest",
    category: "Interactive Web Application",
    description:
      "An interactive number-guessing game featuring input validation, higher-or-lower feedback, attempt tracking, and restart functionality.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/keithgraham-dev/Number_Quest",
    status: "Completed",
    preview: "game",
  },
  {
    number: "03",
    title: "North Studios Website",
    category: "Website Development",
    description:
      "A website project for a creative studio, featuring Home, About, Services, and Contact pages. Currently a work in progress.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/keithgraham-dev/North-studios-website",
    status: "In Progress",
    preview: "studio",
  },
];

function ProjectPreview({ type }: { type: string }) {
  return (
    <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-xl border border-border bg-background p-5">
      <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

      {type === "youtube" && (
        <div className="relative w-full max-w-xs">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">
              YouTube <span className="text-accent">Clone</span>
            </span>
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 space-y-2">
              <div className="flex aspect-video items-center justify-center rounded-lg bg-surface">
                <span className="text-2xl text-accent">▶</span>
              </div>
              <div className="h-2 w-3/4 rounded-full bg-muted/30" />
              <div className="h-2 w-1/2 rounded-full bg-muted/20" />
            </div>

            <div className="space-y-2">
              <div className="aspect-video rounded-lg bg-accent/20" />
              <div className="aspect-video rounded-lg bg-surface" />
              <div className="aspect-video rounded-lg bg-accent/10" />
            </div>
          </div>
        </div>
      )}

      {type === "game" && (
        <div className="relative w-full max-w-xs rounded-xl border border-border bg-surface p-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Number Quest
          </p>
          <p className="mt-3 text-2xl font-bold text-foreground">
            Guess the Number
          </p>
          <div className="mx-auto mt-4 flex h-10 w-24 items-center justify-center rounded-lg border border-accent/40 bg-background font-mono text-lg text-accent">
            ?
          </div>
          <div className="mx-auto mt-3 h-2 w-28 rounded-full bg-muted/20" />
        </div>
      )}

      {type === "studio" && (
        <div className="relative w-full max-w-xs">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-sm font-bold tracking-wide text-foreground">
              NORTH STUDIOS
            </span>
            <div className="flex gap-1">
              <span className="h-1 w-4 rounded-full bg-accent" />
              <span className="h-1 w-4 rounded-full bg-muted/30" />
              <span className="h-1 w-4 rounded-full bg-muted/30" />
            </div>
          </div>
          <div className="py-5">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              Creative direction
            </p>
            <div className="mt-3 space-y-2">
              <div className="h-4 w-4/5 rounded-full bg-foreground/80" />
              <div className="h-4 w-3/5 rounded-full bg-foreground/50" />
            </div>
            <div className="mt-5 h-12 rounded-lg bg-accent/10" />
          </div>
        </div>
      )}

      <span className="absolute bottom-3 right-4 text-[10px] uppercase tracking-widest text-muted">
        Illustrative preview
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="overflow-x-clip px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal direction="up">
          <div className="mb-14 max-w-3xl sm:mb-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent sm:text-sm">
              Selected work
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Featured <span className="text-accent">Projects.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              A collection of projects showcasing my learning journey, practical
              experience, and growing development skills.
            </p>
          </div>
        </Reveal>

        {/* Project cards */}
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.map((project) => (
            <StaggerItem key={project.number}>
              <article
                key={project.number}
                className="group flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_40px_rgba(16,185,129,0.07)] sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-accent">
                    PROJECT / {project.number}
                  </span>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      project.status === "Completed"
                        ? "border-accent/30 bg-accent/10 text-accent"
                        : "border-amber-400/30 bg-amber-400/10 text-amber-300"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <ProjectPreview type={project.preview} />

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">
                  {project.category}
                </p>

                <h3 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* GitHub link */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center justify-between border-t border-border pt-5 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                >
                  <span className="inline-flex items-center gap-2">
                    View source code
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* GitHub profile */}
        <Reveal direction="up" delay={0.3}>
          <div className="mt-12 flex justify-center">
            <a
              href="https://github.com/keithgraham-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:border-accent hover:text-accent"
            >
              Explore My GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
