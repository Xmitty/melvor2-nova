// Reads a Nova guide (see README.md beside this file). No dependencies: Node, or a page with <script type="module">.
//
//   import { read, html } from "./reader.js";
//   const guide = read(text);                         // its head and its parts, as data
//   page.innerHTML = html(guide, { link: id => "/wiki/" + id });
//
// SPDX-License-Identifier: MIT

const LINK = /\*\*(?<b>.+?)\*\*|\[(?<name>[^\[\]]*)\]\((?<id>[^()\s]+)\)|\{(?<v>[^{}]+)\}/g;
const WEB = /!?\[([^\[\]]*)\]\((?:https?:|www\.|\/\/|javascript:|file:|data:)[^)]*\)|!\[([^\[\]]*)\]\([^)]*\)/gi;
const HEAD = ["title", "summary", "by", "help", "about", "with", "game"];

/** The newest version of the format this reads ("format: 1" in the head; none said: 1). */
export const FORMAT = 1;

/** A part's name in a link: "Levels That Change Things" is "levels-that-change-things". */
export function slug(title) {
  const s = title.toLowerCase().replace(/[^\p{L}\p{Nd}]+/gu, "-").replace(/^-+|-+$/g, "");
  return !s ? "part" : s.length > 60 ? s.slice(0, 60).replace(/^-+|-+$/g, "") : s;
}

/** A guide's text as { title, summary, by, …, parts: [{ title, slug, restsOn, lines: [{ kind, text, … }] }] }. Never throws on a text. */
export function read(text) {
  const lines = String(text).replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split("\n");
  const guide = {}, parts = [], slugs = new Set();
  let at = lines.findIndex(l => l.trim());
  if (at < 0) at = 0;
  if (lines[at].trim() === "---") {
    const end = lines.findIndex((l, i) => i > at && l.trim() === "---");
    for (let i = at + 1; i < end; i++) {
      const m = /^([a-z]+)\s*:\s*(.*)$/.exec(lines[i].trim());
      if (!m || !m[2]) continue;
      const value = m[2].trim().replace(/^"+|"+$/g, "");
      if (HEAD.includes(m[1])) guide[m[1]] = value;
      else if (m[1] === "place") guide.place = value.toLowerCase();
      else if (["order", "from", "format"].includes(m[1]) && /^-?\d+$/.test(value)) guide[m[1]] = Number(value);
    }
    at = end < 0 ? at + 1 : end + 1;
  }

  let part = { lines: [] }, open = null;   // the line of a guide that a plain line after it goes on with
  const close = () => { if (part.lines.length || part.title || part.restsOn) parts.push(part); };
  const add = (line, goesOn) => { part.lines.push(line); open = goesOn ? line : null; };
  const task = (words, number) => {
    const goal = /\s*\{goal\s+([^{}]+)\}\s*$/.exec(words);
    const line = { kind: "task", text: (goal ? words.slice(0, goal.index) : words).trim() };
    if (number) line.number = number;
    if (goal) line.goals = goal[1].split(",").map(g => g.trim()).filter(Boolean);
    add(line, false);
  };

  for (; at < lines.length; at++) {
    const raw = lines[at].trim();
    const line = raw.replace(/<!--.*?-->/g, "").replace(WEB, (_, a, b) => a ?? b ?? "").replace(/\bhttps?:\/\/\S+/gi, "").replace(/<\/?[a-zA-Z][^<>]*>/g, "").trim();
    if (raw && !line) continue;                       // only HTML or a web address: as if it wasn't there
    if (!line) { open = null; continue; }
    let m;
    if (line.startsWith("## ")) {
      close();
      let name = slug(line.slice(3).trim());
      while (slugs.has(name)) name += "-2";
      slugs.add(name);
      part = { title: line.slice(3).trim(), slug: name, lines: [] };
      open = null;
    } else if (line.startsWith("# ")) guide.title ??= line.slice(2).trim();
    else if (line.startsWith("### ")) add({ kind: "text", text: `**${line.slice(4).trim()}**` }, false);
    else if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) open = null;
    else if ((m = /^\{rests on\s+([^{}]+)\}$/.exec(line))) (part.restsOn ??= []).push(...m[1].split(",").map(s => s.trim()).filter(Boolean));
    else if ((m = /^\{(levels|majors) of ([^{}]+?)(?:\s+from\s+(\d{1,3}))?\}$/.exec(line)))
      add(m[1] === "levels" ? { kind: "levels", of: m[2].trim(), from: Number(m[3] ?? 1) } : { kind: "majors", of: m[2].trim() }, false);
    else if ((m = /^[-*]\s+\{at\s+([^{}]+)\}\s*(.*)$/.exec(line))) add({ kind: "level", of: m[1].trim(), ...(m[2].trim() && { text: m[2].trim() }) }, true);
    else if ((m = /^[-*]\s+\{for\s+([^{}]+)\}\s*(.+)$/.exec(line))) add({ kind: "choice", of: m[1].trim(), text: m[2].trim() }, true);
    else if ((m = /^[-*]\s+\[[ xX]?\]\s*(.+)$/.exec(line))) task(m[1].trim());
    else if (line.startsWith("|") && line.endsWith("|") && line.length > 2) {
      const cells = line.slice(1, -1).split("|").map(c => c.trim());
      open = null;
      if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;
      const last = part.lines.at(-1);
      if (last?.kind === "table") last.rows.push(cells); else add({ kind: "table", rows: [cells] }, false);
    } else if (line.startsWith(">")) {
      const words = line.slice(1).trim();
      if (open?.kind === "note") open.text += " " + words; else add({ kind: "note", text: words }, true);
    } else if ((m = /^[-*•]\s+(.+)$/.exec(line))) add({ kind: "bullet", text: m[1] }, true);
    else if ((m = /^\d{1,3}[.)]\s+(.+)$/.exec(line))) {
      const number = (part.lines.at(-1)?.number ?? 0) + 1, box = /^\[[ xX]?\]\s*(.+)$/.exec(m[1]);
      if (box) task(box[1], number); else add({ kind: "number", text: m[1], number }, true);
    } else if (open) open.text = open.text ? open.text + " " + line : line;
    else add({ kind: "text", text: line }, true);
  }
  close();
  return { ...guide, parts };
}

