import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import Stagger, { StaggerItem } from "@/components/ui/Stagger";

import {
  Code2,
  MonitorSmartphone,
  PanelsTopLeft,
  WandSparkles,
  ArrowUpRight,
  BrainCircuit,
} from "lucide-react";
const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Building functional, visually appealing websites for individuals and businesses, with a focus on clear layouts and practical user experiences.",
    features: [
      "Business website templates",
      "Personal websites",
      "Landing pages",
    ],
    icon: Code2,
  },
  {
    number: "02",
    title: "Responsive Web Design",
    description:
      "Creating adaptable website layouts that provide a consistent and accessible experience across desktop, tablet, and mobile devices.",
    features: [
      "Mobile-friendly layouts",
      "Flexible interfaces",
      "Responsive styling",
    ],
    icon: MonitorSmartphone,
  },
  {
    number: "03",
    title: "Frontend Development",
    description:
      "Building website interfaces with HTML, CSS, and JavaScript, focusing on structure, presentation, interactivity, and usability.",
    features: [
      "HTML structure",
      "CSS styling",
      "JavaScript interactions",
    ],
    icon: PanelsTopLeft,
  },
  {
    number: "04",
    title: "Website Improvements",
    description:
      "Refining existing website interfaces through visual updates, layout adjustments, responsive improvements, and frontend enhancements.",
    features: [
      "UI refinements",
      "Layout improvements",
      "Visual consistency",
    ],
    icon: WandSparkles,
  },
  {
    number: "05",
    title: "AI-Assisted Development",
    description:
      "Applying AI-powered development tools to support coding, debugging, research, and problem-solving while improving development efficiency.",
    features: [
      "AI-assisted coding",
      "Debugging support",
      "Development workflow optimization",
    ],
    icon: BrainCircuit,
  },
];

export default function Services() {
  return (
    <section id="services" className="overflow-x-clip px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal direction="up">
          <div className="mb-14 max-w-3xl sm:mb-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent sm:text-sm">
              What I can do
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              My <span className="text-accent">Services.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Practical web development solutions focused on functionality,
              usability, and thoughtful design.
            </p>
          </div>
        </Reveal>

        {/* Services grid */}
        <Stagger
          delay={0.1}
          staggerDelay={0.12}
          className="grid gap-6 md:grid-cols-2 lg:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <StaggerItem key={service.number}>
                <article className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_40px_rgba(16,185,129,0.07)] sm:p-9">
                  {/* Decorative accent */}
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent/5 blur-2xl transition-colors group-hover:bg-accent/10" />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                        <Icon size={23} strokeWidth={1.7} />
                      </div>

                      <span className="font-mono text-2xl font-semibold text-accent/50">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-semibold text-foreground sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                      {service.description}
                    </p>

                    <div className="my-7 h-px bg-border" />

                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-accent">
                      What&apos;s included
                    </p>

                    <ul className="grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-3 text-sm text-muted"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Call to action */}
        <Reveal direction="up" delay={0.25}>
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-accent/20 bg-surface p-8 text-center sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Let&apos;s work together
              </p>

              <h3 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
                Have a project in mind?
              </h3>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
                Let&apos;s discuss your idea and explore how we can bring it to
                life.
              </p>

              <Link
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-background transition-all duration-200 hover:brightness-110"
              >
                Start a Conversation
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
