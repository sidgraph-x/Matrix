"""Convert a readable blog draft (==term==, Hover blocks, Figure blocks, Aside, Sub-post) into the site's post format.

Usage: python3 scripts/blog-from-readable.py <readable.md> <content/blog/post.md>

The existing post supplies the frontmatter and the note definitions. A Hover block whose title
matches an existing note reuses that note's id and mini figure and takes the draft's text; a new title becomes a
new note. Figure blocks are matched to figure ids by title. Prints anything it could not map.
"""
import re
import sys

FIGURES = {  # figure title (prefix) -> figure id in src/components/blog/figures
    "Data centres' share of electricity": "scales",
    "Two grids where the crunch": "binds",
    "When each layer of the stack": "stack",
    "Announced is not energised": "pipeline",
    "What waiting for the grid costs": "speed",
    "Scarcity, not electricity, sets the price": "gpuhour",
    "US data-centre load in 2030": "scenarios",
}

HOVER = re.compile(r"^> \*\*Hover: (.+?)\*\* · (?:\*(.+?)\* · tag: (\w+)|same note as .*\((.+?)\)\.?)\s*$")


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def parse_existing(post):
    front = post[: post.index("---", 3) + 3]
    notes_raw = post.split("<!-- notes -->", 1)[1]
    blocks = {}
    for b in re.split(r"^## note:\s*", notes_raw, flags=re.M)[1:]:
        nid = b.split("\n", 1)[0].strip()
        title = re.search(r"^title: (.*)$", b, re.M).group(1).strip()
        blocks[title] = (nid, "## note: " + b.rstrip() + "\n")
    return front, blocks


def plain(s):
    """Text without markdown emphasis, code marks, links' urls or line breaks, for comparing two versions of a note."""
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
    return re.sub(r"\s+", " ", re.sub(r"[*_`]", "", s)).strip()


def draft_parts(raw):
    """(body, source) of a Hover block in the draft."""
    source = next((l[len("Source: "):].strip().removesuffix(".") for l in raw if l.startswith("Source: ")), None)
    body = "\n".join(l for l in raw if not l.startswith("Source: ") and not l.startswith("*Mini chart")).strip()
    return body, source


def update_note(block, tag, raw):
    """Bring an existing note up to date with the draft, keeping its id, mini figure and any unchanged formatting."""
    body, source = draft_parts(raw)
    head, old_body = block.split("\n\n", 1)
    old_source = re.search(r"^source: (.*)$", head, re.M)
    if source and (not old_source or plain(old_source.group(1)) != plain(source)):
        head = re.sub(r"^source: .*$", lambda m: "source: " + source, head, flags=re.M) if old_source else head + "\nsource: " + source
    if tag:
        head = re.sub(r"^tag: .*$", "tag: " + tag, head, flags=re.M)
    if body and plain(body) != plain(old_body):
        old_body = body + "\n"
    return head + "\n\n" + old_body


def main(src, dst):
    text = open(src, encoding="utf-8").read()
    front, existing = parse_existing(open(dst, encoding="utf-8").read())

    # The italic line under the title is the dek; it becomes the frontmatter description.
    dek = re.search(r"^\*(?!\*)(.+)\*\s*$", text, re.M)
    if dek:
        front = re.sub(r'^description: ".*"$', 'description: "' + dek.group(1).replace('"', '\\"') + '"', front, flags=re.M)

    # Article body starts after the "How to read this file" block (second --- after it).
    lines = text.split("\n")
    start = [i for i, l in enumerate(lines) if l.strip() == "---"][1] + 1
    lines = lines[start:]

    term_id, used, new_notes, updates, problems = {}, [], {}, {}, []
    out, i, subs = [], 0, []
    had_subs = re.findall(r"^```sub\n(\S+)", open(dst, encoding="utf-8").read(), re.M)

    def note_id_for(title, tag=None, body=None):
        if title in existing:
            nid = existing[title][0]
            if body:
                updates[nid] = (tag, body)
        else:
            nid = slug(title)
            if nid not in new_notes:
                new_notes[nid] = (title, tag, body or [])
        if nid not in used:
            used.append(nid)
        return nid

    while i < len(lines):
        line = lines[i]
        m = HOVER.match(line)
        if m:  # a note definition or alias: record the mapping, drop it from the prose
            term, title, tag, alias_title = m.groups()
            body = []
            i += 1
            while i < len(lines) and lines[i].startswith(">") and not HOVER.match(lines[i]):
                body.append(lines[i][1:].strip())
                i += 1
            term_id[term] = note_id_for(title or alias_title, tag, body)
            continue
        if line.startswith("> **Figure"):
            title = re.match(r"> \*\*Figure \d+: (.+?)\*\*", line).group(1)
            fid = next((v for k, v in FIGURES.items() if title.startswith(k)), None)
            if not fid:
                problems.append(f"unknown figure: {title}")
            out += ["```figure", fid or "unknown", "```"]
            i += 1
            while i < len(lines) and lines[i].startswith(">"):
                i += 1
            continue
        if line.startswith("> ### Sub-post:"):  # highlighted paragraph that opens content/blog/sub/<id>.md
            block = [line.split("Sub-post:", 1)[1].strip(), ""]
            i += 1
            while i < len(lines) and lines[i].startswith(">"):
                block.append(lines[i][1:].lstrip(" "))
                i += 1
            subs.append(block[0])
            out += ["```sub", *block, "```"]
            continue
        if line.startswith("> ### Aside:"):
            block = ["### " + line.split("Aside:", 1)[1].strip()]
            i += 1
            while i < len(lines) and lines[i].startswith(">"):
                block.append(lines[i][1:].lstrip(" ") if lines[i] != ">" else "")
                i += 1
            out += ["```aside", *block, "```"]
            continue
        if line.strip() == "---":
            # keep only the rule before the closing sign-off
            if any(l.startswith("*Matrix is") for l in lines[i + 1 : i + 4]):
                out.append("---")
            i += 1
            continue
        if line.startswith("*Matrix is") and line.endswith("*"):
            line = line[1:-1]
        out.append(line)
        i += 1

    body = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"

    def link(m):
        term = m.group(1)
        if term not in term_id:
            problems.append(f"no hover note for term: {term}")
            return term
        return f"[{term}](#note-{term_id[term]})"

    body = re.sub(r"==(.+?)==", link, body)
    problems += [f"draft drops the sub-post paragraph: {s}" for s in had_subs if s not in subs]

    notes = []
    for nid in used:
        hit = next((blk for t, (i2, blk) in existing.items() if i2 == nid), None)
        if hit:
            if nid in updates:
                fresh = update_note(hit, *updates[nid])
                if fresh.strip() != hit.strip():
                    print(f"updated note: {nid}")
                hit = fresh
            notes.append(hit)
            continue
        title, tag, raw = new_notes[nid]
        text, source = draft_parts(raw)
        if any(l.startswith("*Mini chart") for l in raw):
            problems.append(f"new note '{title}' has a mini chart; add it to minis.tsx by hand")
        meta = [f"## note: {nid}", f"tag: {tag}", f"title: {title}"] + ([f"source: {source}"] if source else [])
        notes.append("\n".join(meta) + "\n\n" + text + "\n")

    open(dst, "w", encoding="utf-8").write(front + "\n\n" + body + "\n<!-- notes -->\n\n" + "\n".join(notes))
    print(f"notes: {len(used)} ({len(new_notes)} new: {', '.join(new_notes) or 'none'})")
    for p in problems:
        print("PROBLEM:", p)


if __name__ == "__main__":
    main(*sys.argv[1:3])
