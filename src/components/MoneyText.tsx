import type { HTMLAttributes, ReactNode } from "react";

const RUPEE = "₹";

/** System face for ₹ — Poppins/Inter render a stylized mark. */
const rupeeStyle = {
  fontFamily: 'Arial, "Helvetica Neue", "Segoe UI", Roboto, sans-serif',
} as const;

type MoneyTextProps = {
  children: string;
  as?: "span" | "p";
} & Omit<HTMLAttributes<HTMLElement>, "children">;

/**
 * Renders a money label, forcing the standard Indian rupee glyph
 * wherever ₹ appears (prices, FAQ copy, admin labels).
 */
export function MoneyText({
  children,
  className,
  as: Tag = "span",
  ...rest
}: MoneyTextProps) {
  if (!children.includes(RUPEE)) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const nodes: ReactNode[] = [];
  const parts = children.split(RUPEE);
  parts.forEach((part, index) => {
    if (index > 0) {
      nodes.push(
        <span key={`rupee-${index}`} style={rupeeStyle}>
          {RUPEE}
        </span>,
      );
    }
    if (part) {
      nodes.push(<span key={`text-${index}`}>{part}</span>);
    }
  });

  return (
    <Tag className={className} {...rest}>
      {nodes}
    </Tag>
  );
}
