import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import TableOfContents from "@/components/blogs/detail/TableOfContents";
import Eyebrow from "@/components/ui/Eyebrow";
import { legalLastUpdated, type LegalBlock, type LegalDocument, type LegalListItem } from "@/data/legal/types";
import LegalText from "./LegalText";

/** Metadata shared by the legal / help pages: title, description, canonical and social cards. */
export function legalMetadata(doc: LegalDocument): Metadata {
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: doc.path },
    openGraph: { type: "website", url: doc.path, title: doc.title, description: doc.description },
    twitter: { card: "summary", title: doc.title, description: doc.description },
  };
}

function ListItem({ item }: { item: LegalListItem }) {
  if (typeof item === "string") {
    return (
      <li className="pl-1.5">
        <LegalText text={item} />
      </li>
    );
  }

  return (
    <li className="pl-1.5">
      <LegalText text={item.text} />
      {item.items && (
        <ul className="mt-2 flex list-[circle] flex-col gap-1.5 pl-5 marker:text-black/40">
          {item.items.map((sub, i) => (
            <li key={i} className="pl-1.5">
              <LegalText text={sub} />
            </li>
          ))}
        </ul>
      )}
      {item.note && (
        <p className="mt-3">
          <LegalText text={item.note} />
        </p>
      )}
    </li>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="mt-4">
          <LegalText text={block.text} />
        </p>
      );

    case "lines":
      return (
        <p className="mt-4">
          {block.lines.map((line, i) => (
            <span key={i} className="block">
              <LegalText text={line} />
            </span>
          ))}
        </p>
      );

    case "h3":
      return (
        <h3 className="mt-8 text-lg font-semibold leading-[1.4] text-black md:text-[19px]">
          <LegalText text={block.text} />
        </h3>
      );

    case "ul":
    case "ol": {
      const ListTag = block.type;
      return (
        <ListTag
          className={`mt-4 flex flex-col gap-2.5 pl-5 marker:text-black/45 ${
            block.type === "ol" ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item, i) => (
            <ListItem key={i} item={item} />
          ))}
        </ListTag>
      );
    }

    case "table":
      return (
        // Phones: each row becomes a small card with its column labels, so nothing is cut off or scrolls sideways.
        // Tablet and up: a normal table.
        <div className="mt-6 rounded-md border border-black/10 max-sm:overflow-hidden">
          <table className="w-full border-collapse text-left text-[15px] leading-[1.6] max-sm:block">
            <thead className="bg-[#F1F4FA] max-sm:hidden">
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} scope="col" className="px-4 py-3 align-bottom font-semibold text-black">
                    <LegalText text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {block.rows.map((row, i) => (
                <tr key={i} className="border-t border-black/10 max-sm:block max-sm:px-4 max-sm:py-3 max-sm:first:border-t-0">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-4 py-3 align-top max-sm:block max-sm:px-0 max-sm:py-1 ${j === 0 ? "text-black max-sm:font-semibold" : ""}`}
                    >
                      {j > 0 && (
                        <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-black/50 sm:hidden">
                          <LegalText text={block.head[j]} />
                        </span>
                      )}
                      <LegalText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

type LegalPageProps = {
  doc: LegalDocument;
  /** Small label above the title ("Legal", "Support"). */
  eyebrow: string;
};

/** One responsive layout for /privacy, /terms and /support: title block, table of contents, then the sections. */
export default function LegalPage({ doc, eyebrow }: LegalPageProps) {
  return (
    <article className="pt-12 md:pt-[60px]">
      <Container>
        {/* Header — same width as the text column */}
        <header className="mx-auto max-w-[680px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-3 text-[clamp(28px,8vw,34px)] font-bold leading-[1.15] tracking-[-0.02em] text-black md:mt-4 md:text-[40px] lg:text-[44px]">
            {doc.title}
          </h1>
          <p className="mt-4 text-base font-light leading-[1.7] text-black md:mt-5 md:text-lg">
            <LegalText text={doc.intro} />
          </p>
          <p className="mt-4 text-[13px] leading-[1.6] text-black/60 md:text-sm">
            Last updated <time dateTime={legalLastUpdated.iso}>{legalLastUpdated.label}</time>
            {doc.effectiveDate && (
              <>
                <span aria-hidden className="mx-1.5">
                  •
                </span>
                Effective date: {doc.effectiveDate}
              </>
            )}
          </p>
        </header>

        {/* Body — mobile/tablet: stacked; desktop: TOC | text | empty column so the text stays centred */}
        <div className="mx-auto mt-8 flex max-w-[680px] flex-col gap-10 md:mt-12 lg:grid lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,680px)_minmax(0,1fr)] lg:items-start lg:gap-10">
          <aside className="lg:sticky lg:top-8">
            {/* Only id + heading go to the client component, not the whole text */}
            <TableOfContents items={doc.sections.map(({ id, heading }) => ({ id, heading }))} />
          </aside>

          <div className="text-base leading-[1.8] text-black/85 md:text-[17px]">
            {doc.lead.length > 0 && (
              <div className="mb-10 [&>*:first-child]:mt-0">
                {doc.lead.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            )}

            {doc.sections.map((section, i) => (
              <section key={section.id} aria-labelledby={section.id} className={i > 0 ? "mt-12" : undefined}>
                <h2
                  id={section.id}
                  className="scroll-mt-8 text-[22px] font-semibold leading-[1.3] tracking-[-0.01em] text-black md:text-2xl"
                >
                  {section.heading}
                </h2>
                {section.blocks.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </section>
            ))}
          </div>

          <div aria-hidden className="hidden lg:block" />
        </div>
      </Container>
    </article>
  );
}
