import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container, Prose } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { getInsight, getInsightSlugs } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/insights/${slug}`,
  });
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  return (
    <Section tone="cream" className="py-14 md:py-20">
      <Container>
        {post.sample ? <p className="eyebrow text-pine-700">Sample</p> : null}
        <h1 className="type-hero mt-4 max-w-[16ch]">{post.title}</h1>
        <p className="mt-4 text-text-600">{post.date}</p>
        <Prose className="mt-8 space-y-4 text-text-600 [&_strong]:text-text-900">
          <MDXRemote source={post.content} />
        </Prose>
      </Container>
    </Section>
  );
}
