import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import Article from "@/components/blog/Article";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return {};
  return { title: `${post.title} — Matrix Intelligence PBC`, description: post.description };
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  const back = <Link href="/blog" className="post-back">All writing</Link>;
  const title = post.title.replace(/(\w)'(\w)/g, "$1’$2");
  const dek = post.description && <p className="post-dek">{post.description}</p>;
  const meta = (
    <p className="post-meta">
      {post.author && (
        <span>
          By {post.authorUrl ? <a href={post.authorUrl} target="_blank" rel="noopener noreferrer">{post.author}</a> : post.author}
        </span>
      )}
      {post.date && (
        <span>
          {post.firstPublished ? "Revised" : "Published"} {formatDate(post.date)}
          {post.firstPublished && <>, first published {formatDate(post.firstPublished)}</>}
        </span>
      )}
      <span>{post.minutes} min read</span>
    </p>
  );

  return (
    <article className="post">
      {post.hero ? (
        <header className="post-hero">
          <div className="post-hero-frame">
            <Image className="post-hero-img" src={encodeURI(post.hero)} alt="" fill preload sizes="100vw" />
            <div className="post-hero-in">
              <div className="post-hero-title">
                {back}
                <h1>{title}</h1>
              </div>
              <div className="post-hero-box">
                {dek}
                {meta}
              </div>
            </div>
          </div>
        </header>
      ) : (
        <header className="post-head wrap">
          <div className="post-head-in">
            {back}
            <h1>{title}</h1>
            {dek}
            {meta}
          </div>
        </header>
      )}
      <div className="wrap pb-[clamp(80px,10vw,140px)]">
        <Article content={post.content} notes={post.notes} subs={post.subs} toc={post.toc} />
        <div className="mt-16 max-w-[640px] border-t border-rule pt-8">
          <Link href="/blog" className="btn btn-line">Back to all writing</Link>
        </div>
      </div>
    </article>
  );
}
