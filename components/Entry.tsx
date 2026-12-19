/* eslint-disable @next/next/no-img-element */
export function Logo({ name, src }: { name: string; src?: string }) {
  return <span className="logo">{src ? <img src={src} alt="" /> : name[0]}</span>;
}

export function EntryHead({ title, sub, when, logo, name }: { title: string; sub?: string; when?: string; logo?: string; name: string }) {
  return (
    <div className="entry-head">
      <Logo name={name} src={logo} />
      <div><h3>{title}</h3>{sub && <div className="sub">{sub}</div>}</div>
      {when && <span className="when">{when}</span>}
    </div>
  );
}

// Tiny renderer for **bold** and *italic* in the about text.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
        p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : p.startsWith("*") ? <i key={i}>{p.slice(1, -1)}</i> : p
      )}
    </>
  );
}
