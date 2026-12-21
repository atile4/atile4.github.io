"use client";
import { useEffect, useRef } from "react";
import { languages, technologies, type Tool } from "@/data/tools";

function Row({ tools, dir }: { tools: Tool[]; dir: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const rail = el.firstElementChild as HTMLElement;
    const speed = 28;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let half = 0,
      pos = 0,
      paused = false,
      last = 0,
      raf = 0,
      dragging = false,
      sx = 0,
      sl = 0;
    let timer: number | undefined;

    const measure = () => {
      half = rail.scrollWidth / 2;
      if (dir < 0 && !pos) {
        pos = half;
        el.scrollLeft = half;
      }
    };
    const hold = (ms: number) => {
      paused = true;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!dragging) paused = false;
      }, ms);
    };
    const tick = (t: number) => {
      const dt = Math.min(t - last, 64) / 1000;
      last = t;
      if (!paused && !reduce) {
        pos += dir * speed * dt;
        if (pos >= half) pos -= half;
        if (pos <= 0) pos += half;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - pos) > 2) {
        if (el.scrollLeft >= half) el.scrollLeft -= half;
        else if (el.scrollLeft <= 0) el.scrollLeft += half;
        pos = el.scrollLeft;
      }
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      paused = true;
      sx = e.clientX;
      sl = el.scrollLeft;
      el.classList.add("drag");
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (dragging) el.scrollLeft = sl - (e.clientX - sx);
    };
    const end = () => {
      if (dragging) {
        dragging = false;
        el.classList.remove("drag");
        hold(1200);
      }
    };
    const enter = () => {
      paused = true;
    };
    const leave = () => {
      if (!dragging) hold(600);
    };
    const wheel = () => hold(1800);
    const touch = () => hold(2500);

    const events: [string, EventListener, AddEventListenerOptions?][] = [
      ["scroll", onScroll as EventListener, { passive: true }],
      ["wheel", wheel, { passive: true }],
      ["touchstart", touch, { passive: true }],
      ["mouseenter", enter],
      ["mouseleave", leave],
      ["pointerdown", down as EventListener],
      ["pointermove", move as EventListener],
      ["pointerup", end],
      ["pointercancel", end],
    ];
    events.forEach(([t, h, o]) => el.addEventListener(t, h, o));
    window.addEventListener("resize", measure);
    measure();
    raf = requestAnimationFrame((t) => {
      last = t;
      tick(t);
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      events.forEach(([t, h]) => el.removeEventListener(t, h));
      window.removeEventListener("resize", measure);
    };
  }, [dir]);

  return (
    <div className="track" ref={ref}>
      <div className="rail">
        {[...tools, ...tools].map((t, i) => (
          <span
            className="chip"
            key={i}
            aria-hidden={i >= tools.length || undefined}
          >
            <t.Icon size={22} color={t.color} aria-hidden /> {t.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ToolsMarquee() {
  return (
    <div className="tools" aria-label="Languages and technologies">
      <Row tools={languages} dir={1} />
      <Row tools={technologies} dir={-1} />
    </div>
  );
}
