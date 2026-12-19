"use client";
import { useEffect, useState } from "react";

const top = [["about", "About"], ["experience", "Experience"], ["projects", "Projects"]];
const side = [["top", "Intro"], ...top];

export default function Header() {
  const [away, setAway] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setAway(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "intro" ? "top" : e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["intro", "about", "experience", "projects"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <>
      <header className={`topbar${away ? " away" : ""}`}>
        <nav>{top.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      </header>
      <nav className={`side${away ? " in" : ""}`} aria-label="Sections">
        {side.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : undefined}>{label}</a>
        ))}
      </nav>
    </>
  );
}
