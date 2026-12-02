import { forwardRef } from "react";
import { CategoryIcon, type CategoryIconName } from "../CategoryIcon/CategoryIcon";
import "./Navigation.css";

export interface NavigationCategoryItem {
  key: string;
  label: string;
  icon: CategoryIconName;
}

export type NavigationVariant = "main" | "compact-search" | "expanded-search" | "category-filter";

const DEFAULT_CATEGORIES: NavigationCategoryItem[] = [
  { key: "all", label: "All", icon: "all" },
  { key: "new-hotel", label: "New Hotel", icon: "new-hotel" },
  { key: "beach", label: "Beach", icon: "beach" },
  { key: "mountain", label: "Mountain", icon: "mountain" },
  { key: "family-friendly", label: "Family Friendly", icon: "family-friendly" },
];

export interface NavigationProps {
  variant?: NavigationVariant;
  brandName?: string;
  onBecomeHostClick?: () => void;
  onLanguageClick?: () => void;
  whereValue?: string;
  wherePlaceholder?: string;
  checkInValue?: string;
  checkInPlaceholder?: string;
  checkOutValue?: string;
  checkOutPlaceholder?: string;
  whoValue?: string;
  whoPlaceholder?: string;
  onSearchClick?: () => void;
  categories?: NavigationCategoryItem[];
  activeCategory?: string;
  onCategoryClick?: (key: string) => void;
  className?: string;
}

function HamburgerIcon() {
  return (
    <svg className="ds-navigation__hamburger" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <line x1="0" y1="1" x2="14" y2="1" stroke="currentColor" strokeWidth="1.5" />
      <line x1="0" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="0" y1="9" x2="14" y2="9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="ds-navigation__globe" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5" />
      <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function SearchIcon({ size = 32 }: { size?: number }) {
  return (
    <svg
      className="ds-navigation__search-icon"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      width={size}
      height={size}
    >
      <circle cx="16" cy="16" r="16" fill="var(--color-primary)" />
      <circle cx="15" cy="15" r="4" stroke="var(--color-on-primary)" strokeWidth="2" />
      <line x1="21.29" y1="21.71" x2="17.05" y2="17.46" stroke="var(--color-on-primary)" strokeWidth="2" />
    </svg>
  );
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  {
    variant = "main",
    brandName = "ATELIER HOTELS",
    onBecomeHostClick,
    onLanguageClick,
    whereValue,
    wherePlaceholder = "Anywhere",
    checkInValue,
    checkInPlaceholder = "Check-in",
    checkOutValue,
    checkOutPlaceholder = "Check-out",
    whoValue,
    whoPlaceholder = "Add guests",
    onSearchClick,
    categories = [],
    activeCategory,
    onCategoryClick,
    className,
  },
  ref,
) {
  const rootClass = `ds-navigation ds-navigation--${variant}${className ? ` ${className}` : ""}`;
  const effectiveCategories = variant === "category-filter" && categories.length === 0 ? DEFAULT_CATEGORIES : categories;

  return (
    <nav ref={ref} className={rootClass} data-testid="ds-navigation" data-variant={variant}>
      {variant === "main" && (
        <>
          <a href="/" className="ds-navigation__brand">{brandName}</a>
          <div className="ds-navigation__actions">
            <button type="button" className="ds-navigation__host-link" onClick={onBecomeHostClick}>
              Become a Host
            </button>
            <button type="button" className="ds-navigation__globe-btn" onClick={onLanguageClick}>
              <GlobeIcon />
            </button>
            <button type="button" className="ds-navigation__user-menu" onClick={onBecomeHostClick}>
              <HamburgerIcon />
              <span className="ds-navigation__avatar">
                <svg viewBox="0 0 30 30" fill="none" aria-hidden="true">
                  <circle cx="15" cy="15" r="15" fill="var(--color-text-secondary)" />
                  <circle cx="15" cy="12" r="5" fill="var(--color-surface)" />
                  <path d="M5 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="var(--color-surface)" />
                </svg>
              </span>
            </button>
          </div>
        </>
      )}

      {variant === "compact-search" && (
        <>
          <div className="ds-navigation__search-fields">
            <span className="ds-navigation__search-label">{whereValue || wherePlaceholder}</span>
            <span className="ds-navigation__divider" />
            <span className="ds-navigation__search-label">Any week</span>
            <span className="ds-navigation__divider" />
            <span className="ds-navigation__search-placeholder">{whoValue || whoPlaceholder}</span>
          </div>
          <button type="button" className="ds-navigation__search-btn" onClick={onSearchClick}>
            <SearchIcon size={32} />
          </button>
        </>
      )}

      {variant === "expanded-search" && (
        <>
          <div className="ds-navigation__search-section">
            <span className="ds-navigation__search-label-sm">{whereValue || wherePlaceholder}</span>
            {!whereValue && <span className="ds-navigation__search-placeholder-sm">Search destinations</span>}
          </div>
          <span className="ds-navigation__divider" />
          <div className="ds-navigation__search-section">
            <span className="ds-navigation__search-label-sm">{checkInValue || checkInPlaceholder}</span>
            {!checkInValue && <span className="ds-navigation__search-placeholder-sm">Add dates</span>}
          </div>
          <span className="ds-navigation__divider" />
          <div className="ds-navigation__search-section">
            <span className="ds-navigation__search-label-sm">{checkOutValue || checkOutPlaceholder}</span>
            {!checkOutValue && <span className="ds-navigation__search-placeholder-sm">Add dates</span>}
          </div>
          <span className="ds-navigation__divider" />
          <div className="ds-navigation__search-section">
            <span className="ds-navigation__search-label-sm">{whoValue || whoPlaceholder}</span>
            {!whoValue && <span className="ds-navigation__search-placeholder-sm">Add guests</span>}
          </div>
          <button type="button" className="ds-navigation__search-btn ds-navigation__search-btn--lg" onClick={onSearchClick}>
            <SearchIcon size={48} />
          </button>
        </>
      )}

      {variant === "category-filter" && (
        <div className="ds-navigation__categories">
          {effectiveCategories.map((cat, i) => (
            <div key={cat.key} className="ds-navigation__category-item-wrap">
              {i > 0 && <span className="ds-navigation__category-divider" />}
              <button
                type="button"
                className={`ds-navigation__category-item${activeCategory === cat.key ? " ds-navigation__category-item--active" : ""}`}
                onClick={() => onCategoryClick?.(cat.key)}
              >
                <CategoryIcon name={cat.icon} size="md" className={`ds-navigation__icon--${cat.icon}`} />
                <span className="ds-navigation__category-label">{cat.label}</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
});
