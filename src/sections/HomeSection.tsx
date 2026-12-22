"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IconArrowUpRight, IconDownload, IconMapPin } from "@tabler/icons-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import PinBoard from "@/components/pins/PinBoard";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const facts = [
  { label: "Focus", value: "Kubernetes, CI/CD, monitoring" },
  { label: "Built with", value: "Next.js, Go, PostgreSQL" },
  { label: "Studying", value: "M.Eng. Electrical Engineering, Telkom University" },
];

/**
 * Nama: huruf naik satu per satu saat load, lalu saat kursor lewat
 * huruf di sekitarnya terangkat seperti gelombang.
 */
function WaveLine({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const reduce = useReducedMotion();
  return (
    <span className={`block overflow-hidden whitespace-nowrap pb-[0.1em] ${className ?? ""}`} aria-hidden onMouseLeave={() => setHover(null)}>
      {text.split("").map((ch, i) => {
        const d = hover === null ? 99 : Math.abs(hover - i);
        const lift = reduce ? 0 : Math.max(0, 1 - d / 3) * -0.14;
        return (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.035 }}
            onMouseEnter={() => setHover(i)}
          >
            <motion.span
              className="inline-block"
              animate={{ y: `${lift}em` }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          </motion.span>
        );
      })}
    </span>
  );
}

export default function HomeSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-y-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-x-8">
        <div className="min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col items-start gap-1"
        >
          <p className="flex items-center gap-1.5 text-muted-foreground"><IconMapPin size={17} aria-hidden />{site.location}</p>
        </motion.div>

        <h1 className="mt-6 text-[clamp(3rem,13vw,5.75rem)] lg:text-[clamp(3.25rem,5.3vw,4.9rem)] font-bold leading-[0.92] tracking-[-0.045em]">
          <span className="sr-only">Raihan Putra Darmawan</span>
          <WaveLine text="Raihan Putra" delay={0.1} />
          <span className="flex items-end">
            <WaveLine text="Darmawan" delay={0.45} className="text-muted-foreground" />
            <motion.span
              aria-hidden
              className="mb-[0.12em] ml-[0.04em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-foreground"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.95 }}
            />
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
          className="mt-8"
        >
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground sm:text-xl">
              I&apos;ve built frontends in Next.js and backends in Go. These days I support production apps on Kubernetes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                View experience
                <IconArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={site.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                <IconDownload size={16} /> Download CV
              </a>
              <div className="flex items-center gap-1">
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  <FaLinkedin size={20} />
                </a>
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  <FaGithub size={20} />
                </a>
              </div>
            </div>
        </motion.div>
        </div>
        <PinBoard />
        <dl className="grid gap-x-8 border-t border-border pt-6 text-sm sm:grid-cols-3 lg:col-span-2">
            {facts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 1 + i * 0.08 }}
                className="py-2"
              >
                <dt className="text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </motion.div>
            ))}
          </dl>
      </div>

    </section>
  );
}
