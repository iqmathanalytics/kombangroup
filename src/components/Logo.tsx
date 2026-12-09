import Image from "next/image";

type LogoVariant = "header" | "footer";

type LogoProps = {
  variant: LogoVariant;
  className?: string;
};

const variantDefaults: Record<
  LogoVariant,
  { size: number; className: string }
> = {
  header: {
    size: 64,
    className: "h-16 w-16",
  },
  footer: {
    size: 64,
    className: "h-16 w-16",
  },
};

export function Logo({ variant, className }: LogoProps) {
  const styles = variantDefaults[variant];
  const sizeClass = className?.trim() ? className : styles.className;

  return (
    <Image
      src="/logo.png"
      alt="KOMBAN Consulting"
      height={styles.size}
      width={styles.size}
      priority={variant === "header"}
      className={`object-contain ${sizeClass}`.trim()}
    />
  );
}
