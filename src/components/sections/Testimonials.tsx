import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal direction="up">
          <div className="mb-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Words from others
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Testimonials<span className="text-accent">.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              Meaningful professional relationships are built through
              collaboration, communication, and delivering quality work.
            </p>
          </div>
        </Reveal>

        {/* Empty testimonials state */}
        <Reveal direction="up" delay={0.2}>
          <div className="rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-16 text-center sm:px-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-accent/20 bg-accent/10">
              <span className="text-2xl text-accent">&quot;</span>
            </div>

            <h3 className="mt-7 text-xl font-semibold text-foreground">
              Testimonials Coming Soon
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
              As I continue building projects and collaborating with others,
              this space will feature genuine feedback and experiences from
              people I&apos;ve had the opportunity to work with.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
