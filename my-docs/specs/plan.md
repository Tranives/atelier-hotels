# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=370-2956&m=draw&t=vTAKSO9qK7OVEu2F-11
- Mood words: clean, modern, inviting

### Token intent

- Main action: Coral/pink for the primary search button and active states (from: search button color in screenshot)
- Text: Dark gray for headings and labels, medium gray for secondary text (from: listing card text hierarchy)
- Notes from the documents: The design uses rounded corners on cards and buttons, a light gray background for the inspiration section, and white cards with subtle borders.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Icon | Category filter icons (All, Homes, Hotels, Experience, Services), heart/favorite, search, user, menu | FR-002, FR-005 |
| Search | Hero search bar (Where, Check-in, Check-out, Who) | FR-001, Story 1 |
| Tabs | Accommodation type filter (Hotels, Motel, Guesthouse, Resort) and inspiration category tabs | FR-003, Story 3, Story 5 |
| Card | Property listing cards and reservation cards | FR-004, FR-006, Story 2, Story 4 |
| Text | Headings ("Start Your Trip with Airbnb", "Stay in Seoul", "Inspiration for future getaways"), labels, prices | All stories |
| Button | Search button, "Become a Host" link, "Show more" link | FR-001 |
| Link | Footer links, destination links in inspiration section | FR-008, Story 5 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Airbnb | Main landing page with search, listings, reservations, and inspiration | All stories, FR-001 to FR-008 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Icon, Link, Button | "airbnb" (logo), "Become a Host" |
| Hero | Text, Icon, Search, Button | "Start Your Trip with Airbnb"; category labels: "All", "Homes", "Hotels", "Experience", "Services"; search placeholders: "Search destinations", "Add dates", "Add dates", "Add guests" |
| Reservations | Card, Text | "Your reservation", "CANCELED", "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D" |
| Stay in Seoul | Tabs, Card, Text, Icon | "Stay in Seoul"; tabs: "Hotels", "Motel", "Guesthouse", "Resort"; card data: "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night", "4.91" |
| Inspiration | Tabs, Link, Text | "Inspiration for future getaways"; tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"; destinations: Washington / Apartment rentals, West Palm Beach / Cottage rentals, Savannah / Villa rentals, Manhattan / Vacation rentals, Kansas City / Apartment rentals, Destin / House rentals, Amsterdam / Cabin rentals, St. Petersburg / Vacation rentals, Las Vegas / House rentals, Cartagena / Villa rentals, Milan / Condo rentals, Pocono Mountains / Monthly Rentals, Sacramento / Apartment rentals, Jersey City / House rentals, Broken Bow / Cottage rentals, Osaka / House rentals, Sarasota / House rentals; "Show more" |
| Footer | Link, Text | Columns — Support: Help Center, Get help with a safety issue, AirCover, Travel insurance, Anti-discrimination, Disability support, Cancellation options, Report neighborhood concern. Hosting: Airbnb your home, Airbnb your hotel, Airbnb your experience, Airbnb your service, AirCover for Hosts, Earnings Protection, Hosting resources, Community Center, Hosting responsibly, Airbnb-friendly apartments, Join a free hosting class, Find a co-host, Refer a host. Airbnb: 2026 Summer Release, Newsroom, Careers, Investors, Gift cards, Airbnb.org emergency stays. Bottom: "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices", "English (US)", "₩ KRW" |

### Data and actions

- Search bar: demo data — entering values and pressing search shows filtered listings (no backend).
- Category icons: demo data — clicking a category filters the listing grid.
- Type tabs (Hotels / Motel / Guesthouse / Resort): demo data — clicking a tab filters the listing grid.
- Heart icon on cards: demo data — clicking toggles the favorite state visually.
- Inspiration tabs: demo data — clicking a tab updates the destination grid.
- Footer links: static — no navigation implemented yet.
- Reservation cards: static demo data showing canceled reservations.

### Assets mapped from my-assets

**Icons (my-assets/icons/):**

| File | Used for |
|---|---|
| `service-all.svg` | "All" category icon |
| `service-homes.svg` | "Homes" category icon |
| `service-stays.svg` | "Hotels" category icon (stays/hotel building) |
| `service-experiences.svg` | "Expreience" category icon |
| `service-services.svg` | "Services" category icon |
| `icon-user.svg` | User avatar in navigation |
| `icon-search.svg` | Search button icon |
| `icon-menu.svg` | Hamburger menu in navigation |
| `icon-chevron-right.svg` | Carousel navigation on property card image dots (next) |
| `icon-chevron-left.svg` | Carousel navigation on property card image dots (previous) |
| `icon-arrow-right.svg` | "Show more" link arrow in the Inspiration section |

**Images (my-assets/images/):**

| File | Used for |
|---|---|
| `Start Your Trip with Airbnb.png` | Hero section background image |
