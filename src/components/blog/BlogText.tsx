import Link from "next/link";
import type { ReactNode } from "react";

type BlogTextProps = {
  children: string;
  className?: string;
};

/** Renders plain text with optional `[label](href)` markdown links. */
export function BlogText({ children, className }: BlogTextProps) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(children)) !== null) {
    if (match.index > lastIndex) {
      parts.push(children.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    const isInternal = href.startsWith("/");
    parts.push(
      isInternal ? (
        <Link
          key={`link-${key++}`}
          href={href}
          className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 transition-colors duration-200 hover:text-gold hover:decoration-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {label}
        </Link>
      ) : (
        <a
          key={`link-${key++}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 transition-colors duration-200 hover:text-gold hover:decoration-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {label}
        </a>
      ),
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < children.length) {
    parts.push(children.slice(lastIndex));
  }

  return <span className={className}>{parts.length > 0 ? parts : children}</span>;
}
