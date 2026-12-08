import Image from "next/image";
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
    status: "In Progress",
    image: "/projects/youtube-clone.png",
    imageAlt: "YouTube Clone showing its video grid and navigation interface",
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
    image: "/projects/number-quest.png",
    imageAlt:
      "Number Quest game homepage with its play, statistics, and settings options",
  },
  {
    number: "03",
    title: "Business Website Template",
    category: "Website Development",
    description:
      "A polished, adaptable business website template featuring editable sample content and a refined design that businesses can customize with their own branding and information.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/keithgraham-dev/Business-website-template",
    status: "Completed",
    image: "/projects/business-website-template.png",
    imageAlt: "Graham Studios Business Website Template homepage",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="overflow-x-clip px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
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
              <article className="group flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_40px_rgba(16,185,129,0.07)] sm:p-6">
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

                {/* Actual project screenshot */}
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-background">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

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
                  <span>View source code</span>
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
