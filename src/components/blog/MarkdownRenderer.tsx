import Link from "next/link";
import { Fragment } from "react";
import { parseMarkdownBlocks, sanitizeHref } from "@/lib/cms/markdown";

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Match links [label](url), inline code `code`, bold **text**, italic *text*
  const pattern = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const safe = sanitizeHref(linkMatch[2]);
        if (safe) {
          if (safe.startsWith("/")) {
            nodes.push(
              <Link
                key={keyIdx++}
                href={safe}
                className="font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                {linkMatch[1]}
              </Link>
            );
          } else {
            nodes.push(
              <a
                key={keyIdx++}
                href={safe}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                {linkMatch[1]}
              </a>
            );
          }
        } else {
          nodes.push(linkMatch[1]);
        }
      }
    } else if (token.startsWith("`")) {
      nodes.push(
        <code
          key={keyIdx++}
          className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.875em] text-ink"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong key={keyIdx++} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("*")) {
      nodes.push(<em key={keyIdx++}>{token.slice(1, -1)}</em>);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.map((node, idx) => <Fragment key={idx}>{node}</Fragment>);
}

export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className="space-y-5 text-[16px] leading-[1.75] text-ink-secondary">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "heading": {
            if (block.level === 1) {
              return (
                <h2
                  key={idx}
                  id={block.id}
                  className="scroll-mt-24 pt-4 font-display text-3xl font-normal tracking-tight text-ink"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.level === 2) {
              return (
                <h2
                  key={idx}
                  id={block.id}
                  className="scroll-mt-24 pt-4 font-display text-2xl font-normal tracking-tight text-ink sm:text-[1.75rem]"
                >
                  {block.text}
                </h2>
              );
            }
            return (
              <h3
                key={idx}
                id={block.id}
                className="scroll-mt-24 pt-2 font-sans text-lg font-semibold text-ink"
              >
                {block.text}
              </h3>
            );
          }
          case "paragraph":
            return <p key={idx}>{renderInline(block.text)}</p>;
          case "blockquote":
            return (
              <blockquote
                key={idx}
                className="border-l-2 border-ink bg-surface px-5 py-4 text-[15px] italic text-ink"
              >
                {renderInline(block.text)}
              </blockquote>
            );
          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={idx}
                className={`space-y-2 pl-5 ${block.ordered ? "list-decimal" : "list-disc"}`}
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ListTag>
            );
          }
          case "code":
            return (
              <pre
                key={idx}
                className="overflow-x-auto rounded-lg border border-border bg-dark p-4 font-mono text-sm leading-relaxed text-on-dark"
              >
                <code>{block.code}</code>
              </pre>
            );
          case "table":
            return (
              <div key={idx} className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface text-xs uppercase tracking-[0.12em] text-ink-secondary">
                      {block.headers.map((h, hIdx) => (
                        <th key={hIdx} className="px-4 py-3 font-medium">
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="bg-bg">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 text-ink-secondary">
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "image":
            return (
              <figure key={idx} className="my-6 overflow-hidden rounded-lg border border-border bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
                {block.alt && (
                  <figcaption className="border-t border-border px-4 py-2 text-xs text-ink-subtle">
                    {block.alt}
                  </figcaption>
                )}
              </figure>
            );
          case "hr":
            return <hr key={idx} className="border-border" />;
        }
      })}
    </div>
  );
}
