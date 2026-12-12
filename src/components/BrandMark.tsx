import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

/**
 * Bespoke NF monogram: architectural N sharing its right stem with F,
 * accented by the F crossbar in the signature botanical pine token.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn("w-8 h-8 shrink-0", className)}
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect x="6.5" y="8" width="2.2" height="16" fill="currentColor" />
      <polygon points="6.5,8 8.9,8 17.5,24 15.1,24" fill="currentColor" />
      <rect x="15.3" y="8" width="2.2" height="16" fill="currentColor" />
      <rect x="15.3" y="8" width="10.2" height="2.2" fill="currentColor" />
      <rect x="17.5" y="15" width="6.5" height="2.2" fill="var(--color-accent)" />
    </svg>
  );
}
