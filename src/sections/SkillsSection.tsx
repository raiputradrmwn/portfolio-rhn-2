import { Reveal, SectionHeading } from "@/components/Reveal";

// Hanya skill yang ada di CV, dikelompokkan menurut pekerjaannya.
const groups = [
  { title: "Frontend", items: ["Next.js", "React.js", "Vue.js", "TypeScript", "JavaScript", "Tailwind CSS", "Shadcn UI", "Bootstrap", "HTML", "CSS"] },
  { title: "Backend", items: ["Go", "Node.js", "Express.js", "Laravel", "PostgreSQL", "MySQL", "Postman"] },
  { title: "Operations", items: ["Kubernetes", "Grafana", "ArgoCD", "GitLab CI/CD", "Linux", "Git"] },
  { title: "Mobile, devices and design", items: ["Kotlin", "ESP32", "Arduino", "Figma"] },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
      <SectionHeading title="Skills" />
      <dl>
        {groups.map((g) => (
          <Reveal key={g.title} className="grid gap-x-10 gap-y-2 border-b border-border py-6 first:pt-0 last:border-0 sm:grid-cols-[180px_1fr]">
            <dt className="text-muted-foreground sm:pt-1.5">{g.title}</dt>
            <dd className="text-xl font-medium leading-relaxed tracking-tight sm:text-2xl sm:leading-relaxed">{g.items.join(", ")}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
