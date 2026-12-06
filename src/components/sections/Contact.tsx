import Reveal from "@/components/ui/Reveal";
import Stagger, { StaggerItem } from "@/components/ui/Stagger";

const contactMethods = [
  {
    title: "Email",
    value: "grahamkeith288@gmail.com",
    href: "mailto:grahamkeith288@gmail.com",
    description: "For professional inquiries and opportunities.",
  },
  {
    title: "GitHub",
    value: "github.com/keithgraham-dev",
    href: "https://github.com/keithgraham-dev",
    description: "Explore my projects and development work.",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal direction="up">
          <div className="mb-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Get in touch
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s Build Something{" "}
              <span className="text-accent">Together.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              Have a project, opportunity, or idea you&apos;d like to discuss?
              I&apos;d be glad to hear from you. Let&apos;s connect and explore
              what&apos;s possible.
            </p>
          </div>
        </Reveal>

        {/* Contact message */}
        <Reveal direction="left" delay={0.1}>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            {/* Contact message */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground">
                Start a Conversation
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-8 text-muted">
                I&apos;m open to professional opportunities, freelance projects,
                collaborations, and meaningful conversations about technology
                and software development.
              </p>

              <a
                href="mailto:grahamkeith288@gmail.com?subject=Professional%20Inquiry"
                className="mt-9 inline-flex rounded-full bg-accent px-8 py-4 text-sm font-semibold text-background transition-all hover:brightness-110"
              >
                Send Me an Email
              </a>
            </div>

            {/* Contact methods */}
            <Stagger delay={0.15} staggerDelay={0.15} className="space-y-5">
              {contactMethods.map((method) => (
                <StaggerItem key={method.title}>
                  <a
                    href={method.href}
                    target={method.title === "GitHub" ? "_blank" : undefined}
                    rel={
                      method.title === "GitHub"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent/40"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-lg font-semibold text-foreground">
                        {method.title}
                      </h4>

                      <span className="text-xl text-accent">↗</span>
                    </div>

                    <p className="mt-3 break-all text-sm font-medium text-accent">
                      {method.value}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {method.description}
                    </p>
                  </a>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
