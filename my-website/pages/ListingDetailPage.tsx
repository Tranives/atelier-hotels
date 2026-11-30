// ds-page-plan: docs/plans/pages/AtelierHotels.md 45c425545d1ac841d9c3cf75c4a219c5b5a4d41c070514ee71bf855d0564f77e
import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./ListingDetailPage.css";

export default function ListingDetailPage() {
  const sidebarSections = [
    { id: "overview", label: "Overview" },
    { id: "rooms", label: "Rooms" },
    { id: "fact-sheet", label: "Fact Sheet" },
    { id: "design-culture", label: "Design & Culture" },
  ];
  const [activeSection, setActiveSection] = useState("overview");
  const [isOverHero, setIsOverHero] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
      if (heroRef.current) {
        setIsOverHero(window.scrollY < heroRef.current.offsetHeight - 100);
      }
      for (const section of sidebarSections) {
        const el = document.getElementById(`section-${section.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom > 200) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="page-ListingDetail">
      {/* ── Hero Section ── */}
      <section ref={heroRef} className="page-ListingDetail__hero">
        <img className="page-ListingDetail__hero-image" src={imageUrl("egypt-full-view") ?? ""} alt="Al-Bahr Desert Oasis pool at sunset with palm trees" />
        <div className="page-ListingDetail__hero-overlay" />

        {/* Transparent Header */}
        <header className="page-ListingDetail__header">
          <a href="/" className="page-ListingDetail__header-brand">ATELIER HOTELS</a>
          <div className="page-ListingDetail__header-search">
            <span className="page-ListingDetail__header-search-field">Anywhere</span>
            <div className="page-ListingDetail__header-search-divider" />
            <span className="page-ListingDetail__header-search-field">Any week</span>
            <div className="page-ListingDetail__header-search-divider" />
            <span className="page-ListingDetail__header-search-field">Add guests</span>
            <button className="page-ListingDetail__header-search-btn" aria-label="Search">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="#FFFFFF" strokeWidth="2"/>
                <line x1="11" y1="11" x2="15" y2="15" stroke="#FFFFFF" strokeWidth="2"/>
              </svg>
            </button>
          </div>
          <div className="page-ListingDetail__header-actions">
            <button className="page-ListingDetail__header-host-btn">Become a Host</button>
            <button className="page-ListingDetail__header-icon-btn" aria-label="Language">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
            <button className="page-ListingDetail__header-user-pill" aria-label="User menu">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <line x1="0" y1="1" x2="14" y2="1" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="0" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="0" y1="9" x2="14" y2="9" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <span style={{width:28,height:28,borderRadius:"50%",background:"#717171",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
                <svg width="16" height="16" viewBox="0 0 30 30" fill="none">
                  <circle cx="15" cy="12" r="5" fill="#FFFFFF"/>
                  <path d="M5 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="#FFFFFF"/>
                </svg>
              </span>
            </button>
          </div>
        </header>

        {/* Hero Title */}
        <div className="page-ListingDetail__hero-content">
          <h1 className="page-ListingDetail__hero-title">Al-Bahr Desert Oasis<br />&amp; Pool Suites</h1>
          <p className="page-ListingDetail__hero-subtitle">Sahl Hasheesh, Red Sea · Egypt</p>
        </div>

        {/* View Images Button */}
        <button className="page-ListingDetail__view-images-btn">View Images</button>

        {/* Nav Links Overlaid on Hero (white, fade out on scroll) */}
        <nav className={`page-ListingDetail__hero-nav${!isOverHero ? " page-ListingDetail__hero-nav--hidden" : ""}`}>
          {sidebarSections.map((section) => (
            <button
              key={section.id}
              className={`page-ListingDetail__hero-nav-link${activeSection === section.id ? " page-ListingDetail__hero-nav-link--active" : ""}`}
              onClick={() => scrollToSection(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </section>

      {/* ── Sticky Header (appears on scroll) ── */}
      <header className={`page-ListingDetail__sticky-header${isScrolled ? " page-ListingDetail__sticky-header--visible" : ""}`}>
        <a href="/" className="page-ListingDetail__sticky-brand">ATELIER HOTELS</a>
        <div className="page-ListingDetail__sticky-search">
          <span className="page-ListingDetail__sticky-search-field">Anywhere</span>
          <div className="page-ListingDetail__sticky-search-divider" />
          <span className="page-ListingDetail__sticky-search-field">Any week</span>
          <div className="page-ListingDetail__sticky-search-divider" />
          <span className="page-ListingDetail__sticky-search-field">Add guests</span>
          <button className="page-ListingDetail__sticky-search-btn" aria-label="Search">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="#FFFFFF" strokeWidth="2"/>
              <line x1="11" y1="11" x2="15" y2="15" stroke="#FFFFFF" strokeWidth="2"/>
            </svg>
          </button>
        </div>
        <div className="page-ListingDetail__sticky-actions">
          <button className="page-ListingDetail__sticky-host-btn">Become a Host</button>
          <button className="page-ListingDetail__sticky-icon-btn" aria-label="Language">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
          <button className="page-ListingDetail__sticky-user-pill" aria-label="User menu">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <line x1="0" y1="1" x2="14" y2="1" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="0" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="0" y1="9" x2="14" y2="9" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <span style={{width:28,height:28,borderRadius:"50%",background:"#717171",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
              <svg width="16" height="16" viewBox="0 0 30 30" fill="none">
                <circle cx="15" cy="12" r="5" fill="#FFFFFF"/>
                <path d="M5 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="#FFFFFF"/>
              </svg>
            </span>
          </button>
        </div>
      </header>

      {/* ── 2-Column Editorial Grid ── */}
      <div className="page-ListingDetail__layout">
        {/* Left Column: Sticky Sidebar */}
        <aside className="page-ListingDetail__sidebar">
          <nav className={`page-ListingDetail__sidebar-nav${isOverHero ? " page-ListingDetail__sidebar-nav--hidden" : ""}`}>
            {sidebarSections.map((section) => (
              <button
                key={section.id}
                className={`page-ListingDetail__sidebar-link${activeSection === section.id ? " page-ListingDetail__sidebar-link--active" : ""}`}
                onClick={() => scrollToSection(section.id)}
              >
                {section.label}
              </button>
            ))}
          </nav>
          <div className="page-ListingDetail__sidebar-actions">
            <button className="page-ListingDetail__view-map-btn">View Map</button>
            <button className="page-ListingDetail__book-now-btn">Book Now</button>
          </div>
        </aside>

        {/* Right Column: Content Sections */}
        <div className="page-ListingDetail__content">
          {/* Section 1: Overview */}
          <section id="section-overview" className="page-ListingDetail__section">
            <h2 className="page-ListingDetail__overview-heading">A modernist desert sanctuary by the sea.</h2>
            <p className="page-ListingDetail__overview-desc">Set along Sahl Hasheesh, sunlit arches, palm-fringed pools, and open-air living create an effortless coastal retreat.</p>
            <div className="page-ListingDetail__overview-cards">
              <div className="page-ListingDetail__overview-card">
                <img className="page-ListingDetail__overview-card-img" src={imageUrl("detail-overview") ?? ""} alt="Sunlit arched corridor" />
                <span className="page-ListingDetail__overview-card-category">Architecture</span>
                <h3 className="page-ListingDetail__overview-card-title">Sunlit Arches</h3>
                <button className="page-ListingDetail__overview-card-link">Explore exterior</button>
              </div>
              <div className="page-ListingDetail__overview-card">
                <img className="page-ListingDetail__overview-card-img" src={imageUrl("detail-overview-02") ?? ""} alt="Coastal terrace with thatched umbrella" />
                <span className="page-ListingDetail__overview-card-category">Dining</span>
                <h3 className="page-ListingDetail__overview-card-title">Coastal Terrace</h3>
                <button className="page-ListingDetail__overview-card-link">Explore dining</button>
              </div>
              <div className="page-ListingDetail__overview-card">
                <img className="page-ListingDetail__overview-card-img" src={imageUrl("detail-overview-03") ?? ""} alt="Palm spa poolside" />
                <span className="page-ListingDetail__overview-card-category">Wellness</span>
                <h3 className="page-ListingDetail__overview-card-title">Palm Spa</h3>
                <button className="page-ListingDetail__overview-card-link">Explore spa</button>
              </div>
            </div>
          </section>

          {/* Section 2: Rooms */}
          <section id="section-rooms" className="page-ListingDetail__section">
            <h2 className="page-ListingDetail__section-title">Rooms</h2>
            <div className="page-ListingDetail__rooms-grid">
              <div className="page-ListingDetail__room-card">
                <div className="page-ListingDetail__room-card-img-wrap">
                  <img className="page-ListingDetail__room-card-img" src={imageUrl("egypt-room") ?? ""} alt="Palm Courtyard Pool Suite" />
                  <span className="page-ListingDetail__room-card-badge">Editor's Pick</span>
                </div>
                <div className="page-ListingDetail__room-card-header">
                  <h3 className="page-ListingDetail__room-card-title">Palm Courtyard Pool Suite</h3>
                  <span className="page-ListingDetail__room-card-rating">★ 4.96 (128)</span>
                </div>
                <p className="page-ListingDetail__room-card-subtitle">Garden terrace &amp; plunge pool access</p>
                <p className="page-ListingDetail__room-card-bed">1 king bed</p>
                <p className="page-ListingDetail__room-card-dates">Nov 12 – 17</p>
                <p className="page-ListingDetail__room-card-price">
                  <span className="page-ListingDetail__room-price-original">$520</span>
                  <span className="page-ListingDetail__room-price-current">$460</span>
                  <span className="page-ListingDetail__room-price-unit">night · $2,300 total</span>
                </p>
              </div>
              <div className="page-ListingDetail__room-card">
                <div className="page-ListingDetail__room-card-img-wrap">
                  <img className="page-ListingDetail__room-card-img" src={imageUrl("eygpt-room-02") ?? ""} alt="Red Sea Panoramic King Suite" />
                  <span className="page-ListingDetail__room-card-badge">Oceanfront</span>
                </div>
                <div className="page-ListingDetail__room-card-header">
                  <h3 className="page-ListingDetail__room-card-title">Red Sea Panoramic King Suite</h3>
                  <span className="page-ListingDetail__room-card-rating">★ 4.92 (94)</span>
                </div>
                <p className="page-ListingDetail__room-card-subtitle">Private sea-view balcony &amp; lounge</p>
                <p className="page-ListingDetail__room-card-bed">1 king bed</p>
                <p className="page-ListingDetail__room-card-dates">Nov 12 – 17</p>
                <p className="page-ListingDetail__room-card-price">
                  <span className="page-ListingDetail__room-price-original">$440</span>
                  <span className="page-ListingDetail__room-price-current">$390</span>
                  <span className="page-ListingDetail__room-price-unit">night · $1,950 total</span>
                </p>
              </div>
              <div className="page-ListingDetail__room-card">
                <div className="page-ListingDetail__room-card-img-wrap">
                  <img className="page-ListingDetail__room-card-img" src={imageUrl("eygpt-room-03") ?? ""} alt="Dune Horizon Suite" />
                </div>
                <div className="page-ListingDetail__room-card-header">
                  <h3 className="page-ListingDetail__room-card-title">Dune Horizon Suite</h3>
                  <span className="page-ListingDetail__room-card-rating">★ 4.89 (76)</span>
                </div>
                <p className="page-ListingDetail__room-card-subtitle">Floor-to-ceiling dunes &amp; reading nook</p>
                <p className="page-ListingDetail__room-card-bed">1 queen bed</p>
                <p className="page-ListingDetail__room-card-dates">Nov 12 – 17</p>
                <p className="page-ListingDetail__room-card-price">
                  <span className="page-ListingDetail__room-price-original">$480</span>
                  <span className="page-ListingDetail__room-price-current">$430</span>
                  <span className="page-ListingDetail__room-price-unit">night · $2,150 total</span>
                </p>
              </div>
            </div>
            <Link variant="subtle-chevron" size="medium" hasIcon={true} href="/listing">Show more</Link>
          </section>

          {/* Section 3: Fact Sheet */}
          <section id="section-fact-sheet" className="page-ListingDetail__section">
            <h2 className="page-ListingDetail__section-title">Fact Sheet</h2>
            <div className="page-ListingDetail__fact-sheet-grid">
              <div className="page-ListingDetail__fact-sheet-col">
                <h4>Location</h4>
                <p>Situated along the tranquil bay of Sahl Hasheesh on Egypt's Red Sea coast, the hotel overlooks crystal-clear waters and golden desert dunes.</p>
              </div>
              <div className="page-ListingDetail__fact-sheet-col">
                <h4>Transportation Options</h4>
                <ul>
                  <li>HRG – Hurghada International Airport (25km)</li>
                  <li>Sahl Hasheesh Marina Pier (1.5km)</li>
                  <li>Private Chauffeur Transfer available</li>
                </ul>
                <h4 style={{marginTop:24}}>Basic Information</h4>
                <p>Check-in: 15:00 · Check-out: 12:00<br />Number of rooms: 68</p>
              </div>
              <div className="page-ListingDetail__fact-sheet-col">
                <h4>Hotel Policies</h4>
                <ul>
                  <li>No smoking indoors</li>
                  <li>Pets allowed on request</li>
                  <li>Quiet hours: 22:00 – 07:00</li>
                  <li>Free cancellation up to 48h before check-in</li>
                </ul>
              </div>
            </div>
            <Link variant="subtle-chevron" size="medium" hasIcon={true} href="/listing">Show more</Link>
          </section>

          {/* Section 4: Design & Culture */}
          <section id="section-design-culture" className="page-ListingDetail__section">
            <h2 className="page-ListingDetail__section-title">Design &amp; Culture</h2>
            <div className="page-ListingDetail__design-layout">
              <div>
                <p className="page-ListingDetail__design-left-label">Studio Al-Bahr</p>
                <img className="page-ListingDetail__design-left-img" src={imageUrl("detail-culture") ?? ""} alt="Twilight pool at Al-Bahr Desert Oasis" />
              </div>
              <div>
                <p className="page-ListingDetail__design-right-label">Design Philosophy</p>
                <h3 className="page-ListingDetail__design-right-heading">Sunlit desert modernism meets coastal tranquility.</h3>
                <p className="page-ListingDetail__design-right-body">Minimalist, airy, and grounded in coastal heritage, the hotel's design uses warm natural textures and shaded archways to create an unhurried sanctuary. Open-air courtyards frame shifting twilight reflections across the water, while guest suites incorporate hand-carved limestone, woven palm-leaf screens, aged cedar wood, and brushed bronze accents — celebrating Egyptian craftsmanship and sustainable desert architecture.</p>
                <button className="page-ListingDetail__design-right-more">Show more ›</button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ── Inspiration ── */}
      <section className="page-ListingDetail__inspiration">
        <div className="page-ListingDetail__inspiration-inner">
          <h2 className="page-ListingDetail__section-title">Inspiration for future getaways</h2>
          <div className="page-ListingDetail__inspiration-grid">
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
      <footer className="page-ListingDetail__footer">
        <div className="page-ListingDetail__footer-inner">
          <div className="page-ListingDetail__footer-columns">
            <div className="page-ListingDetail__footer-column">
              <h4>Support</h4>
              <Link variant="legal" size="small" href="#">Help Center</Link>
              <Link variant="legal" size="small" href="#">Get help with a safety issue</Link>
              <Link variant="legal" size="small" href="#">AirCover</Link>
              <Link variant="legal" size="small" href="#">Travel insurance</Link>
              <Link variant="legal" size="small" href="#">Anti-discrimination</Link>
              <Link variant="legal" size="small" href="#">Disability support</Link>
              <Link variant="legal" size="small" href="#">Cancellation options</Link>
              <Link variant="legal" size="small" href="#">Report neighborhood concern</Link>
            </div>
            <div className="page-ListingDetail__footer-column">
              <h4>Hosting</h4>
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
            <div className="page-ListingDetail__footer-column">
              <h4>Airbnb</h4>
              <Link variant="legal" size="small" href="#">2026 Summer Release</Link>
              <Link variant="legal" size="small" href="#">Newsroom</Link>
              <Link variant="legal" size="small" href="#">Careers</Link>
              <Link variant="legal" size="small" href="#">Investors</Link>
              <Link variant="legal" size="small" href="#">Gift cards</Link>
              <Link variant="legal" size="small" href="#">Airbnb.org emergency stays</Link>
            </div>
          </div>
          <div className="page-ListingDetail__footer-bottom">
            <p>© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</p>
            <div className="page-ListingDetail__footer-locale">
              <Link variant="legal" size="small" href="#">English (US)</Link>
              <Link variant="legal" size="small" href="#">₩ KRW</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
