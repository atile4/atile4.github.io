/* eslint-disable @next/next/no-img-element */
export function Logo({ src }: { src: string }) {
  return (
    <span className="logo">
      <img src={src} alt="" />
    </span>
  );
}

export function EntryHead({
  title,
  sub,
  when,
  logo,
}: {
  title: string;
  sub?: string;
  when?: string;
  logo?: string;
}) {
  return (
    <div className={logo ? "entry-head" : "entry-head no-logo"}>
      {logo && <Logo src={logo} />}
      <div>
        <h3>{title}</h3>
        {sub && <div className="sub">{sub}</div>}
      </div>
      {when && <span className="when">{when}</span>}
    </div>
  );
}

// Tiny renderer for **bold**, *italic*, and [links](https://example.com) in the about text.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g)
        .map((p, i) => {
          if (p.startsWith("**")) {
            return <b key={i}>{p.slice(2, -2)}</b>;
          }
          if (p.startsWith("*")) {
            return <i key={i}>{p.slice(1, -1)}</i>;
          }

          const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (link) {
            const [, label, href] = link;
            const external = /^https?:\/\//i.test(href);
            return (
              <a
                key={i}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {label}
              </a>
            );
          }

          return p;
        })}
    </>
  );
}
