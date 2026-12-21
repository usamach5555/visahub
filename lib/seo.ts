/**
 * seo.ts — keeps <title> and meta description inside the lengths Google
 * displays in results (titles ≈ 60 chars, descriptions ≈ 155 chars), without
 * cutting words in half.
 */
const BRAND_SUFFIX = " | VisaProcessInfo";
export const TITLE_MAX = 60;
export const DESC_MAX = 155;

const MIN_TITLE = 38;
const TRAILING_STOPWORDS = /\s+(a|an|the|or|and|to|for|of|in|on|with|vs|by|at|from|through|into|your)$/i;

function wordTrim(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  let out = cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:&—–-]+$/, "");
  while (TRAILING_STOPWORDS.test(out)) out = out.replace(TRAILING_STOPWORDS, "");
  return out;
}

/** Returns a full <title> (brand suffix kept only when it fits). */
export function fitTitle(title: string, max = TITLE_MAX): string {
  const t = title.trim();
  if (t.length <= max) return t;
  // Drop the brand suffix first (the site name is already shown by Google).
  const core = t.endsWith(BRAND_SUFFIX) ? t.slice(0, -BRAND_SUFFIX.length) : t;
  if (core.length <= max) return core;
  // Split into [text, separator, text, separator, ...] and drop trailing
  // clauses (" — x", ": x", ", x", " and x") until it fits.
  const tokens = core.split(/(\s[—–]\s|:\s|,\s|\sand\s|\sor\s)/);
  while (tokens.length > 1) {
    tokens.pop(); // separator
    tokens.pop() === undefined; // trailing clause
    const candidate = tokens.join("").replace(/[\s,;:&—–-]+$/, "");
    if (candidate.length <= max && candidate.length >= MIN_TITLE) return candidate;
    if (candidate.length < MIN_TITLE) break;
  }
  // Too short after dropping clauses (or no separators): trim at a word boundary.
  return wordTrim(core, max);
}

/** Returns a description of at most `max` characters, ending cleanly. */
export function fitDescription(desc: string, max = DESC_MAX): string {
  const d = desc.replace(/\s+/g, " ").trim();
  if (d.length <= max) return d;
  const window = d.slice(0, max);
  // Prefer ending on a full sentence.
  const sentence = Math.max(window.lastIndexOf(". "), window.lastIndexOf("? "));
  if (sentence >= 80) return window.slice(0, sentence + 1);
  // Otherwise end on a clause or word boundary.
  const clause = window.lastIndexOf(", ");
  const cutAt = clause >= 90 ? clause : window.lastIndexOf(" ");
  return window.slice(0, cutAt).replace(/[\s,;:&—–-]+$/, "") + ".";
}
