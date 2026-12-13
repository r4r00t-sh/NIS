import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type InsightMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  sample: boolean;
};

const dir = path.join(process.cwd(), "src/content/insights");

export function getInsightSlugs() {
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getInsight(slug: string) {
  const file = path.join(dir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    sample: Boolean(data.sample),
    content,
  };
}

export function getAllInsights(): InsightMeta[] {
  return getInsightSlugs()
    .map((slug) => {
      const insight = getInsight(slug);
      if (!insight) return null;
      return {
        slug: insight.slug,
        title: insight.title,
        description: insight.description,
        date: insight.date,
        sample: insight.sample,
      };
    })
    .filter((item): item is InsightMeta => item !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}
