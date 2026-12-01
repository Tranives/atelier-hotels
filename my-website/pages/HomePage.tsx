// ds-page-plan: docs/plans/pages/AtelierHotels.md 45c425545d1ac841d9c3cf75c4a219c5b5a4d41c070514ee71bf855d0564f77e
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation, type NavigationCategoryItem } from "@/components/Navigation";

const categoriesPage1: NavigationCategoryItem[] = [
  { key: "all", label: "All", icon: "all" },
  { key: "new-hotel", label: "New Hotel", icon: "new-hotel" },
  { key: "beach", label: "Beach", icon: "beach" },
  { key: "mountain", label: "Mountain", icon: "mountain" },
  { key: "family-friendly", label: "Family Friendly", icon: "family-friendly" },
];

const categoriesPage2: NavigationCategoryItem[] = [
  { key: "pet", label: "Pet Friendly", icon: "pet" },
  { key: "country-side", label: "Country Side", icon: "country-side" },
  { key: "historical", label: "Historical", icon: "historical" },
  { key: "city", label: "City", icon: "city" },
  { key: "artistic", label: "Artistic", icon: "artistic" },
];

import { Search } from "@/components/Search";
import { Text } from "@/components/Text";
import { ThemeCard } from "@/components/ThemeCard";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";

const spotlightData: Record<string, { image: string; title: string; location: string; cards: { title: string; subtitle: string; dateRange: string; price: string; rating: number; reviewCount: number }[] }> = {
  egypt: {
    image: "egypt-full-view",
    title: "Al-Bahr Desert Oasis & Pool Suites",
    location: "Sahl Hasheesh, Red Sea · Egypt",
    cards: [
      { title: "Palm Courtyard Pool Suite", subtitle: "Garden terrace & plunge pool access", dateRange: "Nov 12 – 17", price: "$460 night", rating: 4.96, reviewCount: 128 },
      { title: "Red Sea Panoramic King Suite", subtitle: "Private sea-view balcony & lounge", dateRange: "Nov 12 – 17", price: "$390 night", rating: 4.92, reviewCount: 94 },
    ],
  },
  japan: {
    image: "japan-overview",
    title: "Naoshima Concrete Sea Sanctuary",
    location: "Higashiyama, Kyoto · Japan",
    cards: [
      { title: "Tatami Tea Pavilion Suite", subtitle: "Private cedar bath & garden view", dateRange: "Nov 18 – 23", price: "$510 night", rating: 4.98, reviewCount: 164 },
      { title: "Lantern Courtyard King Room", subtitle: "Shoji screens & private engawa porch", dateRange: "Nov 18 – 23", price: "$430 night", rating: 4.95, reviewCount: 112 },
    ],
  },
  switzerland: {
    image: "switzerland-overview",
    title: "Vals Thermal Stone Alpine Lodge",
    location: "Vals, Graubünden · Switzerland",
    cards: [
      { title: "Alpine Valley Panoramic Suite", subtitle: "Private mountain balcony & thermal spa", dateRange: "Dec 05 – 10", price: "$560 night", rating: 4.97, reviewCount: 142 },
      { title: "Timber Hearth Chalet Loft", subtitle: "Cast-iron stove & pine forest view", dateRange: "Dec 05 – 10", price: "$450 night", rating: 4.94, reviewCount: 89 },
    ],
  },
};

