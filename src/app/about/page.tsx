import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";

export const metadata: Metadata = {
  title: "About — Daniel Doan",
  description: "Product Design Manager and Growth PM in Ho Chi Minh City: how I think about product, how I lead teams, and my experience.",
};

const principles = [
  { t: "Start from problems, not features", p: "I understand user behavior and business constraints before jumping into solutions.", e: "At Macaw, users came back every day but never planned their day. Before designing anything, I interviewed them and found three different reasons." },
  { t: "Design is decision making", p: "Every screen reflects trade-offs. I make them explicit.", e: "We accepted a 3pp drop in activation to gain 13pp in D1 adoption, and I defended it to our founder with cohort data, not opinion." },
  { t: "Systems over screens", p: "I design flows, structures and shared foundations, not just UI.", e: "Our design system serves four platforms: iOS, web, watchOS and a Chrome Extension." },
  { t: "Outcome over output", p: "Good design is not what we ship, but what it changes.", e: "Every two weeks I report product metrics and release impact to our founder, so each release is judged by what it changed." },
];

const lead = [
  { t: "Shared foundations", p: "I built our design system in two phases: our own Atomic library first, then a customized Ant Design shared by designers and developers. Anyone can propose a component; I approve, and one person maintains it." },
  { t: "One way of working", p: "Web and iOS designers used to work in different ways. I set one workflow and a design review before every handoff, then classified every bug each sprint. Handoff errors dropped by 70%." },
  { t: "People who grow", p: "I set the hiring criteria, review portfolios and interview. I've hired four designers. Day to day I run design reviews and 1:1 feedback; three designers I mentored grew from junior to senior." },
];

const xp = [
  { d: "Sep 2022 – Present", t: "Growth Product Manager · Macaw-Worklab", p: "Lead growth for a B2C productivity app (iOS, watchOS, web, Chrome Extension) with a 10–15 person cross-functional team, while still managing the 3–4 person design team.", b: ["D1 adoption 5% → 18% in 4 weeks by redesigning onboarding, then to 43.4% over further iterations.", "Activation (first task completed after planning, day 0) 44% → 65%; time to value −20%.", "D7 retention reached 23% (internal tracking) about a month after launching a 7-day challenge.", "Launched the iOS and watchOS apps: 2,000+ downloads in the first 2 months."] },
  { d: "Sep 2016 – Sep 2022", t: "Product Design Manager · Macaw-Worklab", p: "Led UX/UI across web and mobile with a 3–4 person design team. Presented research and design direction to the founder every 1–2 weeks.", b: ["Built a design system in two phases, used across 4 platforms; handoff errors −70%.", "Delivered 100% on time across 15+ sprints; launched the web app and Chrome Extension.", "Designed Yolo Chat from 0 to 1, leading 2 UI designers; mentored 3 designers from junior to senior."] },
  { d: "Sep 2014 – Sep 2016", t: "Lead UI/UX · FPT Telecom", p: "Led a 12–15 person team of 5 designers plus marketing and sales.", b: ["Designed FPT Play journeys (OTT, millions of users): subscription onboarding, content discovery and retention.", "Led research and design for FPT Remote and Hi-FPT from the concept stage."] },
  { d: "2010 – 2014", t: "Earlier", p: "UI/UX Designer & BA, Newstead Technologies Vietnam (2014) · Graphic Designer, Digital Xpress Vietnam (2010–2014)", b: [] },
];

