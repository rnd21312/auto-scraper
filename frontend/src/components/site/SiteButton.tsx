import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type SiteButtonVariant = "dark" | "green" | "outline" | "light";

const VARIANT_CLASS: Record<SiteButtonVariant, string> = {
  dark: "btn dark",
  green: "btn green",
  outline: "btn",
  light: "btn",
};

/**
 * Thin wrapper around the shadcn/ui Button that renders our exact `.btn`
 * pill styling (unlayered, plain CSS) instead of shadcn's default Tailwind
 * sizing utilities. `asChild` turns the shadcn Button into the underlying
 * `<a>` so it keeps working as a link, while still getting shadcn's
 * accessible focus-ring / disabled-state behavior.
 */
export function SiteButton({
  href,
  variant = "outline",
  magnet,
  className,
  style,
  children,
}: {
  href: string;
  variant?: SiteButtonVariant;
  magnet?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Button
      asChild
      variant="ghost"
      className={cn(
        "h-auto rounded-none gap-0 px-0 py-0",
        VARIANT_CLASS[variant],
        magnet && "magnet",
        className
      )}
      style={style}
    >
      <a href={href}>{children}</a>
    </Button>
  );
}
