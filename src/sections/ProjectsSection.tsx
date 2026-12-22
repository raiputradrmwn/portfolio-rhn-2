import { IconActivity, IconApple, IconArrowUpRight, IconBook, IconUserPlus, IconWorld } from "@tabler/icons-react";
import PinIcon from "@/components/pins/PinIcon";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { projectList } from "@/lib/project-data";
import { cn } from "@/lib/utils";

// Gambar tiap proyek, dicocokkan dengan isinya.
const ART: Record<string, { icon: React.ReactNode; from: string; to: string }> = {
  "cps-study-group": { icon: <IconBook />, from: "#4f8df7", to: "#2f66e0" },
  "cps-website": { icon: <IconWorld />, from: "#2cc9a0", to: "#0e9f8a" },
  "cps-recruitment": { icon: <IconUserPlus />, from: "#a06bfa", to: "#7a45e6" },
  probox: { icon: <IconActivity />, from: "#fbc02d", to: "#f28c1b" },
  nutrisee: { icon: <IconApple />, from: "#fb7a5c", to: "#ea4b6a" },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
      <SectionHeading title="Projects" />
      <div className="grid gap-5 md:grid-cols-2">
        {projectList.map((p, i) => {
          const art = ART[p.id], lead = i === 0;
          return (
            <Reveal key={p.id} delay={(i % 2) * 0.08} className={cn(lead && "md:col-span-2")}>
              <article data-pins className={cn("flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card", lead && "md:grid md:grid-cols-2")}>
                {art && <PinIcon icon={art.icon} from={art.from} to={art.to} wide={lead ? 1.5 : 1.9} className={cn("bg-muted/50 px-4 py-3 text-foreground", lead && "md:flex md:items-center [&>canvas]:w-full")} />}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className={cn("font-semibold tracking-tight", lead ? "text-2xl" : "text-xl")}>{p.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.role}, {p.period}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{p.description}</p>
                  <p className="mb-6 mt-4 text-sm font-medium">{p.stack.join(", ")}</p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85">Live site <IconArrowUpRight size={15} /></a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted">Source <IconArrowUpRight size={15} /></a>}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
