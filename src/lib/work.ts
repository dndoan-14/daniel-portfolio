import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type CaseMeta = {
  title: string;
  slug: string;
  order: number;
  summary: string;
  heroMetric: string;
  role: string;
  timeline: string;
  team: string;
  domain: string;
  tags: string[];
  seo: { title: string; description: string };
};

const DIR = path.join(process.cwd(), "content", "work");

export function getCase(slug: string): { meta: CaseMeta; body: string } | null {
  const file = path.join(DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { meta: data as CaseMeta, body: content };
}

export function getAllCases(): CaseMeta[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => matter(fs.readFileSync(path.join(DIR, f), "utf8")).data as CaseMeta)
    .sort((a, b) => a.order - b.order);
}
