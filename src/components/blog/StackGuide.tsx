import HeadingEmphasis from "@/components/redesign/HeadingEmphasis";
import { Children, cloneElement, isValidElement } from "react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { stackGuidePosts } from "@/data/stack-guides";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import PostDateline from "@/components/blog/PostDateline";
import BlogFaq from "@/components/blog/BlogFaq";
import RelatedPosts from "@/components/ui/RelatedPosts";
import s from "./StackGuide.module.css";

// 19 Nov 2026: guides can name their real author and a technical reviewer.
const AUTHORS: Record<string, { name: string; title: string; href: string; schemaId: string }> = {
  Hassan: { name: "Hassan Jamal", title: "Co-founder and Lead Engineer", href: "/about/hassan", schemaId: "https://www.pandacodegen.com/#/schema/person/hassan" },
  Imran: { name: "Imran Raza Ladhani", title: "Co-founder", href: "/about/imran", schemaId: "https://www.pandacodegen.com/#/schema/person/imran" },
};

function getPost(id: string) {
  const post = blogPosts.find(item => item.id === id);
  const guide = stackGuidePosts.find(item => item.id === id);
  if (!post || !guide) throw new Error(`Missing guide: ${id}`);
  return { ...post, published: guide.published, eyebrow: guide.eyebrow, metaTitle: guide.metaTitle, socialTitle: guide.socialTitle, reviewer: guide.reviewer };
}

const titleFocus: Record<string, string> = {
  "sanity-vs-wordpress": "Editor",
  "sanity-vs-supabase": "Both",
  "product-catalog-website-without-cart": "Quote Requests",
  "website-monthly-running-cost": "Under $50",
  "supabase-vercel-cost": "as You Grow",
  "class-registration-software-vs-custom-booking-system": "Training Schools",
  "quickbooks-api-integration": "Free Option",
  "how-training-schools-take-signups-and-payments": "No Way to Pay Online",
};

export function stackGuideMetadata(id: string): Metadata {
  const post = getPost(id);
  const path = `/blog/${id}`;
  return {
    title: post.metaTitle ?? post.title, description: post.excerpt, alternates: { canonical: path },
    openGraph: { title: post.socialTitle ?? post.title, description: post.excerpt, url: `https://www.pandacodegen.com${path}`, type: "article", publishedTime: post.published, modifiedTime: post.lastModified, authors: [AUTHORS[post.author]?.name ?? "Hassan Jamal"], images: [ogImageForPath(path)] },
    twitter: { card: "summary_large_image", title: post.socialTitle ?? post.title, description: post.excerpt },
  };
}

export default function StackGuide({ id, children }: { id: string; children: ReactNode }) {
  const post = getPost(id);
  const content = Children.map(children, child => isValidElement<{ children?: ReactNode }>(child) && child.type === "h2" && typeof child.props.children === "string"
    ? cloneElement(child, undefined, <HeadingEmphasis text={child.props.children} />) : child);
  const url = `https://www.pandacodegen.com/blog/${id}`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": `${url}#article`, headline: post.title, description: post.excerpt, datePublished: post.published, dateModified: post.lastModified, image: ogImageUrlForPath(`/blog/${id}`), mainEntityOfPage: url, inLanguage: "en-US", author: { "@type": "Person", "@id": (AUTHORS[post.author] ?? AUTHORS.Hassan).schemaId, name: (AUTHORS[post.author] ?? AUTHORS.Hassan).name, url: `https://www.pandacodegen.com${(AUTHORS[post.author] ?? AUTHORS.Hassan).href}` }, publisher: { "@id": "https://www.pandacodegen.com/#organization" } },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: (post.faqs ?? []).map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ...datasetSchemas(id),
  ] };
  return <main className={s.main}><article className={s.article}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <Breadcrumb items={postCrumbs(id, post.title)} />
    <header className={s.header}><p className={s.eyebrow}>{post.eyebrow}</p><h1><HeadingEmphasis text={post.title} phrase={titleFocus[id]} /></h1><p className={s.summary}>{post.excerpt}</p><p>By <Link href={(AUTHORS[post.author] ?? AUTHORS.Hassan).href}>{(AUTHORS[post.author] ?? AUTHORS.Hassan).name}</Link>, {(AUTHORS[post.author] ?? AUTHORS.Hassan).title}{post.reviewer && <><br />Reviewed by <Link href={AUTHORS[post.reviewer].href}>{AUTHORS[post.reviewer].name}</Link>, {AUTHORS[post.reviewer].title}</>}</p><PostDateline postId={id} published={post.published} /></header>
    <div className={s.body}>{content}</div>
    <BlogFaq faqs={post.faqs ?? []} />
    <TopicUpLink postId={id} />
    <RelatedPosts currentPostId={id} />
    <p className={s.disclosure}>PandaCodeGen offers website and application development. Recommendations here reflect our delivery approach; the proposal for your project defines its scope. <Link href="/editorial-policy">How we use evidence</Link>.</p>
  </article></main>;
}

export function GuideTable({ headers, rows, caption }: { headers: string[]; rows: ReactNode[][]; caption: string }) {
  return <div className={s.tableWrap} tabIndex={0} role="region" aria-label={caption}><table><caption>{caption}</caption><thead><tr>{headers.map(h => h ? <th key={h} scope="col">{h}</th> : <td key="corner" />)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
}
