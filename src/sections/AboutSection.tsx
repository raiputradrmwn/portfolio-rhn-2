import { Reveal, SectionHeading } from "@/components/Reveal";

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
      <SectionHeading title="About" />
      <div className="grid gap-7 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-2xl font-medium leading-snug tracking-tight sm:text-4xl sm:leading-tight">I like knowing how an app behaves after it ships, not only how it&apos;s built.</p>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="text-lg leading-relaxed text-muted-foreground">I started with frontend work in React, Next.js and Tailwind CSS, then wrote backend services in Go with PostgreSQL. Lately I&apos;m more on the operations side: Kubernetes, Grafana, ArgoCD and GitLab CI/CD. I studied Telecommunication Engineering at Telkom University and I&apos;m now doing my Master&apos;s in Electrical Engineering there.</p>
        </Reveal>
      </div>
    </section>
  );
}
