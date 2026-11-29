"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import type { BlogNote } from "@/lib/blog";

export type { BlogNote };

export interface NotesApi {
  activeId: string | null;
  has(id: string): boolean;
  /* pointer hovers a term (mouse only) */
  enter(id: string, el: HTMLElement): void;
  /* pointer or focus leaves a term or the card */
  leave(): void;
  /* pointer or focus enters the card */
  hold(): void;
  /* click or tap on a term: pin it, or close it if it is already pinned */
  toggle(id: string, el: HTMLElement): void;
  /* keyboard focus on a term previews it */
  preview(id: string, el: HTMLElement): void;
}

const Ctx = createContext<NotesApi | null>(null);
export const NotesProvider = Ctx.Provider;

export function useNotes(): NotesApi | null {
  return useContext(Ctx);
}

/* An underlined term that opens a note. A span rather than a <button>, because browsers do not
   break a button across lines and long terms would leave gaps in the text. Without a matching note it renders as plain text. */
export function NoteRef({ id, children }: { id: string; children: ReactNode }) {
  const api = useNotes();
  const ref = useRef<HTMLSpanElement>(null);
  if (!api || !api.has(id)) return <span>{children}</span>;
  const active = api.activeId === id;
  return (
    <span
      ref={ref}
      role="button"
      tabIndex={0}
      className="nref"
      data-note={id}
      aria-expanded={active}
      aria-controls="note-card"
      onPointerEnter={(e) => e.pointerType === "mouse" && api.enter(id, e.currentTarget)}
      onPointerLeave={(e) => e.pointerType === "mouse" && api.leave()}
      onClick={(e) => api.toggle(id, e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        api.toggle(id, e.currentTarget);
      }}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && api.preview(id, e.currentTarget)}
      onBlur={() => api.leave()}
    >
      {children}
    </span>
  );
}
