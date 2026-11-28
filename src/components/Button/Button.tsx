import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "full-width" | "small";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Loading state — shows three-dot indicator, disables button */
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "full-width", hasIcon = false, loading = false, className, children, type = "button", disabled, ...rest },
  ref,
) {
  const isDisabled = disabled || loading;
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    loading && "ds-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button ref={ref} type={type} className={classes} data-testid="ds-button" disabled={isDisabled} {...rest}>
      {loading ? (
        <svg width="36" height="8" viewBox="0 0 36 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="ds-button__loading">
          <circle cx="4" cy="4" r="4" fill="#EBEBEB" />
          <circle cx="18" cy="4" r="4" fill="currentColor" />
          <circle cx="32" cy="4" r="4" fill="currentColor" />
        </svg>
      ) : hasIcon && variant === "secondary" ? (
        <>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ds-button__icon">
            <path d="M8 10.1333C9.17821 10.1333 10.1333 9.17821 10.1333 8C10.1333 6.82179 9.17821 5.86667 8 5.86667C6.82179 5.86667 5.86667 6.82179 5.86667 8C5.86667 9.17821 6.82179 10.1333 8 10.1333Z" fill="currentColor" />
            <path d="M6 1.33333L4.78 2.66667H2.66667C1.93333 2.66667 1.33333 3.26667 1.33333 4V12C1.33333 12.7333 1.93333 13.3333 2.66667 13.3333H13.3333C14.0667 13.3333 14.6667 12.7333 14.6667 12V4C14.6667 3.26667 14.0667 2.66667 13.3333 2.66667H11.22L10 1.33333H6ZM8 11.3333C6.16 11.3333 4.66667 9.84 4.66667 8C4.66667 6.16 6.16 4.66667 8 4.66667C9.84 4.66667 11.3333 6.16 11.3333 8C11.3333 9.84 9.84 11.3333 8 11.3333Z" fill="currentColor" />
          </svg>
          {children}
        </>
      ) : hasIcon && variant === "tertiary" ? (
        <>
          <img
            src="http://localhost:3845/assets/a652064d47e2d671bb79d9712e1c9831d43e3a67.png"
            alt=""
            width="24"
            height="24"
            className="ds-button__icon ds-button__icon--tertiary"
          />
          <span className="ds-button__label--centered">{children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
});