export default function About() {
  return (
    <>
      <Header current="about" />
      <main>
        <section className="container about-intro">
          <h1 className="page-title">Hi, I&apos;m Daniel.</h1>
          <div className="body">
            <p>I&apos;m a Product Design Manager and Growth PM based in Ho Chi Minh City.</p>
            <p>I&apos;ve spent 8+ years leading product design teams, and the last 4+ years also owning growth as a PM at Macaw, a B2C productivity app on iOS, watchOS, web and Chrome Extension. Before that, I led UI/UX at FPT Telecom, designing for an OTT platform with millions of users.</p>
            <p>My focus is behavior: finding out why users skip the one action that makes a product valuable, then fixing it with research, data and design. And building the teams and systems that keep doing it.</p>
          </div>
        </section>

        <section className="container section">
          <h2>How I think about product</h2>
          <div className="cols-2">
            {principles.map((x) => (
              <div key={x.t}>
                <h3 className="h3">{x.t}</h3>
                <p className="plain" style={{ marginBottom: 12 }}>{x.p}</p>
                <p className="plain muted">{x.e}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container section">
          <h2>How I lead</h2>
          <div className="cols-3">
            {lead.map((x) => (
              <div key={x.t} className="ruled"><h3 className="h3">{x.t}</h3><p className="plain">{x.p}</p></div>
            ))}
          </div>
        </section>

        <section className="container section cols-2" style={{ gap: "32px 64px" }}>
          <h2 style={{ marginBottom: 0 }}>How I use AI</h2>
          <ul className="list-clean">
            <li><strong>Prototyping:</strong> wireframes and quick prototypes with Figma Make and Claude Design.</li>
            <li><strong>Research synthesis:</strong> raw interview notes into insights, job stories and journeys.</li>
            <li><strong>Data:</strong> reading Mixpanel reports to find what changed and why.</li>
            <li><strong>Handoff and QA:</strong> component specs, UAT checklists and release processes.</li>
            <li><strong>Building:</strong> Kowabowa, a goal-tracking app I led with a team of 4, built with Claude Code and Supabase, and this portfolio. <a className="text-link" href="https://kowabowa-demo.vercel.app" target="_blank" rel="noopener">Open demo ↗</a></li>
          </ul>
        </section>

        <section className="container section">
          <h2 style={{ marginBottom: 32 }}>Experience</h2>
          <div>
            {xp.map((x) => (
              <div key={x.t} className="xp-row">
                <p className="plain muted" style={{ fontSize: 14 }}>{x.d}</p>
                <div>
                  <h3 className="h3" style={{ marginBottom: 4 }}>{x.t}</h3>
                  <p className="plain">{x.p}</p>
                  {x.b.length ? <ul>{x.b.map((b) => <li key={b}>{b}</li>)}</ul> : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="container section cols-2" style={{ borderTop: 0 }}>
          <div>
            <h2 style={{ marginBottom: 24 }}>Skills &amp; tools</h2>
            <dl className="list-clean plain">
              {[
                ["Product", "Discovery, PRDs, backlog and sprints (Jira), UAT, basic ASO"],
                ["Research & data", "User interviews, in-app surveys (Survicate), funnel and cohort analysis (Mixpanel, Amplitude), basic SQL"],
                ["Design & systems", "Design systems (Atomic Design, Ant Design), interaction design, information architecture, WCAG"],
                ["Leadership", "Hiring, design reviews, 1:1 feedback, mentoring, stakeholder management"],
                ["AI", "Claude Code, Claude Design, Figma Make"],
              ].map(([k, v]) => (
                <div key={k}><dt className="strong">{k}</dt><dd style={{ margin: "4px 0 0" }}>{v}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h2 style={{ marginBottom: 24 }}>Education &amp; certificates</h2>
            <ul className="list-clean">
              <li><span className="strong">Iterating Product With AI</span> — Breaking into Product Management · 2026</li>
              <li><span className="strong">Breaking into Product Management</span> — Batch 15 · 2026</li>
              <li><span className="strong">Foundations of User Experience (UX) Design</span> — Google · 2021</li>
              <li><span className="strong">Advanced UI/UX Fundamentals</span> — Eggcademy · 2019</li>
              <li><span className="strong">Advanced Diploma of Multimedia</span> — FPT Arena · 2008–2010</li>
              <li><span className="strong">Associate Degree in Foreign Economic Relations</span> — Hoa Sen University · 2004–2007</li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
