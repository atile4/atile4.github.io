"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const contents = [
  ["/#about", "About"],
  ["/#experience", "Experience"],
  ["/#projects", "Projects"],
];

export default function Header() {
  const pathname = usePathname();
  const [away, setAway] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setAway(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let io: IntersectionObserver | undefined;
    if (pathname === "/") {
      const observer = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
        { rootMargin: "-40% 0px -55% 0px" },
      );
      io = observer;
      contents.forEach(([href]) => {
        const id = href.split("#")[1];
        const el = id && document.getElementById(id);
        if (el) observer.observe(el);
      });
    } else {
      setActive(pathname);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href.startsWith("/#"))
      return pathname === "/" && active === href.slice(2);
    if (href === "/") return pathname === "/";
    return pathname === href;
  };

  return (
    <>
      <a
        className="profile-link"
        href={pathname === "/" ? "#top" : "/"}
        aria-label="Homepage"
      >
        <img src="/profile_icon.png" alt="" />
      </a>
      <header className={`topbar${away ? " away" : ""}`}>
        <nav>
          {contents.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <nav className={`side${away ? " in" : ""}`} aria-label="Sections">
        {contents.map(([href, label]) => (
          <a
            key={href}
            href={href}
            className={isActive(href) ? "on" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
