"use client";
import { useId, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { IconChevronDown } from "@tabler/icons-react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface CareerCardProps {
  logo?: string;
  company: string;
  position: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
  index: number;
}

function initials(company: string) {
  return company
    .replace(/^PT\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function CareerCard({ logo, company, position, type, period, description, highlights, index }: CareerCardProps) {
  const [open, setOpen] = useState(index === 0);
  const panelId = useId();

  return (
    <Reveal delay={Math.min(index, 4) * 0.05} className="relative pl-10 sm:pl-0">
      <div className="grid gap-3 sm:grid-cols-[180px_1fr] sm:gap-10">
        <div className="pt-3 text-sm text-muted-foreground">
          {period}
        </div>

        <div
          className={cn(
            "relative border-b border-border pb-8"
          )}
        >
          <span className="absolute -left-10 top-[18px] h-3 w-3 rounded-full border-2 border-background bg-brand ring-4 ring-muted sm:-left-[46px]" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="group w-full rounded-2xl text-left"
          >
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-border bg-white">
                {logo ? (
                  <Image src={logo} alt={`${company} logo`} width={40} height={40} className="h-9 w-9 object-contain" />
                ) : (
                  <span className="text-sm font-bold text-neutral-700">{initials(company)}</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold leading-snug">{position}</h3>
                <p className="text-sm text-muted-foreground">
                  {company}
                  {type && <span> · {type}</span>}
                </p>
              </div>
              <span
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:text-foreground",
                  open && "rotate-180 border-brand bg-brand text-brand-foreground"
                )}
                aria-hidden
              >
                <IconChevronDown size={16} />
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground sm:pl-16">{description}</p>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <ul className="space-y-3 pt-5 sm:pl-16">
                  {highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  );
}