/** A line's words in pieces: { text, bold } plain, { text, bold, id } a link, { value, bold } a number read from the game. */
export function pieces(text, bold = false) {
  const out = [];
  let at = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > at) out.push({ text: text.slice(at, m.index), bold });
    at = m.index + m[0].length;
    if (m.groups.b !== undefined) out.push(...pieces(m.groups.b, true));
    else if (m.groups.v !== undefined) out.push({ value: m.groups.v, bold });
    else out.push({ text: m.groups.name || m.groups.id, bold, id: m.groups.id });
  }
  if (at < text.length) out.push({ text: text.slice(at), bold });
  return out;
}

const escape = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/**
 * A guide as plain HTML, to style as you like. Everything a guide says is escaped.
 * link(id): the address of a thing; null: its name without a link. value(asked): a number from the game ("Coal in DawnsteelBar"); null: "?".
 * level(of, about): the level a row opens at; null: it's left out. list(line): the rows of {levels of …} and {majors of …}; null: a line that names it.
 */
export function html(guide, { link = () => null, value = () => null, level = () => null, list = () => null } = {}) {
  const words = text => pieces(text ?? "").map(p => {
    const url = p.id === undefined ? null : link(p.id);
    const inner = p.value !== undefined ? escape(value(p.value) ?? "?") : url && /^(https?:|\/(?!\/)|#|\.)/i.test(url) ? `<a href="${escape(url)}">${escape(p.text)}</a>` : escape(p.text);
    return p.bold ? `<strong>${inner}</strong>` : inner;
  }).join("");
  const item = l => l.kind === "task" ? `<input type="checkbox" disabled> ${words(l.text)}`
    : l.kind === "level" ? ((n = level(l.of, guide.about)) => (n == null ? "" : `<b>${escape(n)}</b> `) + words(l.text))()
    : l.kind === "choice" ? `<b>${escape(l.of)}</b> ${words(l.text)}` : words(l.text);
  const out = [];
  if (guide.title) out.push(`<h1>${escape(guide.title)}</h1>`);
  if (guide.summary) out.push(`<p>${escape(guide.summary)}</p>`);
  for (const part of guide.parts) {
    if (part.title) out.push(`<h2 id="${escape(part.slug)}">${escape(part.title)}</h2>`);
    let open = "";
    for (const l of part.lines) {
      const tag = l.number ? "ol" : ["bullet", "task", "level", "choice"].includes(l.kind) ? "ul" : "", key = tag && `${tag} class="${l.kind}"`;
      if (key !== open) { if (open) out.push(`</${open.slice(0, 2)}>`); if (key) out.push(`<${key}>`); open = key; }
      if (tag) out.push(`<li>${item(l)}</li>`);
      else if (l.kind === "text") out.push(`<p>${words(l.text)}</p>`);
      else if (l.kind === "note") out.push(`<blockquote>${words(l.text)}</blockquote>`);
      else if (l.kind === "table") out.push("<table>" + l.rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${words(c)}</td>` : `<th>${words(c)}</th>`).join("")}</tr>`).join("") + "</table>");
      else out.push(`<ul class="${l.kind}">${(list(l) ?? [l.kind === "levels" ? `Everything that opens in ${l.of}` : `The major nodes of ${l.of}`]).map(r => `<li>${words(r)}</li>`).join("")}</ul>`);
    }
    if (open) out.push(`</${open.slice(0, 2)}>`);
  }
  return out.join("\n");
}
