import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button";
import { Link } from "../Link";
import { ThemeCard } from "../ThemeCard/ThemeCard";
import "./Card.css";

export type CardVariant = "default" | "discount" | "map" | "sleep" | "reservation" | "reservation-confirmation" | "theme";

export interface PriceBreakdownRow {
  label: string;
  amount: string;
  isDiscount?: boolean;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  title: string;
  subtitle?: string;
  dateRange?: string;
  price?: string;
  rating?: number;
  reviewCount?: number;
  showSuperhostBadge?: boolean;
  showCloseButton?: boolean;
  hasDiscount?: boolean;
  originalPrice?: string;
  totalPrice?: string;
  bedCount?: string;
  description?: string;
  imageSrc?: string;
  // Reservation variant props
  listingTitle?: string;
  listingType?: string;
  superhost?: boolean;
  aircover?: boolean;
  priceBreakdown?: PriceBreakdownRow[];
  totalLabel?: string;
  showReserveButton?: boolean;
  chargeNote?: string;
  checkInDate?: string;
  checkOutDate?: string;
  guests?: string;
  // Theme variant props
  linkText?: string;
  href?: string;
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = "default",
    title,
    subtitle,
    dateRange,
    price,
    rating,
    reviewCount,
    showSuperhostBadge = false,
    showCloseButton = false,
    hasDiscount = false,
    originalPrice,
    totalPrice,
    bedCount,
    description,
    imageSrc,
    listingTitle,
    listingType,
    superhost = false,
    aircover = false,
    priceBreakdown,
    totalLabel,
    showReserveButton = false,
    chargeNote,
    checkInDate,
    checkOutDate,
    guests,
    linkText,
    href,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Default data for reservation variants to prevent empty cards
  const defaultReservationBreakdown: PriceBreakdownRow[] = [
    { label: "500 x 5 nights", amount: "$2,500" },
    { label: "Long stay discount", amount: "-$300", isDiscount: true },
    { label: "Cleaning fee", amount: "$200" },
    { label: "Service fee", amount: "$0" },
  ];

  const defaultReservationConfirmationBreakdown: PriceBreakdownRow[] = [
    { label: "500 x 5 nights", amount: "$2,500" },
    { label: "Long stay discount", amount: "$2,500" },
    { label: "Cleaning fee", amount: "$200" },
    { label: "Service fee", amount: "$0" },
  ];

  // Use default data if not provided for reservation variants
  const effectivePriceBreakdown = priceBreakdown ?? (variant === "reservation-confirmation" ? defaultReservationConfirmationBreakdown : variant === "reservation" ? defaultReservationBreakdown : undefined);
  const effectiveTotalLabel = totalLabel ?? (variant === "reservation-confirmation" ? "Total (USD)" : variant === "reservation" ? "Total before taxes" : undefined);
  const effectiveTotalPrice = totalPrice ?? (variant === "reservation-confirmation" || variant === "reservation" ? "$2,400" : undefined);
  const effectiveListingTitle = listingTitle ?? (variant === "reservation-confirmation" ? "Glacier Pines Cabin (New Hot Tub Installed!)" : undefined);
  const effectiveListingType = listingType ?? (variant === "reservation-confirmation" ? "Entire cabin" : undefined);
  const effectiveRating = rating ?? (variant === "reservation-confirmation" ? 4.66 : variant === "reservation" ? 4.99 : undefined);
  const effectiveReviewCount = reviewCount ?? (variant === "reservation-confirmation" ? 110 : variant === "reservation" ? 337 : undefined);
  const effectiveSuperhost = superhost || variant === "reservation-confirmation";
  const effectiveAircover = aircover || variant === "reservation-confirmation";
  const effectiveCheckInDate = checkInDate ?? (variant === "reservation" ? "2/6/2023" : undefined);
  const effectiveCheckOutDate = checkOutDate ?? (variant === "reservation" ? "2/11/2023" : undefined);
  const effectiveGuests = guests ?? (variant === "reservation" ? "1 guest" : undefined);
  const effectiveShowReserveButton = showReserveButton || variant === "reservation";
  const effectiveChargeNote = chargeNote ?? (variant === "reservation" ? "You won't be charged yet" : undefined);
  const effectivePrice = price ?? (variant === "reservation" ? "$440" : undefined);
  const effectiveOriginalPrice = originalPrice ?? (variant === "reservation" ? "$500" : undefined);
  const effectiveHasDiscount = hasDiscount || variant === "reservation";

