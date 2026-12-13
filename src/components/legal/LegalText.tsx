import Link from "next/link";
import type { ReactNode } from "react";

// **bold** | `code` | [label](/path) | email address
const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

const linkClass = "font-medium text-black underline decoration-black/30 underline-offset-[3px] transition-colors hover:decoration-black";

/** Renders one string of legal copy, turning the inline marks described in data/legal/types.ts into elements. */
export default function LegalText({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}

function renderInline(text: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-black">
          {renderInline(part.slice(2, -2))}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="rounded bg-black/[0.05] px-1.5 py-0.5 font-mono text-[0.9em] text-black">
          {part.slice(1, -1)}
        </code>
      );
    }

    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      return (
        <Link key={i} href={link[2]} className={linkClass}>
          {link[1]}
        </Link>
      );
    }

    if (part.includes("@") && /^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className={linkClass}>
          {part}
        </a>
      );
    }

    return part;
  });
}
