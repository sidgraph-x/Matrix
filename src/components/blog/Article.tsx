"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { BlogNote, SubPost, TocItem } from "@/lib/blog";
import Markdown from "./Markdown";
import { NotesProvider, type NotesApi } from "./notes";
import { SubPostProvider, type SubPostApi } from "./SubPost";
import ChallengeFigure from "./ChallengeFigure";
import { MiniFigure } from "./figures";

const OPEN_DELAY = 90;
const CLOSE_DELAY = 350;
/* A whole page opens on this hover, so wait for intent before it does. */
const SUB_OPEN_DELAY = 260;
const WIDE = "(min-width: 1080px)";
/* Keep the card clear of the sticky navbar (72px) and the viewport's bottom edge. */
const TOP_CLEAR = 88;
const BOTTOM_CLEAR = 16;
/* The card's title line sits this far above the term's centre line. */
const TITLE_OFFSET = 30;

type Active = { id: string; el: HTMLElement; pinned: boolean };

function onScreen(id: string): boolean {
  const r = document.getElementById(id)?.getBoundingClientRect();
  return !!r && r.bottom > TOP_CLEAR && r.top < window.innerHeight;
}

function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function NoteBody({ note, pinned, onClose }: { note: BlogNote; pinned: boolean; onClose(): void }) {
  return (
    <>
      <div className="ncard-top">
        {note.tag && <span className="ntag">{note.tag}</span>}
        {pinned && (
          <button type="button" className="nclose" onClick={onClose} aria-label="Close note">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        )}
      </div>
      <p className="ncard-t">{note.title}</p>
      <div className="ncard-b">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.body}</ReactMarkdown>
      </div>
      {note.figure && <MiniFigure id={note.figure} />}
      {note.source && <p className="ncard-s">Source: {note.source}</p>}
    </>
  );
}

function Toc({ items, current }: { items: TocItem[]; current: string | null }) {
  return (
    <nav className="toc" aria-label="Sections">
      <p className="toc-h">In this piece</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={current === i.id ? "location" : undefined}>{i.title}</a>
          </li>
        ))}
      </ol>
      <p className="toc-hint">Hover an underlined term to open its note here. Click to keep it open.</p>
    </nav>
  );
}

