import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { slugify } from "./slug";
import { PROBLEMS } from "./challenges";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

/* Everything after this line in a post is note definitions, not prose. */
const NOTES_MARKER = "<!-- notes -->";
const WORDS_PER_MINUTE = 230;

export type NoteTag = "Reported" | "Derived" | "Projection" | "Definition" | "Correction";

export interface BlogNote {
  id: string;
  title: string;
  tag?: NoteTag;
  source?: string;
  figure?: string;
  body: string;
}

export interface TocItem {
  id: string;
  title: string;
}

/* A longer piece from content/blog/sub that opens beside the post (```sub in the markdown). */
export interface SubPostChallenge {
  id: string;
  slug: string;
  title: string;
}

export interface SubPost {
  id: string;
  title: string;
  description: string;
  content: string;
  minutes: number;
  /* The open problem it belongs to (`challenge: C4`): its live figure heads the panel, and the paragraph links to its page. */
  challenge?: SubPostChallenge;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  firstPublished?: string;
  author: string;
  authorUrl?: string;
  description: string;
  tags: string[];
  image?: string;
  /* Picture behind the title, as a path under public/. Posts without one get the plain header. */
  hero?: string;
  content: string;
  notes: Record<string, BlogNote>;
  subs: SubPost[];
  toc: TocItem[];
  minutes: number;
}

/* A note block:
     ## note: some-id
     tag: Reported
     title: Card title
     source: Where it comes from

     Markdown body…
   Metadata lines run until the first blank line; the rest is the body. */
export function parseNotes(raw: string): Record<string, BlogNote> {
  const notes: Record<string, BlogNote> = {};
  for (const block of raw.split(/^## note:\s*/m).slice(1)) {
    const lines = block.split("\n");
    const id = lines.shift()!.trim();
    const meta: Record<string, string> = {};
    while (lines.length && lines[0].trim() !== "") {
      const m = lines.shift()!.match(/^(\w+):\s*(.*)$/);
      if (m) meta[m[1]] = m[2].trim();
    }
    notes[id] = {
      id,
      title: meta.title || id,
      tag: meta.tag as NoteTag | undefined,
      source: meta.source,
      figure: meta.figure,
      body: lines.join("\n").trim(),
    };
  }
  return notes;
}

function buildToc(content: string): TocItem[] {
  const out: TocItem[] = [];
  let inFence = false;
  for (const line of content.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const m = line.match(/^## (.+)$/);
    if (m) out.push({ id: slugify(m[1]), title: m[1].trim() });
  }
  return out;
}

function countWords(content: string): number {
  return content.replace(/```[\s\S]*?```/g, " ").replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter(Boolean).length;
}

function warnMissingNotes(slug: string, content: string, notes: Record<string, BlogNote>) {
  if (process.env.NODE_ENV === "production") return;
  const missing = [...content.matchAll(/\]\(#note-([\w-]+)\)/g)].map((m) => m[1]).filter((id) => !notes[id]);
  if (missing.length) console.warn(`[blog] ${slug}: no note defined for ${[...new Set(missing)].join(", ")}`);
}

function readSubPosts(slug: string, content: string): SubPost[] {
  const ids = [...content.matchAll(/^```sub\n([\w-]+)/gm)].map((m) => m[1]);
  return [...new Set(ids)].flatMap((id) => {
    const file = path.join(BLOG_DIR, "sub", `${id}.md`);
    if (!fs.existsSync(file)) {
      console.warn(`[blog] ${slug}: no sub-post content/blog/sub/${id}.md`);
      return [];
    }
    const { data, content: body } = matter(fs.readFileSync(file, "utf-8"));
    const p = data.challenge ? PROBLEMS.find((x) => x.id === String(data.challenge)) : undefined;
    if (data.challenge && !p) console.warn(`[blog] ${id}: unknown challenge "${data.challenge}"`);
    const challenge = p && { id: p.id, slug: p.slug, title: p.title };
    return [{ id, challenge, title: data.title || id, description: data.description || "", content: body, minutes: Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE)) }];
  });
}

function readPost(slug: string, filePath: string): BlogPost {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content: body } = matter(raw);
  const cut = body.indexOf(NOTES_MARKER);
  const content = cut === -1 ? body : body.slice(0, cut);
  const notes = cut === -1 ? {} : parseNotes(body.slice(cut + NOTES_MARKER.length));
  warnMissingNotes(slug, content, notes);

  return {
    slug,
    title: data.title || "Untitled",
    date: data.date ? String(data.date) : "",
    firstPublished: data.first_published ? String(data.first_published) : undefined,
    author: data.author || "",
    authorUrl: data.author_url || undefined,
    description: data.description || "",
    tags: data.tags || [],
    image: data.image || undefined,
    hero: data.hero || undefined,
    content,
    notes,
    subs: readSubPosts(slug, content),
    toc: buildToc(content),
    minutes: Math.max(1, Math.round(countWords(content) / WORDS_PER_MINUTE)),
  };
}

const isPostFile = (f: string) => !f.startsWith("_") && (f.endsWith(".md") || f.endsWith(".mdx"));

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter(isPostFile)
    .map((file) => readPost(file.replace(/\.mdx?$/, ""), path.join(BLOG_DIR, file)))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = [".md", ".mdx"].map((ext) => path.join(BLOG_DIR, slug + ext)).find((p) => fs.existsSync(p));
  return filePath ? readPost(slug, filePath) : null;
}
