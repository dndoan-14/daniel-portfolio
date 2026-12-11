import Link from "next/link";
import { site } from "@/lib/site";

export function Social() {
  return (
    <div className="social">
      <a href={site.behance} aria-label="Behance" target="_blank" rel="noopener">Bē</a>
      <a href={site.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener">in</a>
    </div>
  );
}

export function Header({ current }: { current?: "work" | "about" }) {
  return (
    <header className="container site-header">
      <Link href="/" className="brand" aria-label="Daniel Doan, home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" width={40} height={40} />
        Daniel Doan
      </Link>
      <nav className="nav" aria-label="Main">
        <Link href="/" aria-current={current === "work" ? "page" : undefined}>Work</Link>
        <Link href="/about" aria-current={current === "about" ? "page" : undefined}>About</Link>
        <a href={site.resume} target="_blank" rel="noopener">Resume</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="container site-footer">
      <p className="plain" style={{ marginBottom: 16, color: "var(--ink)" }}>Let&apos;s build something great together!</p>
      <a className="big-email" href={`mailto:${site.email}`}>{site.email}</a>
      <div className="bottom">
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <a href={site.resume} target="_blank" rel="noopener">Resume</a>
        </nav>
        <Social />
      </div>
    </footer>
  );
}