export default function Article({ content, notes, subs = [], toc }: { content: string; notes: Record<string, BlogNote>; subs?: SubPost[]; toc: TocItem[] }) {
  const wide = useMedia(WIDE);
  const [active, setActiveState] = useState<Active | null>(null);
  const [section, setSection] = useState<string | null>(null);
  const activeRef = useRef<Active | null>(null);
  const timers = useRef<{ open?: number; close?: number }>({});
  /* Set while Esc hands focus back to the term, so that focus does not reopen the note. */
  const refocusing = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const proseRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const leaderRef = useRef<HTMLDivElement>(null);

  /* The sub-post panel: closed (null), previewed by hover, or kept open (pinned). */
  const [sub, setSubState] = useState<{ id: string; pinned: boolean } | null>(null);
  const subRef = useRef<{ id: string; pinned: boolean } | null>(null);
  const subTimers = useRef<{ open?: number; close?: number }>({});

  const setSub = useCallback((s: { id: string; pinned: boolean } | null) => {
    window.clearTimeout(subTimers.current.open);
    window.clearTimeout(subTimers.current.close);
    subRef.current = s;
    setSubState(s);
  }, []);

  const setActive = useCallback((a: Active | null) => {
    activeRef.current = a;
    setActiveState(a);
  }, []);

  const clearTimers = () => {
    window.clearTimeout(timers.current.open);
    window.clearTimeout(timers.current.close);
  };

  const close = useCallback(() => {
    window.clearTimeout(timers.current.open);
    window.clearTimeout(timers.current.close);
    setActive(null);
  }, [setActive]);

  const api: NotesApi = useMemo(
    () => ({
      activeId: active?.id ?? null,
      has: (id) => id in notes,
      enter(id, el) {
        clearTimers();
        const cur = activeRef.current;
        if (cur?.pinned) return;
        if (subRef.current && !subRef.current.pinned) setSub(null);
        if (cur) setActive({ id, el, pinned: false });
        else timers.current.open = window.setTimeout(() => setActive({ id, el, pinned: false }), OPEN_DELAY);
      },
      leave() {
        window.clearTimeout(timers.current.open);
        if (activeRef.current?.pinned) return;
        timers.current.close = window.setTimeout(() => setActive(null), CLOSE_DELAY);
      },
      hold() {
        window.clearTimeout(timers.current.close);
      },
      toggle(id, el) {
        clearTimers();
        const cur = activeRef.current;
        if (cur?.id === id && cur.pinned) setActive(null);
        else setActive({ id, el, pinned: true });
      },
      preview(id, el) {
        if (refocusing.current) return;
        if (subRef.current && !subRef.current.pinned) setSub(null);
        clearTimers();
        setActive({ id, el, pinned: false });
      },
    }),
    [active?.id, notes, setActive, setSub],
  );

  const subApi: SubPostApi = useMemo(
    () => ({
      openId: sub?.id ?? null,
      get: (id) => subs.find((s) => s.id === id),
      enter(id) {
        window.clearTimeout(subTimers.current.close);
        window.clearTimeout(subTimers.current.open);
        if (activeRef.current?.pinned) return;
        /* A panel kept open on screen stays; one left behind elsewhere on the page gives way. */
        const cur = subRef.current;
        if (cur?.id === id || (cur?.pinned && onScreen(`sub-${cur.id}`))) return;
        subTimers.current.open = window.setTimeout(() => {
          close();
          setSub({ id, pinned: false });
        }, SUB_OPEN_DELAY);
      },
      leave() {
        window.clearTimeout(subTimers.current.open);
        if (!subRef.current || subRef.current.pinned) return;
        subTimers.current.close = window.setTimeout(() => setSub(null), CLOSE_DELAY);
      },
      toggle(id) {
        const cur = subRef.current;
        close();
        setSub(cur?.id === id && cur.pinned ? null : { id, pinned: true });
      },
    }),
    [sub?.id, subs, close, setSub],
  );

  const holdSub = () => window.clearTimeout(subTimers.current.close);
  const pinSub = () => {
    if (subRef.current && !subRef.current.pinned) setSub({ ...subRef.current, pinned: true });
  };
  const closeSub = useCallback(() => {
    const id = subRef.current?.id;
    setSub(null);
    if (id) rootRef.current?.querySelector<HTMLElement>(`[data-sub="${id}"] .subt-b`)?.focus({ preventScroll: true });
  }, [setSub]);

  useEffect(() => {
    if (!sub) return;
    /* Capture, so this runs before an open note's own Esc: that one closes first. */
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !activeRef.current && closeSub();
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [sub, closeSub]);

  /* Place the panel level with its paragraph. It is positioned in the page, so it scrolls with the paragraph. */
  const openSub = sub?.id ?? null;
  const [subInView, setSubInView] = useState(false);
  useLayoutEffect(() => {
    if (!openSub) return;
    const root = rootRef.current;
    const teaser = root?.querySelector<HTMLElement>(`[data-sub="${openSub}"]`);
    const panel = document.getElementById(`sub-${openSub}`);
    if (!root || !teaser || !panel) return;
    const place = () => {
      panel.style.setProperty("--sub-top", `${teaser.getBoundingClientRect().top - root.getBoundingClientRect().top}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(root);
    /* the rail index steps aside only while the panel is on screen */
    const io = new IntersectionObserver(([e]) => setSubInView(e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" });
    io.observe(panel);
    return () => {
      ro.disconnect();
      io.disconnect();
      setSubInView(false);
    };
  }, [openSub, wide]);

  /* A kept-open panel takes keyboard focus, so it can be scrolled straight away. */
  const pinnedSub = sub?.pinned ? sub.id : null;
  useEffect(() => {
    if (pinnedSub) document.getElementById(`sub-${pinnedSub}`)?.focus({ preventScroll: true });
  }, [pinnedSub]);

  useEffect(() => () => {
    window.clearTimeout(subTimers.current.open);
    window.clearTimeout(subTimers.current.close);
  }, []);

  /* Esc closes; a pointer press outside a term or the note closes a pinned note. */
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const el = activeRef.current?.el;
      close();
      refocusing.current = true;
      el?.focus();
      refocusing.current = false;
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || t.closest(".nref, #note-card")) return;
      if (activeRef.current?.pinned) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active, close]);

  useEffect(() => () => clearTimers(), []);

  /* Place the card level with the term, kept inside the viewport, and draw the leader across the gutter. */
  useLayoutEffect(() => {
    if (!active || !wide) return;
    const place = () => {
      const root = rootRef.current, card = cardRef.current, leader = leaderRef.current, prose = proseRef.current, rail = railRef.current;
      if (!root || !card || !leader || !prose || !rail) return;
      const R = root.getBoundingClientRect();
      const r = active.el.getClientRects()[0] ?? active.el.getBoundingClientRect();
      const line = r.top + r.height / 2 - R.top;
      const h = card.offsetHeight;
      const minTop = TOP_CLEAR - R.top;
      const maxTop = window.innerHeight - BOTTOM_CLEAR - R.top - h;
      let top = line - TITLE_OFFSET;
      if (top > maxTop) top = maxTop;
      if (top < minTop) top = minTop;
      top = Math.max(0, Math.min(top, line - 12));
      card.style.top = `${top}px`;
      const x0 = prose.getBoundingClientRect().right - R.left;
      const x1 = rail.getBoundingClientRect().left - R.left;
      leader.style.top = `${line}px`;
      leader.style.left = `${x0 + 8}px`;
      leader.style.width = `${Math.max(0, x1 - x0 - 8)}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    if (rootRef.current) ro.observe(rootRef.current);
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [active, wide]);

  /* Track the section in view for the rail index. */
  useEffect(() => {
    const heads = proseRef.current?.querySelectorAll<HTMLElement>("h2[id]");
    if (!heads?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(e.target.id);
      },
      { rootMargin: "-15% 0px -75% 0px" },
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [content]);

  const note = active ? notes[active.id] : null;
  const hasRail = toc.length > 0 || Object.keys(notes).length > 0;

  return (
    <NotesProvider value={api}>
      <div ref={rootRef} className={`post-grid${hasRail ? " has-rail" : ""}${wide && (active || subInView) ? " note-open" : ""}`}>
        <div ref={proseRef} className="post-prose">
          <SubPostProvider value={subApi}>
            <Markdown content={content} />
          </SubPostProvider>
        </div>
        {hasRail && (
          <div ref={railRef} className="post-rail">
            {toc.length > 0 && <Toc items={toc} current={section} />}
          </div>
        )}
        {wide && (
          <>
            <div ref={leaderRef} className="nleader" hidden={!note} aria-hidden="true" />
            <aside
              id="note-card"
              ref={cardRef}
              className="ncard"
              hidden={!note}
              aria-live="polite"
              aria-label={note ? `Note: ${note.title}` : undefined}
              onPointerEnter={api.hold}
              onPointerLeave={(e) => e.pointerType === "mouse" && api.leave()}
              onFocus={api.hold}
              onBlur={api.leave}
            >
              {note && <NoteBody note={note} pinned={!!active?.pinned} onClose={close} />}
            </aside>
          </>
        )}
        {subs.map((s) => {
          const open = sub?.id === s.id;
          return (
            <aside
              key={s.id}
              id={`sub-${s.id}`}
              className="subp"
              data-open={open || undefined}
              inert={!open}
              tabIndex={-1}
              aria-label={s.title}
              onPointerEnter={holdSub}
              onPointerLeave={(e) => e.pointerType === "mouse" && subApi.leave()}
              onPointerDown={pinSub}
            >
              <div className="subp-bar">
                <span>{sub?.pinned || !open ? `${s.minutes} min read` : "Click to keep open"}</span>
                <button type="button" className="nclose" onClick={closeSub} aria-label="Close">
                  <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.4" /></svg>
                </button>
              </div>
              <div className="subp-in">
                <p className="subp-t">{s.title}</p>
                {s.description && <p className="subp-d">{s.description}</p>}
                {s.challenge && <ChallengeFigure challenge={s.challenge} live={open} />}
                <div className="post-prose">
                  <Markdown content={s.content} headingIds={false} />
                </div>
              </div>
            </aside>
          );
        })}
      </div>
      {!wide && note && (
        <div className="nsheet-wrap">
          <div className="nsheet-backdrop" onClick={close} aria-hidden="true" />
          <aside id="note-card" className="nsheet" role="dialog" aria-label={`Note: ${note.title}`}>
            <NoteBody note={note} pinned onClose={close} />
          </aside>
        </div>
      )}
    </NotesProvider>
  );
}
