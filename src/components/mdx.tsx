/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import type { ThumbLayer } from "@/lib/site";

export function Thumb({ layers, className = "", ratio = "1 / 1" }: { layers: ThumbLayer[]; className?: string; ratio?: string }) {
  return (
    <div className={`thumb ${className}`} style={{ aspectRatio: ratio }}>
      {layers.map((l) => (
        <img key={l.src} src={l.src} alt={l.alt ?? ""} loading="lazy" style={{ left: l.left, top: l.top, width: l.width }} />
      ))}
    </div>
  );
}

export function TLDR({ problem, role, results }: { problem: string; role: string; results: string[] }) {
  return (
    <div className="tldr wide">
      <div><p className="eyebrow">Problem</p><p>{problem}</p></div>
      <div><p className="eyebrow">My role</p><p>{role}</p></div>
      <div><p className="eyebrow">Results</p><ul>{results.map((r) => <li key={r}>{r}</li>)}</ul></div>
    </div>
  );
}

type Step = { label: string; value: string; rate?: string };
export function Funnel({ steps }: { steps: Step[] }) {
  const nums = steps.map((s) => parseFloat(s.value));
  const isPct = steps.every((s) => s.value.trim().endsWith("%"));
  const max = isPct ? 100 : Math.max(...nums);
  return (
    <div className="funnel" role="img" aria-label={steps.map((s) => `${s.label}: ${s.value}`).join(", ")}>
      {steps.map((s, i) => (
        <div key={s.label} className={`funnel-row${i === steps.length - 1 ? " last" : ""}`}>
          <span className="muted">{s.label}</span>
          <span className="funnel-bar"><span style={{ width: `${Math.max(2, (nums[i] / max) * 100)}%` }} /></span>
          <span className="funnel-val">{s.value}{s.rate ? <small>{s.rate}</small> : null}</span>
        </div>
      ))}
    </div>
  );
}

export function Metrics({ items }: { items: { value: string; label: string; delta?: string }[] }) {
  return (
    <div className="metrics">
      {items.map((m, i) => (
        <div key={m.label}>
          <div className={`metric${i === 0 ? " accent" : ""}`}>{m.value}</div>
          <p className="metric-label">{m.label}{m.delta ? <> · <strong>{m.delta}</strong></> : null}</p>
        </div>
      ))}
    </div>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return <div className="callout">{children}</div>;
}

/** Images from the old site. cols = how many images per row; wide = span the label column too. */
export function Gallery({ images, caption, cols, wide = true }: { images: string[]; caption?: string; cols?: number; wide?: boolean }) {
  const n = cols ?? Math.min(images.length, 4);
  const single = images.length === 1;
  return (
    <figure className={`figure${wide ? " wide" : ""}`}>
      <div className={`gallery${single ? " single" : ""}`} style={single ? undefined : { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {images.map((src, i) => <img key={src} src={src} alt={caption ? `${caption} (${i + 1})` : ""} loading="lazy" />)}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function PrototypeEmbed({ src, caption }: { src: string; caption?: string }) {
  return (
    <figure className="figure wide">
      <div className="embed"><iframe src={src} title={caption ?? "Figma prototype"} loading="lazy" allowFullScreen /></div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export const mdxComponents = {
  TLDR, Funnel, Metrics, Callout, Gallery, PrototypeEmbed,
  table: (p: React.ComponentProps<"table">) => <div className="table-wrap"><table {...p} /></div>,
};
