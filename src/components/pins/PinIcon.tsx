"use client";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const COLS = 30;

/** Gambar pin kecil (2D) dari ikon garis. Pin di sekitar kursor membesar; kartu dengan data-pins ikut jadi area geraknya. */
export default function PinIcon({ icon, from, to, wide = 1, className }: { icon: React.ReactNode; from: string; to: string; wide?: number; className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null), src = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const c = cv.current!, g = c.getContext("2d")!, area = (c.closest("[data-pins]") as HTMLElement) ?? c;
    const d = [...src.current!.querySelectorAll("path")].map((p) => p.getAttribute("d")).join(" ");
    const cols = Math.round(COLS * wide), rows = COLS, k = 8, m = document.createElement("canvas"); m.width = cols * k; m.height = rows * k;
    const q = m.getContext("2d", { willReadFrequently: true })!, s = (22 * k) / 24; q.translate(m.width / 2 - 12 * s, m.height / 2 - 12 * s); q.scale(s, s); q.lineWidth = 2; q.lineCap = q.lineJoin = "round"; q.stroke(new Path2D(d));
    const px = q.getImageData(0, 0, m.width, m.height).data, n = cols * rows, on = new Float32Array(n), z = new Float32Array(n);
    for (let i = 0; i < n; i++) { let a = 0; const x = (i % cols) * k, y = Math.floor(i / cols) * k; for (let v = 0; v < k; v++) for (let u = 0; u < k; u++) a += px[((y + v) * m.width + x + u) * 4 + 3]; on[i] = Math.min(1, (a / (k * k * 255)) * 1.25); z[i] = on[i]; }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, w = 0, mx = -99, my = -99;
    const draw = () => {
      frame = 0; const gap = w / cols, base = getComputedStyle(c).color, fill = g.createLinearGradient(0, rows * gap * 0.15, 0, rows * gap * 0.85); fill.addColorStop(0, from); fill.addColorStop(1, to);
      let busy = false; g.clearRect(0, 0, w, rows * gap);
      for (let i = 0; i < n; i++) {
        const x = i % cols, y = Math.floor(i / cols), r = (x - mx) ** 2 + (y - my) ** 2, goal = Math.min(1.25, on[i] + (r < 60 ? 0.75 * Math.exp(-r / 9) : 0));
        if (still) z[i] = on[i]; else { z[i] += (goal - z[i]) * 0.2; if (Math.abs(goal - z[i]) > 0.004) busy = true; }
        const up = Math.min(1, z[i]), rad = gap * (0.13 + 0.31 * z[i]);
        g.globalAlpha = 0.22 * (1 - up); g.fillStyle = base; g.beginPath(); g.arc((x + 0.5) * gap, (y + 0.5) * gap, rad, 0, 7); g.fill();
        if (up > 0.03) { g.globalAlpha = up; g.fillStyle = fill; g.beginPath(); g.arc((x + 0.5) * gap, (y + 0.5) * gap, rad, 0, 7); g.fill(); }
      }
      if (busy) wake();
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const size = () => { w = c.clientWidth; if (!w) return; const r = Math.min(devicePixelRatio, 2); c.width = w * r; c.height = ((w * rows) / cols) * r; g.setTransform(r, 0, 0, r, 0, 0); wake(); };
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const b = c.getBoundingClientRect(); mx = ((e.clientX - b.left) / b.width) * cols - 0.5; my = ((e.clientY - b.top) / b.height) * rows - 0.5; wake(); }, out = () => { mx = my = -99; wake(); };
    const ro = new ResizeObserver(size); ro.observe(c);
    const theme = new MutationObserver(wake); theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    area.addEventListener("pointermove", move); area.addEventListener("pointerleave", out);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); theme.disconnect(); area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", out); };
  }, [from, to, wide]);

  return (
    <span aria-hidden className={cn("block", className)}>
      <span ref={src} hidden>{icon}</span>
      <canvas ref={cv} className="block w-full" style={{ aspectRatio: `${Math.round(COLS * wide)} / ${COLS}` }} />
    </span>
  );
}
