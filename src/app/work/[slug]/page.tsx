import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Header, Footer } from "@/components/chrome";
import { mdxComponents, Thumb } from "@/components/mdx";
import { getAllCases, getCase } from "@/lib/work";
import { thumbs } from "@/lib/site";

export function generateStaticParams() {
  return getAllCases().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return { title: c.meta.seo.title, description: c.meta.seo.description, openGraph: { title: c.meta.seo.title, description: c.meta.seo.description } };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const { meta, body } = c;
  const all = getAllCases();
  const next = all[(all.findIndex((x) => x.slug === slug) + 1) % all.length];

  return (
    <>
      <Header current="work" />
      <main>
        <section className="container case-hero">
          <Link href="/" className="text-link" style={{ fontSize: 14 }}>← All work</Link>
          <p className="eyebrow">{meta.heroMetric}</p>
          <h1 className="page-title" style={{ maxWidth: 880 }}>{meta.title}</h1>
          <p className="lead">{meta.summary}</p>
          <dl className="case-meta">
            <div><dt>Role</dt><dd>{meta.role}</dd></div>
            <div><dt>Timeline</dt><dd>{meta.timeline}</dd></div>
            <div><dt>Team</dt><dd>{meta.team}</dd></div>
            <div><dt>Domain</dt><dd>{meta.domain}</dd></div>
          </dl>
        </section>

        <div className="container">
          <Thumb layers={thumbs[slug] ?? []} ratio="16 / 9" className="case-hero-media" />
          <article className="prose">
            <MDXRemote source={body} components={mdxComponents} options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          </article>
          <nav className="case-nav" aria-label="Case studies">
            <Link href="/" className="text-link">← All work</Link>
            <Link href={`/work/${next.slug}`} className="next">
              <span className="eyebrow">Next case</span>
              <span>{next.title} →</span>
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