export default function HomePage() {
  const [categoryPage, setCategoryPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeCountry, setActiveCountry] = useState("egypt");
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentCategories = categoryPage === 1 ? categoriesPage1 : categoriesPage2;
  const spotlight = spotlightData[activeCountry]!;

  return (
    <main className="page-Home">
      {/* ── Transparent Overlaid Top Header ── */}
      <header className={`page-Home__top-header${isScrolled ? " page-Home__top-header--hidden" : ""}`}>
        <div className="page-Home__top-header-inner">
          <a href="/" className="page-Home__brand">ATELIER HOTELS</a>
          <div className="page-Home__top-actions">
            <button className="page-Home__host-btn">Become a Host</button>
            <button className="page-Home__icon-btn" aria-label="Language">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
            <button className="page-Home__user-pill" aria-label="User menu">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <line x1="0" y1="1" x2="14" y2="1" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="0" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="0" y1="9" x2="14" y2="9" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <span className="page-Home__avatar">
                <svg viewBox="0 0 30 30" fill="none">
                  <circle cx="15" cy="15" r="15" fill="#717171"/>
                  <circle cx="15" cy="12" r="5" fill="#FFFFFF"/>
                  <path d="M5 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="#FFFFFF"/>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Sticky Header (appears on scroll) ── */}
      <header className={`page-Home__sticky-header${isScrolled ? " page-Home__sticky-header--visible" : ""}`}>
        <div className="page-Home__sticky-header-inner">
          <a href="/" className="page-Home__sticky-brand">ATELIER HOTELS</a>
          <div className="page-Home__sticky-search">
            <div className="page-Home__sticky-search-field">
              <span className="page-Home__sticky-search-label">Anywhere</span>
            </div>
            <div className="page-Home__sticky-search-divider" />
            <div className="page-Home__sticky-search-field">
              <span className="page-Home__sticky-search-label">Any week</span>
            </div>
            <div className="page-Home__sticky-search-divider" />
            <div className="page-Home__sticky-search-field">
              <span className="page-Home__sticky-search-label">Add guests</span>
            </div>
            <button className="page-Home__sticky-search-btn" aria-label="Search">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="#FFFFFF" strokeWidth="2"/>
                <line x1="11" y1="11" x2="15" y2="15" stroke="#FFFFFF" strokeWidth="2"/>
              </svg>
            </button>
          </div>
          <div className="page-Home__sticky-actions">
            <button className="page-Home__sticky-host-btn">Become a Host</button>
            <button className="page-Home__sticky-icon-btn" aria-label="Language">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
            <button className="page-Home__sticky-user-pill" aria-label="User menu">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <line x1="0" y1="1" x2="14" y2="1" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="0" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="0" y1="9" x2="14" y2="9" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <span className="page-Home__avatar">
                <svg viewBox="0 0 30 30" fill="none">
                  <circle cx="15" cy="15" r="15" fill="#717171"/>
                  <circle cx="15" cy="12" r="5" fill="#FFFFFF"/>
                  <path d="M5 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="#FFFFFF"/>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section ref={heroRef} className="page-Home__hero" data-section="hero">
        <img
          className="page-Home__hero-image"
          src={imageUrl("home-top") ?? ""}
          alt="Aerial tropical wooden deck with infinity pool overlooking turquoise ocean"
        />
        <div className="page-Home__hero-overlay" />
        <div className="page-Home__hero-content">
          <Text as="h1" variant="title">Stay in the World's Most Architectural Boutique Hotels.</Text>
          <div className={`page-Home__search-pill${isScrolled ? " page-Home__search-pill--hidden" : ""}`}>
            <div className="page-Home__search-field">
              <span className="page-Home__search-label">Where</span>
              <input type="text" placeholder="Search destinations" className="page-Home__search-input" />
            </div>
            <div className="page-Home__search-divider" />
            <div className="page-Home__search-field">
              <span className="page-Home__search-label">Check-in</span>
              <input type="text" placeholder="Add dates" className="page-Home__search-input" />
            </div>
            <div className="page-Home__search-divider" />
            <div className="page-Home__search-field">
              <span className="page-Home__search-label">Check-out</span>
              <input type="text" placeholder="Add dates" className="page-Home__search-input" />
            </div>
            <div className="page-Home__search-divider" />
            <div className="page-Home__search-field">
              <span className="page-Home__search-label">Who</span>
              <input type="text" placeholder="Add guests" className="page-Home__search-input" />
            </div>
            <button className="page-Home__search-btn" aria-label="Search">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="#FFFFFF" strokeWidth="2"/>
                <line x1="11" y1="11" x2="15" y2="15" stroke="#FFFFFF" strokeWidth="2"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Category Filter Bar ── */}
      <div className="page-Home__cat-bar">
        <button
          className={`page-Home__cat-arrow page-Home__cat-arrow--left${categoryPage === 1 ? " page-Home__cat-arrow--hidden" : ""}`}
          onClick={() => setCategoryPage(1)}
          aria-label="Previous categories"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <Navigation
          variant="category-filter"
          categories={currentCategories}
          activeCategory={activeCategory}
          onCategoryClick={setActiveCategory}
          className="page-Home__categories"
        />
        <button
          className={`page-Home__cat-arrow page-Home__cat-arrow--right${categoryPage === 2 ? " page-Home__cat-arrow--hidden" : ""}`}
          onClick={() => setCategoryPage(2)}
          aria-label="Next categories"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* ── Editorial Spotlight — Match Figma ── */}
      <section className="page-Home__spotlight" data-section="spotlight">
        <div className="page-Home__spotlight-layout">
          <a href="/listing" className="page-Home__spotlight-feature">
            <img
              className="page-Home__spotlight-feature-image"
              src={imageUrl(spotlight.image) ?? ""}
              alt={spotlight.title}
            />
            <div className="page-Home__spotlight-feature-text">
              <span className="page-Home__spotlight-label">Curated Collection</span>
              <h3 className="page-Home__spotlight-title">{spotlight.title}</h3>
              <p className="page-Home__spotlight-subtitle">{spotlight.location}</p>
            </div>
          </a>
          <div className="page-Home__spotlight-sidebar">
            <div className="page-Home__spotlight-tabs">
              {Object.entries(spotlightData).map(([key, data]) => (
                <div key={key} className="page-Home__spotlight-tab-col">
                  <span className="page-Home__spotlight-country">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                  <button
                    className={`page-Home__spotlight-hotel${activeCountry === key ? " page-Home__spotlight-hotel--active" : ""}`}
                    onClick={() => setActiveCountry(key)}
                  >
                    {data.title}
                  </button>
                </div>
              ))}
            </div>
            <div className="page-Home__spotlight-cards">
              {spotlight.cards.map((card, i) => (
                <a key={i} href="/listing" className="page-Home__spotlight-card-link">
                  <div className="page-Home__suite-card">
                    <div className="page-Home__suite-card-image">
                      <img
                        src={imageUrl(i === 0 ? (activeCountry === "egypt" ? "egypt-room" : activeCountry === "japan" ? "japan-hotel" : "switzerland-hotel") : (activeCountry === "egypt" ? "eygpt-room-02" : activeCountry === "japan" ? "japan-hotel-02" : "switzerland-hotel-02")) ?? ""}
                        alt={card.title}
                      />
                      <span className="page-Home__suite-badge">{i === 0 ? "Editor's Pick" : (activeCountry === "egypt" ? "Oceanfront" : activeCountry === "japan" ? "Heritage" : "Alpine Retreat")}</span>
                      <button className="page-Home__suite-heart" aria-label="Add to wishlist">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" fill="#222" fillOpacity="0.3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <div className="page-Home__suite-dots">
                        <span className="page-Home__suite-dot page-Home__suite-dot--active" />
                        <span className="page-Home__suite-dot" />
                        <span className="page-Home__suite-dot" />
                        <span className="page-Home__suite-dot" />
                      </div>
                    </div>
                    <div className="page-Home__suite-card-content">
                      <div className="page-Home__suite-card-header">
                        <h4 className="page-Home__suite-card-title">{card.title}</h4>
                        <span className="page-Home__suite-rating">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="#222">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                          </svg>
                          {card.rating.toFixed(2)} ({card.reviewCount})
                        </span>
                      </div>
                      <p className="page-Home__suite-card-subtitle">{card.subtitle}</p>
                      <p className="page-Home__suite-card-bed">{i === 0 ? (activeCountry === "japan" ? "2 traditional futons" : "1 king bed") : (activeCountry === "japan" ? "1 king bed" : activeCountry === "switzerland" ? "1 queen bed" : "1 king bed")}</p>
                      <p className="page-Home__suite-card-dates">{card.dateRange}</p>
                      <p className="page-Home__suite-card-price">
                        <span className="page-Home__suite-price-original">{i === 0 ? (activeCountry === "egypt" ? "$520" : activeCountry === "japan" ? "$580" : "$640") : (activeCountry === "egypt" ? "$440" : activeCountry === "japan" ? "$490" : "$520")}</span>
                        <span className="page-Home__suite-price-current">{card.price.split(" ")[0]}</span>
                        <span className="page-Home__suite-price-unit">night · {i === 0 ? (activeCountry === "egypt" ? "$2,300" : activeCountry === "japan" ? "$2,550" : "$2,800") : (activeCountry === "egypt" ? "$1,950" : activeCountry === "japan" ? "$2,150" : "$2,250")} total</span>
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Curated Collection ── */}
      <section className="page-Home__curated" data-section="curated">
        <div className="page-Home__container">
          <Text as="h2" variant="title">We've curated the finest stays for you.</Text>
          <Text as="p" variant="body">Explore our architectural collection of meticulously vetted boutique hotels across 40+ iconic destinations — from Kyoto to Marrakech, Zurich to Tulum.</Text>
        </div>
        <div className="page-Home__theme-carousel">
          <ThemeCard imageSrc={imageUrl("marrakech-hotel") ?? ""} imageAlt="Terracotta corridor with arches and plants in Marrakech" subtitle="Marrakech, Morocco" title="Terracotta Sanctuary" linkText="View hotels in Marrakech" href="/listing" />
          <ThemeCard imageSrc={imageUrl("pet-hotel") ?? ""} imageAlt="Dog wearing a bathrobe on a hotel bed" subtitle="Cotswolds, England" title="Paws & Pillows" linkText="View pet-friendly hotels" href="/listing" />
          <ThemeCard imageSrc={imageUrl("tuscany-hotel") ?? ""} imageAlt="Candlelit brick-wall dessert table in Tuscany" subtitle="Tuscany, Italy" title="Culinary Estates" linkText="View hotels in Tuscany" href="/listing" />
          <ThemeCard imageSrc={imageUrl("tulum-hotel") ?? ""} imageAlt="Wooden beachfront hut with white curtains overlooking ocean" subtitle="Tulum, Mexico" title="Sea Gazing Retreats" linkText="View hotels in Tulum" href="/listing" />
          <ThemeCard imageSrc={imageUrl("miami-hotel") ?? ""} imageAlt="Art Deco hotel exterior in Miami Beach" subtitle="Miami Beach, Florida" title="Art Deco Icons" linkText="View hotels in Miami" href="/listing" />
          <ThemeCard imageSrc={imageUrl("istanbul-hotel") ?? ""} imageAlt="Turkish Mediterranean hotel exterior with flowers" subtitle="Istanbul, Turkey" title="Bosphorus Villas" linkText="View hotels in Istanbul" href="/listing" />
        </div>
      </section>

      {/* ── Newsletter Banner ── */}
      <section className="page-Home__newsletter" data-section="newsletter">
        <img className="page-Home__newsletter-image" src={imageUrl("register") ?? ""} alt="Tropical palm leaves and woven rattan pendant lamp in a conservatory" />
        <div className="page-Home__newsletter-overlay" />
        <div className="page-Home__newsletter-content">
          <div className="page-Home__newsletter-text">
            <Text as="h2" variant="title">Join the Atelier Circle</Text>
            <Text as="p" variant="body">Receive weekly architectural inspiration, private member offers, and early access to our newest curated sanctuaries.</Text>
          </div>
          <button className="page-Home__newsletter-register">Register</button>
        </div>
      </section>

      {/* ── Inspiration ── */}
      <section className="page-Home__inspiration" data-section="inspiration">
        <div className="page-Home__container">
          <h2 className="page-Home__inspiration-heading">Inspiration for future getaways</h2>
          <div className="page-Home__inspiration-tabs">
            {["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"].map((tab) => (
              <button
                key={tab}
                className={`page-Home__inspiration-tab${tab === "Popular" ? " page-Home__inspiration-tab--active" : ""}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="page-Home__inspiration-grid">
            {[
              { city: "Washington", type: "Apartment rentals" },
              { city: "West Palm Beach", type: "Cottage rentals" },
              { city: "Savannah", type: "Villa rentals" },
              { city: "Manhattan", type: "Vacation rentals" },
              { city: "Kansas City", type: "Apartment rentals" },
              { city: "Destin", type: "House rentals" },
              { city: "Amsterdam", type: "Cabin rentals" },
              { city: "St. Petersburg", type: "Vacation rentals" },
              { city: "Las Vegas", type: "House rentals" },
              { city: "Cartagena", type: "Villa rentals" },
              { city: "Milan", type: "Condo rentals" },
              { city: "Pocono Mountains", type: "Monthly Rentals" },
              { city: "Sacramento", type: "Apartment rentals" },
              { city: "Jersey City", type: "House rentals" },
              { city: "Broken Bow", type: "Cottage rentals" },
              { city: "Osaka", type: "House rentals" },
              { city: "Sarasota", type: "House rentals" },
            ].map((item) => (
              <div key={item.city} className="page-Home__inspiration-item">
                <a className="page-Home__inspiration-item-city" href="/listing">{item.city}</a>
                <span className="page-Home__inspiration-item-type">{item.type}</span>
              </div>
            ))}
            <button className="page-Home__inspiration-show-more">
              Show more
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="page-Home__footer" data-section="footer">
        <div className="page-Home__container">
          <div className="page-Home__footer-columns">
            <div className="page-Home__footer-column">
              <Text as="h3" variant="body-sm">Support</Text>
              <Link variant="legal" size="small" href="#">Help Center</Link>
              <Link variant="legal" size="small" href="#">Get help with a safety issue</Link>
              <Link variant="legal" size="small" href="#">AirCover</Link>
              <Link variant="legal" size="small" href="#">Travel insurance</Link>
              <Link variant="legal" size="small" href="#">Anti-discrimination</Link>
              <Link variant="legal" size="small" href="#">Disability support</Link>
              <Link variant="legal" size="small" href="#">Cancellation options</Link>
              <Link variant="legal" size="small" href="#">Report neighborhood concern</Link>
            </div>
            <div className="page-Home__footer-column">
              <Text as="h3" variant="body-sm">Hosting</Text>
              <Link variant="legal" size="small" href="#">Airbnb your home</Link>
              <Link variant="legal" size="small" href="#">Airbnb your hotel</Link>
              <Link variant="legal" size="small" href="#">Airbnb your experience</Link>
              <Link variant="legal" size="small" href="#">Airbnb your service</Link>
              <Link variant="legal" size="small" href="#">AirCover for Hosts</Link>
              <Link variant="legal" size="small" href="#">Earnings Protection</Link>
              <Link variant="legal" size="small" href="#">Hosting resources</Link>
              <Link variant="legal" size="small" href="#">Community Center</Link>
              <Link variant="legal" size="small" href="#">Hosting responsibly</Link>
              <Link variant="legal" size="small" href="#">Airbnb-friendly apartments</Link>
              <Link variant="legal" size="small" href="#">Join a free hosting class</Link>
              <Link variant="legal" size="small" href="#">Find a co-host</Link>
              <Link variant="legal" size="small" href="#">Refer a host</Link>
            </div>
            <div className="page-Home__footer-column">
              <Text as="h3" variant="body-sm">Airbnb</Text>
              <Link variant="legal" size="small" href="#">2026 Summer Release</Link>
              <Link variant="legal" size="small" href="#">Newsroom</Link>
              <Link variant="legal" size="small" href="#">Careers</Link>
              <Link variant="legal" size="small" href="#">Investors</Link>
              <Link variant="legal" size="small" href="#">Gift cards</Link>
              <Link variant="legal" size="small" href="#">Airbnb.org emergency stays</Link>
            </div>
          </div>
          <div className="page-Home__footer-bottom">
            <p className="page-Home__footer-bottom-text">
              © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices
              <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
                <rect width="26" height="12" rx="6" fill="#0066FF"/>
                <path d="M7 6L11 10L19 3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </p>
            <div className="page-Home__footer-locale">
              <a className="page-Home__footer-locale-item" href="#">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="#141414" strokeWidth="1.5"/>
                  <ellipse cx="8" cy="8" rx="3" ry="7" stroke="#141414" strokeWidth="1.5"/>
                  <line x1="1" y1="8" x2="15" y2="8" stroke="#141414" strokeWidth="1.5"/>
                </svg>
                English (US)
              </a>
              <a className="page-Home__footer-locale-item" href="#">₩ KRW</a>
              <div className="page-Home__footer-social">
                <a href="#" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="9" fill="#141414"/>
                    <path d="M11 9H10V13H8.5V9H7.5V7.5H8.5V6.5C8.5 5.12 9.38 4.5 10.5 4.5H11.5V6H10.75C10.2 6 10 6.2 10 6.75V7.5H11.5L11 9Z" fill="#FFFFFF"/>
                  </svg>
                </a>
                <a href="#" aria-label="X">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 4L14 14M14 4L4 14" stroke="#141414" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="2" y="2" width="14" height="14" rx="4" stroke="#141414" strokeWidth="1.5"/>
                    <circle cx="9" cy="9" r="3.5" stroke="#141414" strokeWidth="1.5"/>
                    <circle cx="13.5" cy="4.5" r="1" fill="#141414"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}