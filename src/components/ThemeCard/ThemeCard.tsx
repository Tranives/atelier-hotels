import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./ThemeCard.css";

export interface ThemeCardProps extends HTMLAttributes<HTMLDivElement> {
  imageSrc: string;
  imageAlt?: string;
  subtitle: string;
  title: string;
  linkText: string;
  href?: string;
}

export const ThemeCard = forwardRef<HTMLDivElement, ThemeCardProps>(function ThemeCard(
  {
    imageSrc,
    imageAlt = "",
    subtitle,
    title,
    linkText,
    href = "",
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-theme-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-theme-card" {...rest}>
      <div className="ds-theme-card__image-wrapper">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="ds-theme-card__image"
        />
      </div>
      <div className="ds-theme-card__content">
        <div className="ds-theme-card__text">
          <p className="ds-theme-card__subtitle">{subtitle}</p>
          <h3 className="ds-theme-card__title">{title}</h3>
        </div>
        <a className="ds-theme-card__link" href={href}>
          {linkText}
        </a>
      </div>
    </div>
  );
});
