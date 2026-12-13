import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { getAllInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights",
  description: "Short notes from NIS. Sample posts are labelled until real writing is ready.",
  path: "/insights",
});

export default function InsightsPage() {
  const posts = getAllInsights();
  return (
    <Section tone="cream" className="py-14 md:py-20">
      <Container>
        <p className="eyebrow text-pine-700">Insights</p>
        <h1 className="type-hero mt-4 max-w-[12ch]">Notes, written plainly.</h1>
        <ul className="mt-12">
          {posts.map((post) => (
            <li key={post.slug} className="border-t border-line py-7">
              {post.sample ? <p className="text-sm text-text-600">Sample</p> : null}
              <Link href={`/insights/${post.slug}`}>
                <h2 className="type-card mt-2">{post.title}</h2>
              </Link>
              <p className="mt-2 max-w-[62ch] text-text-600">{post.description}</p>
              <p className="mt-2 text-sm text-text-600">{post.date}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
