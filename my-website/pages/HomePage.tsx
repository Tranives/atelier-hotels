// ds-page-plan: docs/plans/pages/AtelierHotels.md 280af987b4ed5d5a63bd79912e0278b92f46967c225068db15cbd7759b34e985
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { CategoryIcon } from "@/components/CategoryIcon";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { Search } from "@/components/Search";
import { Text } from "@/components/Text";
import { ThemeCard } from "@/components/ThemeCard";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";

const categoriesPage1 = [
  { key: "all", label: "All", icon: "all" as const },
  { key: "new-hotel", label: "New Hotel", icon: "new-hotel" as const },
  { key: "beach", label: "Beach", icon: "beach" as const },
  { key: "mountain", label: "Mountain", icon: "mountain" as const },
  { key: "family-friendly", label: "Family Friendly", icon: "family-friendly" as const },
];

const categoriesPage2 = [
  { key: "pet", label: "Pet Friendly", icon: "pet" as const },
  { key: "country-side", label: "Country Side", icon: "country-side" as const },
  { key: "historical", label: "Historical", icon: "historical" as const },
  { key: "city", label: "City", icon: "city" as const },
  { key: "artistic", label: "Artistic", icon: "artistic" as const },
];

const spotlightData: Record<string, { image: string; title: string; location: string; cards: { title: string; subtitle: string; dateRange: string; price: string; rating: number; reviewCount: number }[] }> = {
  egypt: {
    image: "barney-goodman-7ww-b-hpc2w-unsplash",
    title: "Al-Bahr Desert Oasis & Pool Suites",
    location: "Sahl Hasheesh, Red Sea · Egypt",
    cards: [
      { title: "Palm Courtyard Pool Suite", subtitle: "Garden terrace & plunge pool access", dateRange: "Nov 12 – 17", price: "$460 night", rating: 4.96, reviewCount: 128 },
      { title: "Red Sea Panoramic King Suite", subtitle: "Private sea-view balcony & lounge", dateRange: "Nov 12 – 17", price: "$390 night", rating: 4.92, reviewCount: 94 },
    ],
  },
  japan: {
    image: "filiz-elaerts-58apueld3ec-unsplash",
    title: "Naoshima Concrete Sea Sanctuary",
    location: "Higashiyama, Kyoto · Japan",
    cards: [
      { title: "Zen Garden Onsen Suite", subtitle: "Private rock bath & tatami lounge", dateRange: "Dec 3 – 8", price: "$510 night", rating: 4.98, reviewCount: 164 },
      { title: "Sea-View Minimalist Room", subtitle: "Floor-to-ceiling ocean panorama", dateRange: "Dec 3 – 8", price: "$480 night", rating: 4.95, reviewCount: 137 },
    ],
  },
  switzerland: {
    image: "linus-mimietz-p3uwyaujtqo-unsplash",
    title: "Vals Thermal Stone Alpine Lodge",
    location: "Vals, Graubünden · Switzerland",
    cards: [
      { title: "Alpine Stone Thermal Suite", subtitle: "Private hot spring & mountain view", dateRange: "Jan 15 – 20", price: "$560 night", rating: 4.97, reviewCount: 142 },
      { title: "Glacier View Chalet Room", subtitle: "Panoramic alpine meadow outlook", dateRange: "Jan 15 – 20", price: "$520 night", rating: 4.94, reviewCount: 118 },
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
      if (heroRef.current) {
        setIsScrolled(window.scrollY > heroRef.current.offsetHeight - 80);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentCategories = categoryPage === 1 ? categoriesPage1 : categoriesPage2;
  const spotlight = spotlightData[activeCountry]!;

  return (
    <main className="page-Home">
      {/* ── Transparent Overlaid Top Header ── */}
      <header className="page-Home__top-header">
        <div className="page-Home__top-header-inner">
          <span className="page-Home__brand">ATELIER HOTELS</span>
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

      {/* ── Hero Section ── */}
      <section ref={heroRef} className="page-Home__hero" data-section="hero">
        <img
          className="page-Home__hero-image"
          src={imageUrl("visualsofdana-t5pl6cien-i-unsplash") ?? ""}
          alt="Aerial tropical wooden deck with infinity pool overlooking turquoise ocean"
        />
        <div className="page-Home__hero-overlay" />
        <div className="page-Home__hero-content">
          <Text as="h1" variant="title">Stay in the World's Most Architectural Boutique Hotels.</Text>
          <div className="page-Home__search-pill">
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

      {/* ── Category Filter Bar — Full Width ── */}
      <section className="page-Home__categories" data-section="categories">
        <div className="page-Home__cat-items-full">
          {currentCategories.map((cat) => (
            <button
              key={cat.key}
              className={`page-Home__cat-item${activeCategory === cat.key ? " page-Home__cat-item--active" : ""}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              <CategoryIcon name={cat.icon} size="lg" decorative={true} />
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
        <button
          className={`page-Home__cat-arrow${categoryPage === 2 ? " page-Home__cat-arrow--hidden" : ""}`}
          onClick={() => setCategoryPage(2)}
          aria-label="Next categories"
        >
          &gt;
        </button>
      </section>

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
              <h3 className="page-Home__spotlight-title">Al-Bahr Desert Oasis &amp; Pool Suites</h3>
              <p className="page-Home__spotlight-subtitle">Sahl Hasheesh, Red Sea · Egypt</p>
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
                        src={imageUrl(i === 0 ? "chris-curry-zdfd9a3wjww-unsplash" : "anna-keibalo-bd0vqe09sn0-unsplash") ?? ""}
                        alt={card.title}
                      />
                      <span className="page-Home__suite-badge">{i === 0 ? "Editor's Pick" : "Oceanfront"}</span>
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
                        <span className="page-Home__suite-rating">★ {card.rating.toFixed(2)} ({card.reviewCount})</span>
                      </div>
                      <p className="page-Home__suite-card-subtitle">{card.subtitle}</p>
                      <p className="page-Home__suite-card-bed">1 king bed</p>
                      <p className="page-Home__suite-card-dates">{card.dateRange}</p>
                      <p className="page-Home__suite-card-price">
                        <span className="page-Home__suite-price-original">$520</span>
                        <span className="page-Home__suite-price-current">$460</span>
                        <span className="page-Home__suite-price-unit">night · $2,300 total</span>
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
          <ThemeCard imageSrc={imageUrl("maria-orlova-b37mdypzdjm-unsplash") ?? ""} imageAlt="Terracotta corridor with arches and plants in Marrakech" subtitle="Marrakech, Morocco" title="Terracotta Sanctuary" linkText="View hotels in Marrakech" href="/listing" />
          <ThemeCard imageSrc={imageUrl("valeriia-bugaiova-pphgehz1uk-unsplash") ?? ""} imageAlt="Dog wearing a bathrobe on a hotel bed" subtitle="Cotswolds, England" title="Paws & Pillows" linkText="View pet-friendly hotels" href="/listing" />
          <ThemeCard imageSrc={imageUrl("joana-abreu-btkvezsopb4-unsplash") ?? ""} imageAlt="Candlelit brick-wall dessert table in Tuscany" subtitle="Tuscany, Italy" title="Culinary Estates" linkText="View hotels in Tuscany" href="/listing" />
          <ThemeCard imageSrc={imageUrl("omar-m39kb1xmj0u-unsplash") ?? ""} imageAlt="Wooden beachfront hut with white curtains overlooking ocean" subtitle="Tulum, Mexico" title="Sea Gazing Retreats" linkText="View hotels in Tulum" href="/listing" />
          <ThemeCard imageSrc={imageUrl("christian-vasile-syhzicz5ma-unsplash") ?? ""} imageAlt="Art Deco hotel exterior in Miami Beach" subtitle="Miami Beach, Florida" title="Art Deco Icons" linkText="View hotels in Miami" href="/listing" />
          <ThemeCard imageSrc={imageUrl("hossein-soltanloo-5vcbre-btmk-unsplash") ?? ""} imageAlt="Turkish Mediterranean hotel exterior with flowers" subtitle="Istanbul, Turkey" title="Bosphorus Villas" linkText="View hotels in Istanbul" href="/listing" />
        </div>
      </section>

      {/* ── Newsletter Banner ── */}
      <section className="page-Home__newsletter" data-section="newsletter">
        <img className="page-Home__newsletter-image" src={imageUrl("omar-m39kb1xmj0u-unsplash") ?? ""} alt="Wooden beachfront hut with white curtains and ocean view" />
        <div className="page-Home__newsletter-overlay" />
        <div className="page-Home__newsletter-content">
          <div className="page-Home__newsletter-text">
            <Text as="h2" variant="title">Join the Atelier Circle</Text>
            <Text as="p" variant="body">Receive weekly architectural inspiration, private member offers, and early access to our newest curated sanctuaries.</Text>
          </div>
          <Button variant="secondary" size="small">Register</Button>
        </div>
      </section>

      {/* ── Inspiration ── */}
      <section className="page-Home__inspiration" data-section="inspiration">
        <div className="page-Home__container">
          <Text as="h2" variant="title">Inspiration for future getaways</Text>
          <div className="page-Home__inspiration-grid">
            <Link variant="subtle" size="small" href="/listing">Washington / Apartment rentals</Link>
            <Link variant="subtle" size="small" href="/listing">West Palm Beach / Cottage rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Savannah / Villa rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Manhattan / Vacation rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Kansas City / Apartment rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Destin / House rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Amsterdam / Cabin rentals</Link>
            <Link variant="subtle" size="small" href="/listing">St. Petersburg / Vacation rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Milan / Condo rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Pocono Mountains / Monthly Rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Sacramento / Apartment rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Jersey City / House rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Broken Bow / Cottage rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Osaka / House rentals</Link>
            <Link variant="subtle" size="small" href="/listing">Sarasota / House rentals</Link>
            <Link variant="subtle-chevron" size="medium" hasIcon={true} href="/listing">Show more</Link>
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
            <Text as="p" variant="body-sm" tone="secondary">© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</Text>
            <div className="page-Home__footer-locale">
              <Link variant="legal" size="small" href="#">English (US)</Link>
              <Link variant="legal" size="small" href="#">₩ KRW</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}