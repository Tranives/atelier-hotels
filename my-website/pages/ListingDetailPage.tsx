// ds-page-plan: docs/plans/pages/AtelierHotels.md 280af987b4ed5d5a63bd79912e0278b92f46967c225068db15cbd7759b34e985
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./ListingDetailPage.css";

const sidebarSections = [
  { id: "overview", label: "Overview" },
  { id: "rooms", label: "Rooms" },
  { id: "fact-sheet", label: "Fact Sheet" },
  { id: "design-culture", label: "Design & Culture" },
];

export default function ListingDetailPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        setIsScrolled(window.scrollY > heroRef.current.offsetHeight - 120);
      }
      // Scroll spy: find which section is currently in view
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
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="page-ListingDetail">
      {/* Navigation */}
      <Navigation variant="main" brandName="ATELIER HOTELS" />

      {/* Hero Section */}
      <section ref={heroRef} className="page-ListingDetail__hero" data-section="hero">
        <img
          className="page-ListingDetail__hero-image"
          src={imageUrl("barney-goodman-7ww-b-hpc2w-unsplash")}
          alt="Tropical pool deck with ocean view at Al-Bahr Desert Oasis"
        />
        <div className="page-ListingDetail__hero-overlay" />
        <div className="page-ListingDetail__hero-content">
          <Text as="h1" variant="title">Al-Bahr Desert Oasis & Pool Suites</Text>
          <Text as="p" variant="body">Sahl Hasheesh, Red Sea · Egypt</Text>
        </div>
        {/* Sticky Sidebar */}
        <div className={`page-ListingDetail__sidebar${isScrolled ? " page-ListingDetail__sidebar--scrolled" : ""}`}>
          <nav className="page-ListingDetail__sidebar-nav">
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
            <Button variant="secondary" size="small">View Map</Button>
            <Button variant="primary" size="small">Book Now</Button>
          </div>
        </div>
      </section>

      {/* Overview / Intro */}
      <section id="section-overview" className="page-ListingDetail__intro" data-section="intro">
        <div className="page-ListingDetail__container">
          <Text as="h2" variant="title">A modernist desert sanctuary by the sea.</Text>
          <Text as="p" variant="body">Set along Sahl Hasheesh, sunlit arches, palm-fringed pools, and open-air living create an effortless coastal retreat.</Text>
          <div className="page-ListingDetail__intro-cards">
            <Card variant="default" title="Sunlit Arches" subtitle="Explore interior" imageSrc="" />
            <Card variant="default" title="Coastal Terrace" subtitle="Explore dining" imageSrc="" />
            <Card variant="default" title="Palm Spa" subtitle="Explore spa" imageSrc="" />
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="section-rooms" className="page-ListingDetail__rooms" data-section="rooms">
        <div className="page-ListingDetail__container">
          <Text as="h2" variant="title">Rooms</Text>
          <div className="page-ListingDetail__rooms-grid">
            <Card variant="default" title="Palm Courtyard Pool Suite" subtitle="Garden terrace & plunge pool access" dateRange="Nov 12 – 17" price="$460 night" rating={4.96} reviewCount={128} imageSrc="" />
            <Card variant="default" title="Red Sea Panoramic King Suite" subtitle="Private sea-view balcony & lounge" dateRange="Nov 12 – 17" price="$390 night" rating={4.92} reviewCount={94} imageSrc="" />
            <Card variant="default" title="Dune Horizon Suite" subtitle="Floor-to-ceiling dunes & reading nook" dateRange="Nov 12 – 17" price="$430 night" rating={4.89} reviewCount={76} imageSrc="" />
          </div>
          <Link variant="subtle-chevron" size="medium" hasIcon={true} href="/listing">Show more</Link>
        </div>
      </section>

      {/* Fact Sheet */}
      <section id="section-fact-sheet" className="page-ListingDetail__fact-sheet" data-section="fact-sheet">
        <div className="page-ListingDetail__container">
          <Text as="h2" variant="title">Fact Sheet</Text>
          <div className="page-ListingDetail__fact-sheet-grid">
            <div className="page-ListingDetail__fact-sheet-col">
              <Text as="h3" variant="body-sm">Location</Text>
              <Text as="p" variant="body">Situated along the tranquil bay of Sahl Hasheesh on Egypt's Red Sea coast, the hotel overlooks crystal-clear waters and golden desert dunes.</Text>
            </div>
            <div className="page-ListingDetail__fact-sheet-col">
              <Text as="h3" variant="body-sm">Transportation Options</Text>
              <Text as="p" variant="body">HRG – Hurghada International Airport (25km). Sahl Hasheesh Marina Pier (1.5km). Private Chauffeur Transfer available.</Text>
            </div>
            <div className="page-ListingDetail__fact-sheet-col">
              <Text as="h3" variant="body-sm">Hotel Features</Text>
              <Text as="p" variant="body">Private Red Sea beachfront & coral reef. Infinity palm pool & sunset rooftop lounge. Modernist desert architecture & thermal spa.</Text>
            </div>
          </div>
          <div className="page-ListingDetail__fact-sheet-basic">
            <Text as="h3" variant="body-sm">Basic Information</Text>
            <Text as="p" variant="body">Check-in: 15:00 · Check-out: 12:00 · Number of rooms: 68</Text>
          </div>
          <Link variant="subtle-chevron" size="medium" hasIcon={true} href="/listing">Show more</Link>
        </div>
      </section>

      {/* Design & Culture */}
      <section id="section-design-culture" className="page-ListingDetail__design-culture" data-section="design-culture">
        <div className="page-ListingDetail__container">
          <Text as="h2" variant="title">Design & Culture</Text>
          <div className="page-ListingDetail__design-culture-layout">
            <img
              className="page-ListingDetail__design-culture-image"
              src={imageUrl("azzedine-rouichi-rdjrpfetdcg-unsplash")}
              alt="Rustic wooden cabin interior with cast iron stove"
            />
            <div className="page-ListingDetail__design-culture-text">
              <Text as="p" variant="body-sm" tone="secondary">Tariq El-Masry</Text>
              <Text as="h3" variant="title">Sunlit desert modernism meets coastal tranquility.</Text>
              <Text as="p" variant="body">Minimalist, airy, and grounded in coastal heritage, the hotel's design uses warm natural textures and shaded archways to create an unhurried sanctuary. Open-air courtyards frame shifting twilight reflections across the water, while guest suites incorporate hand-carved limestone, woven palm-leaf screens, aged cedar wood, and brushed bronze accents — celebrating Egyptian craftsmanship and sustainable desert architecture.</Text>
              <Link variant="subtle-chevron" size="medium" hasIcon={true} href="/listing">Show more</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Inspiration */}
      <section className="page-ListingDetail__inspiration" data-section="inspiration">
        <div className="page-ListingDetail__container">
          <Text as="h2" variant="title">Inspiration for future getaways</Text>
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

      {/* Footer */}
      <footer className="page-ListingDetail__footer" data-section="footer">
        <div className="page-ListingDetail__container">
          <div className="page-ListingDetail__footer-columns">
            <div className="page-ListingDetail__footer-column">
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
            <div className="page-ListingDetail__footer-column">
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
            <div className="page-ListingDetail__footer-column">
              <Text as="h3" variant="body-sm">Airbnb</Text>
              <Link variant="legal" size="small" href="#">2026 Summer Release</Link>
              <Link variant="legal" size="small" href="#">Newsroom</Link>
              <Link variant="legal" size="small" href="#">Careers</Link>
              <Link variant="legal" size="small" href="#">Investors</Link>
              <Link variant="legal" size="small" href="#">Gift cards</Link>
              <Link variant="legal" size="small" href="#">Airbnb.org emergency stays</Link>
            </div>
          </div>
          <div className="page-ListingDetail__footer-bottom">
            <Text as="p" variant="body-sm" tone="secondary">© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</Text>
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