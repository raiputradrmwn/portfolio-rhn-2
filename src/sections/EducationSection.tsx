import { IconCertificate, IconSchool, IconTrophy, IconUsers } from "@tabler/icons-react";
import PinIcon from "@/components/pins/PinIcon";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { awards, certifications, education, organizations } from "@/lib/site";

function Row({ title, sub, period, detail }: { title: string; sub: string; period: string; detail?: string }) {
  return (
    <li className="border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="font-semibold">{title}</h4>
        <span className="text-sm text-muted-foreground">{period}</span>
      </div>
      <p className="text-sm text-muted-foreground">{sub}</p>
      {detail && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>}
    </li>
  );
}

export default function EducationSection() {
  const blocks = [
    {
      icon: <IconSchool />, from: "#4f8df7", to: "#2f66e0",
      title: "Education",
      rows: education.map((e) => ({ title: e.degree, sub: e.school, period: e.period, detail: e.detail })),
    },
    {
      icon: <IconTrophy />, from: "#fbc02d", to: "#f28c1b",
      title: "Awards",
      rows: awards.map((a) => ({ title: a.name, sub: a.issuer, period: a.period, detail: a.detail })),
    },
    {
      icon: <IconCertificate />, from: "#2cc9a0", to: "#0e9f8a",
      title: "Courses and certifications",
      rows: certifications.map((c) => ({ title: c.name, sub: c.issuer, period: c.period })),
    },
    {
      icon: <IconUsers />, from: "#a06bfa", to: "#7a45e6",
      title: "Organizations",
      rows: organizations.map((o) => ({ title: o.role, sub: o.name, period: o.period, detail: o.detail })),
    },
  ];

  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
      <SectionHeading title="Education" />
      <div className="grid gap-4 md:grid-cols-2">
        {blocks.map((b, i) => (
          <Reveal key={b.title} data-pins delay={i * 0.06} className="rounded-3xl border border-border bg-card p-6 sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold tracking-tight">{b.title}</h3>
              <PinIcon icon={b.icon} from={b.from} to={b.to} className="-mr-1 -mt-1 w-24 shrink-0 text-foreground" />
            </div>
            <ul>
              {b.rows.map((r) => (
                <Row key={r.title + r.period} {...r} />
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
