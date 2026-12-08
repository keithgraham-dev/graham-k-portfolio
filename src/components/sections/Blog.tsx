import Reveal from "@/components/ui/Reveal";
import Stagger, { StaggerItem } from "@/components/ui/Stagger";

const articles = [
  {
    number: "01",
    category: "Development Journey",
    title: "My Journey Into Software Engineering",
    description:
      "Documenting my self-taught journey, the challenges I've encountered, the resources I've explored, and how practical experience is shaping my growth as a developer.",
    status: "Coming Soon",
    readTime: "Personal Story",
  },
  {
    number: "02",
    category: "Frontend Development",
    title: "Lessons From Building Real Projects",
    description:
      "Sharing practical lessons from developing websites and interactive applications using HTML, CSS, and JavaScript, including challenges, improvements, and discoveries.",
    status: "Coming Soon",
    readTime: "Development",
  },
  {
    number: "03",
    category: "Emerging Technology",
    title: "Exploring What's Next in Technology",
    description:
      "Exploring artificial intelligence, cybersecurity, mobile development, and other technologies while documenting what I learn along the way.",
    status: "Coming Soon",
    readTime: "Technology",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal direction="up">
          <div className="mb-14 max-w-3xl sm:mb-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent sm:text-sm">
              Ideas and insights
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Blog & <span className="text-accent">Writing.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Sharing ideas, documenting my learning journey, and exploring the
              technologies shaping tomorrow.
            </p>
          </div>
        </Reveal>

        {/* Article cards */}
        <Stagger
          delay={0.1}
          staggerDelay={0.15}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {articles.map((article) => (
            <StaggerItem key={article.number}>
              <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_40px_rgba(16,185,129,0.07)] sm:p-8">
                {/* Top accent */}
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Card header */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-semibold text-accent/60 transition-colors group-hover:text-accent">
                    {article.number}
                  </span>

                  <span className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-medium text-accent">
                    {article.status}
                  </span>
                </div>

                {/* Article content */}
                <div className="mt-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                    {article.category}
                  </p>

                  <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                    {article.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    {article.description}
                  </p>
                </div>

                {/* Card footer */}
                <div className="mt-auto flex items-center justify-between border-t border-border pt-6">
                  <span className="text-xs font-medium text-muted">
                    {article.readTime}
                  </span>

                  <span className="text-xs font-semibold text-accent">
                    In preparation
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Closing message */}
        <Reveal direction="up" delay={0.25}>
          <div className="mt-12 rounded-2xl border border-border bg-surface/50 px-6 py-8 text-center sm:mt-14 sm:px-10">
            <p className="text-sm font-medium text-foreground">
              The journey of learning never stops.
            </p>

            <p className="mt-2 text-sm leading-7 text-muted">
              More ideas, experiences, and technical insights coming soon.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
