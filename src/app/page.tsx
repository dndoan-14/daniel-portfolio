import Link from "next/link";
import { Header, Footer, Social } from "@/components/chrome";
import { Thumb } from "@/components/mdx";
import { getAllCases } from "@/lib/work";
import { thumbs, cardMeta } from "@/lib/site";

const proof = [
  { value: "5% → 43.4%", label: "D1 adoption at Macaw, across onboarding iterations", accent: true },
  { value: "44% → 65%", label: "Activation after MVP launch (first task completed after planning, day 0)" },
  { value: "−70%", label: "Design-to-dev handoff errors after rebuilding our design system" },
  { value: "3 designers", label: "Mentored from junior to senior" },
];

export default function Home() {
  const cases = getAllCases();
  return (
    <>
      <Header current="work" />
      <main>
        <section className="container hero">
          <h1>I lead design teams and grow products by changing how users behave.</h1>
          <p className="lead">— Product Design Manager &amp; Growth PM. 8+ years leading design teams, 4+ years owning growth. Based in Ho Chi Minh City.</p>
          <div className="social-row"><span className="dash" aria-hidden="true" /><Social /></div>
        </section>

        <section className="proof" aria-label="Key results">
          <div className="container">
            {proof.map((p) => (
              <div key={p.value}>
                <div className={`metric${p.accent ? " accent" : ""}`}>{p.value}</div>
                <p className="metric-label">{p.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="container work" aria-label="Selected work">
          <div className="work-grid">
            {cases.map((c) => (
              <Link key={c.slug} href={`/work/${c.slug}`} className="card">
                <Thumb layers={thumbs[c.slug] ?? []} />
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <p className="meta"><strong>{cardMeta[c.slug]?.metric}</strong> · {cardMeta[c.slug]?.line}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
