"use client";

import Link from "next/link";
import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { slugify } from "@/lib/slug";
import { NoteRef } from "./notes";
import { SubPostTeaser } from "./SubPost";
import { Figure } from "./figures";

type Hast = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: Hast[] };

function hastText(n: Hast): string {
  return n.type === "text" ? n.value ?? "" : (n.children ?? []).map(hastText).join("");
}

function reactText(children: ReactNode): string {
  return Children.toArray(children)
    .map((c) => (typeof c === "string" || typeof c === "number" ? String(c) : isValidElement<{ children?: ReactNode }>(c) ? reactText(c.props.children) : ""))
    .join("");
}

const components: Components = {
  a({ href = "", children }) {
    if (href.startsWith("#note-")) return <NoteRef id={href.slice(6)}>{children}</NoteRef>;
    if (/^https?:\/\//.test(href)) return <a href={href} className="ext" target="_blank" rel="noopener noreferrer">{children}</a>;
    if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
    return <a href={href}>{children}</a>;
  },
  /* An image shows its alt text as the caption and opens full size. */
  img({ src, alt }) {
    if (typeof src !== "string") return null;
    return (
      <span className="pimg">
        <a href={src} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt ?? ""} loading="lazy" />
        </a>
        {alt && <span className="pimg-c">{alt}</span>}
      </span>
    );
  },
  h2({ children }) {
    return <h2 id={slugify(reactText(children))}>{children}</h2>;
  },
  /* ```figure <id>``` places an interactive figure; ```aside``` places a boxed aside written in markdown;
     ```sub``` places a highlighted paragraph (id on the first line) that opens a sub-post in the side panel. */
  pre({ node, children }) {
    const code = (node as Hast | undefined)?.children?.[0];
    if (code?.tagName === "code") {
      const cls = (code.properties?.className as string[] | undefined) ?? [];
      const text = hastText(code).trim();
      if (cls.includes("language-figure")) return <Figure id={text} />;
      if (cls.includes("language-sub")) {
        const [id, ...rest] = text.split("\n");
        return <SubPostTeaser id={id.trim()}><Markdown content={rest.join("\n").trim()} /></SubPostTeaser>;
      }
      if (cls.includes("language-aside")) return <aside className="post-aside"><Markdown content={text} /></aside>;
    }
    return <pre>{children}</pre>;
  },
};

/* Sub-posts share section names ("Sources", "Bottom line"), so only the main post gets heading ids. */
const withoutIds: Components = { ...components, h2: ({ children }) => <h2>{children}</h2> };

const rehypePlugins: NonNullable<Parameters<typeof ReactMarkdown>[0]["rehypePlugins"]> = [[rehypeHighlight, { plainText: ["figure", "aside", "sub"] }]];

export default function Markdown({ content, headingIds = true }: { content: string; headingIds?: boolean }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={rehypePlugins} components={headingIds ? components : withoutIds}>
      {content}
    </ReactMarkdown>
  );
}
