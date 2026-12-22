"use client";
import { useEffect, useRef, useState } from "react";
import { IconBulb, IconCloud, IconCode, IconMoodSmile, IconWifi, IconWorld } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import type { Pins } from "./scene";

// Warna tiap gambar, dari atas ke bawah.
const ICONS = [
  { name: "Code", Icon: IconCode, from: "#4f8df7", to: "#2f66e0" },
  { name: "Globe", Icon: IconWorld, from: "#2cc9a0", to: "#0e9f8a" },
  { name: "Signal", Icon: IconWifi, from: "#a06bfa", to: "#7a45e6" },
  { name: "Cloud", Icon: IconCloud, from: "#4cc3f5", to: "#1f9be0" },
  { name: "Idea", Icon: IconBulb, from: "#fbc02d", to: "#f28c1b" },
  { name: "Smile", Icon: IconMoodSmile, from: "#fb7a5c", to: "#ea4b6a" },
];

/** Papan pin 3D: kursor mengangkat pin, klik atau pilih ikon mengganti gambar. Ganti sendiri pelan-pelan sampai disentuh. */
export default function PinBoard() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), row = useRef<HTMLDivElement>(null), api = useRef<Pins | null>(null);
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false), [pic, setPic] = useState(0), [auto, setAuto] = useState(true);

  useEffect(() => {
    let dead = false;
    const root = document.documentElement, isDark = () => root.classList.contains("dark"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) setAuto(false);
    Promise.all([import("./scene"), document.fonts.ready]).then(([{ createPins }]) => {
      if (dead || !cv.current || !box.current || !row.current) return;
      const paths = [...row.current.querySelectorAll("svg")].map((s) => [...s.querySelectorAll("path")].map((p) => p.getAttribute("d")).join(" "));
      api.current = createPins(cv.current, box.current, { dark: isDark(), still, font: getComputedStyle(document.body).fontFamily, icons: ICONS.map((x, i) => ({ d: paths[i], from: x.from, to: x.to })), onPick: (i) => { setAuto(false); setPic(i); } });
      setReady(true);
    }).catch((e) => { console.error(e); setFailed(true); });
    const theme = new MutationObserver(() => api.current?.setDark(isDark()));
    theme.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => { dead = true; theme.disconnect(); api.current?.dispose(); api.current = null; };
  }, []);

  useEffect(() => { api.current?.show(pic); }, [pic]);
  useEffect(() => {
    if (!auto || !ready) return;
    const t = setInterval(() => { if (!document.hidden && scrollY < innerHeight * 0.7) setPic((p) => (p + 1) % (ICONS.length + 1)); }, 4500);
    return () => clearInterval(t);
  }, [auto, ready]);

  if (failed) return null;
  return (
    <div className="min-w-0 xl:mr-[max(-7rem,calc(576px-50vw))]">
      <div ref={box} onPointerEnter={() => setAuto(false)} className={cn("aspect-[5/4] w-full transition-opacity duration-500", !ready && "opacity-0")}>
        <canvas ref={cv} aria-hidden className="block h-full w-full cursor-pointer touch-pan-y" />
      </div>
      <div ref={row} role="group" aria-label="Pictures on the pin board" className="mx-auto mt-3 flex w-fit max-w-full flex-wrap items-center justify-center">
        {ICONS.map(({ name, Icon, from }, i) => {
          const on = pic === i + 1;
          return (
            <button key={name} type="button" aria-label={name} aria-pressed={on} title={name} onClick={() => { setAuto(false); setPic(on && !auto ? 0 : i + 1); }}
              className={cn("grid h-11 w-10 place-items-center rounded-full transition-colors sm:w-11", !on && "text-muted-foreground hover:text-foreground")} style={on ? { color: from } : undefined}>
              <Icon size={22} stroke={1.75} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
