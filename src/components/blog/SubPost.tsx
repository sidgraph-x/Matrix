"use client";

import Link from "next/link";
import { createContext, useContext, type ReactNode } from "react";
import type { SubPost } from "@/lib/blog";
import ChallengeAnimation from "./ChallengeAnimation";

export interface SubPostApi {
  openId: string | null;
  get(id: string): SubPost | undefined;
  enter(id: string): void;
  leave(): void;
  toggle(id: string): void;
}

const Ctx = createContext<SubPostApi | null>(null);
export const SubPostProvider = Ctx.Provider;

/* A highlighted paragraph that opens a whole sub-post in the panel on the right:
   hover previews it, a click anywhere on it (or the button) keeps it open. */
export function SubPostTeaser({ id, children }: { id: string; children: ReactNode }) {
  const api = useContext(Ctx);
  const post = api?.get(id);
  if (!api || !post) return <>{children}</>;
  const open = api.openId === id;
  return (
    <div
      className="subt"
      data-sub={id}
      data-open={open || undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && api.enter(id)}
      onPointerLeave={(e) => e.pointerType === "mouse" && api.leave()}
      onClick={() => window.getSelection()?.isCollapsed !== false && api.toggle(id)}
    >
      {children}
      {post.challenge && <ChallengeAnimation challenge={post.challenge} />}
      <div className="subt-acts">
        <button
          type="button"
          className="subt-b"
          aria-expanded={open}
          aria-controls={`sub-${id}`}
          onClick={(e) => {
            e.stopPropagation();
            api.toggle(id);
          }}
        >
          Read the full analysis
        </button>
        {post.challenge && (
          <Link className="subt-p" href={`/challenges/${post.challenge.slug}`} onClick={(e) => e.stopPropagation()}>
            <span>Open problem {post.challenge.id}: {post.challenge.title}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.5L11 7l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </Link>
        )}
      </div>
    </div>
  );
}