  // Theme variant — delegates to ThemeCard layout
  if (variant === "theme") {
    const defaultThemeImage = "https://images.unsplash.com/photo-1548013146-72479768bada?w=646&h=978&fit=crop";
    return (
      <ThemeCard
        ref={ref}
        className={className}
        imageSrc={imageSrc || defaultThemeImage}
        subtitle={subtitle ?? "Explore destination"}
        title={title}
        linkText={linkText ?? "View details"}
        href={href ?? "#"}
        {...rest}
      />
    );
  }

  // Reservation variants have different structure
  if (variant === "reservation" || variant === "reservation-confirmation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        {/* Reservation Confirmation: Top listing summary */}
        {variant === "reservation-confirmation" && (
          <div className="ds-card__listing-summary">
            <div className="ds-card__listing-image">
              {imageSrc ? <img src={imageSrc} alt="" /> : <div className="ds-card__image-placeholder" />}
            </div>
            <div className="ds-card__listing-info">
              {effectiveListingType && <p className="ds-card__listing-type">{effectiveListingType}</p>}
              {effectiveListingTitle && <h3 className="ds-card__listing-title">{effectiveListingTitle}</h3>}
              <div className="ds-card__listing-meta">
                {effectiveRating !== undefined && (
                  <span className="ds-card__listing-rating">
                    <span className="ds-card__star">★</span>
                    {effectiveRating.toFixed(2)}
                  </span>
                )}
                {effectiveReviewCount !== undefined && <span className="ds-card__listing-reviews">({effectiveReviewCount} reviews)</span>}
                {effectiveSuperhost && (
                  <>
                    <span className="ds-card__meta-separator">·</span>
                    <span className="ds-card__superhost-text">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
                      </svg>
                      Superhost
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* AirCover banner (reservation-confirmation only) */}
        {effectiveAircover && variant === "reservation-confirmation" && (
          <div className="ds-card__aircover-banner">
            <p className="ds-card__aircover-text">Your booking is protected by</p>
            <div className="ds-card__aircover-logo">
              <span className="ds-card__aircover-air">air</span>
              <span className="ds-card__aircover-cover">cover</span>
            </div>
          </div>
        )}

        {/* Price details heading (reservation-confirmation only) */}
        {variant === "reservation-confirmation" && effectivePriceBreakdown && (
          <h4 className="ds-card__price-details-heading">Price details</h4>
        )}

        {/* Reservation variant: Header row with strikethrough price */}
        {variant === "reservation" && (
          <div className="ds-card__reservation-header">
            <div className="ds-card__reservation-price">
              {effectiveHasDiscount && effectiveOriginalPrice && <span className="ds-card__original-price">{effectiveOriginalPrice}</span>}
              <span className="ds-card__price">{effectivePrice}</span>
              <span className="ds-card__price-unit">night</span>
            </div>
            <div className="ds-card__reservation-rating">
              <span className="ds-card__star">★</span>
              {effectiveRating?.toFixed(2)}
              {effectiveReviewCount !== undefined && <span className="ds-card__review-count">· {effectiveReviewCount} reviews</span>}
            </div>
          </div>
        )}

        {/* Date & Guest picker box (reservation only) */}
        {variant === "reservation" && (effectiveCheckInDate || effectiveCheckOutDate || effectiveGuests) && (
          <div className="ds-card__date-picker-box">
            <div className="ds-card__date-picker-row">
              {effectiveCheckInDate && (
                <div className="ds-card__date-picker-cell">
                  <span className="ds-card__date-picker-label">CHECK-IN</span>
                  <span className="ds-card__date-picker-value">{effectiveCheckInDate}</span>
                </div>
              )}
              {effectiveCheckOutDate && (
                <div className="ds-card__date-picker-cell ds-card__date-picker-cell--right">
                  <span className="ds-card__date-picker-label">CHECKOUT</span>
                  <span className="ds-card__date-picker-value">{effectiveCheckOutDate}</span>
                </div>
              )}
            </div>
            {effectiveGuests && (
              <div className="ds-card__date-picker-row ds-card__date-picker-row--bottom">
                <div className="ds-card__date-picker-cell">
                  <span className="ds-card__date-picker-label">GUESTS</span>
                  <span className="ds-card__date-picker-value">{effectiveGuests}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Reserve button (reservation only) */}
        {effectiveShowReserveButton && variant === "reservation" && (
          <Button variant="primary" size="full-width">Reserve</Button>
        )}

        {/* Charge note (reservation only) */}
        {effectiveChargeNote && variant === "reservation" && (
          <p className="ds-card__charge-note">{effectiveChargeNote}</p>
        )}

        {/* Price breakdown rows */}
        {effectivePriceBreakdown && (
          <div className="ds-card__price-breakdown">
            {effectivePriceBreakdown.map((row, index) => (
              <div key={index} className="ds-card__price-breakdown-row">
                <Link variant="underlined" size="small" href="#">{row.label}</Link>
                <span className={row.isDiscount ? "ds-card__discount-amount" : "ds-card__breakdown-amount"} style={{ textDecoration: "none" }}>{row.amount}</span>
              </div>
            ))}
          </div>
        )}

        {/* Footer total */}
        {effectiveTotalLabel && effectiveTotalPrice && (
          <div className="ds-card__footer-total">
            <span className="ds-card__total-label">{effectiveTotalLabel}</span>
            <span className="ds-card__total-price" style={{ textDecoration: "none" }}>{effectiveTotalPrice}</span>
          </div>
        )}

        {children}
      </div>
    );
  }

  // Original 4 variants (default, discount, map, sleep)
  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {/* Image section */}
      <div className="ds-card__image-section">
        {imageSrc ? (
          <img src={imageSrc} alt="" className="ds-card__image" />
        ) : (
          <div className="ds-card__image-placeholder" />
        )}

        {/* Superhost badge */}
        {showSuperhostBadge && (
          <div className="ds-card__superhost-badge">Superhost</div>
        )}

        {/* Close button (map only) */}
        {showCloseButton && variant === "map" && (
          <button className="ds-card__close-button" aria-label="Close" onClick={() => {}}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        {/* Heart icon (not on sleep variant) */}
        {variant !== "sleep" && (
          <button className="ds-card__heart-button" aria-label="Add to wishlist" onClick={() => {}}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
                fill="#222222"
                fillOpacity="0.3"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        {/* Pagination dots (not on sleep variant) */}
        {variant !== "sleep" && (
          <div className="ds-card__pagination">
            <svg width="49" height="6" viewBox="0 0 49 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="3" cy="3" r="3" fill="white" />
              <circle cx="15.5" cy="3" r="3" fill="white" fillOpacity="0.5" />
              <circle cx="28" cy="3" r="3" fill="white" fillOpacity="0.5" />
              <circle cx="40.5" cy="3" r="3" fill="white" fillOpacity="0.5" />
            </svg>
          </div>
        )}
      </div>

      {/* Content section */}
      <div className="ds-card__content">
        {/* Title row with rating (default, discount, map) */}
        {variant !== "sleep" && (
          <div className="ds-card__title-row">
            <h3 className="ds-card__title">{title}</h3>
            {rating !== undefined && (
              <div className="ds-card__rating">
                <span className="ds-card__star">★</span>
                <span>{rating.toFixed(2)}</span>
              </div>
            )}
          </div>
        )}

        {/* Sleep variant: title only, no rating */}
        {variant === "sleep" && <h3 className="ds-card__title ds-card__title--sleep">{title}</h3>}

        {/* Description (discount only) */}
        {description && <p className="ds-card__description">{description}</p>}

        {/* Subtitle */}
        {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}

        {/* Bed count */}
        {bedCount && <p className="ds-card__subtitle">{bedCount}</p>}

        {/* Date range - hidden for map variant (shown inline with price) and sleep variant */}
        {dateRange && variant !== "map" && variant !== "sleep" && <p className="ds-card__date">{dateRange}</p>}

        {/* Price section */}
        {price && (
          <div className="ds-card__price-section">
            {hasDiscount && originalPrice ? (
              <>
                <div className="ds-card__price-row">
                  <span className="ds-card__original-price">{originalPrice}</span>
                  <span className="ds-card__price">{price}</span>
                  <span className="ds-card__price-unit">night ·</span>
                </div>
                {totalPrice && <p className="ds-card__total-price">{totalPrice}</p>}
              </>
            ) : variant === "map" ? (
              <div className="ds-card__price-row">
                <span className="ds-card__price">{price}</span>
                <span className="ds-card__price-unit">night ·</span>
                {dateRange && <span className="ds-card__date-inline">{dateRange}</span>}
              </div>
            ) : (
              <div className="ds-card__price-row">
                <span className="ds-card__price">{price}</span>
                <span className="ds-card__price-unit">night</span>
              </div>
            )}
          </div>
        )}
      </div>

      {children}
    </div>
  );
});
