import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Link.css";

export type LinkVariant = "subtle" | "subtle-chevron" | "underlined" | "legal";
export type LinkSize = "small" | "medium";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Type */
  variant?: LinkVariant;
  /** Figma: Size */
  size?: LinkSize;
  /** Figma: Icon (only for subtle-chevron variant) */
  hasIcon?: boolean;
  href: string;
  children: ReactNode;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = "subtle", size = "small", hasIcon = false, href, className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-link",
    `ds-link--${variant}`,
    `ds-link--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a ref={ref} href={href} className={classes} data-testid="ds-link" {...rest}>
      {children}
      {hasIcon && variant === "subtle-chevron" && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="ds-link__icon"
        >
          <path
            d="M6 12L10 8L6 4"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
          />
        </svg>
      )}
    </a>
  );
});
