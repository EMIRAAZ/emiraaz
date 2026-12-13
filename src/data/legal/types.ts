/**
 * Content model for the legal / help pages (/privacy, /terms, /support).
 * Text strings support a few inline marks, rendered by components/legal/LegalText:
 * **bold**, `code`, [label](/path) for internal links, and plain email addresses (become mailto links).
 */

/** A list item: plain text, or text with a nested list and/or a closing note paragraph. */
export type LegalListItem = string | { text: string; items?: string[]; note?: string };

export type LegalBlock =
  | { type: "p"; text: string }
  /** Consecutive lines kept on separate lines (e.g. a postal address). */
  | { type: "lines"; lines: string[] }
  | { type: "h3"; text: string }
  | { type: "ul"; items: LegalListItem[] }
  | { type: "ol"; items: LegalListItem[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalSection = {
  /** Anchor id, also used by the table of contents. */
  id: string;
  heading: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  path: string;
  title: string;
  /** Meta description. */
  description: string;
  /** One-line intro under the page title. */
  intro: string;
  effectiveDate?: string;
  /** Content shown before the first numbered section. */
  lead: LegalBlock[];
  sections: LegalSection[];
};

/** Date shown as "Last updated" on every legal page. */
export const legalLastUpdated = { label: "13 December 2026", iso: "2026-12-13" } as const;
