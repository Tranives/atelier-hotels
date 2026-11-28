# Spec: Airbnb

## User stories

### Story 1 — Search for a stay (Priority: P1)

As a traveler, I want to search for accommodations by destination, dates, and number of guests so that I can find places available for my trip.

Why P1: Search is the primary action on the home page.

Acceptance scenarios:

1. Given I am on the Home page, When I enter a destination in the "Where" field, select check-in and check-out dates, add guests, and press the search button, Then I see a list of matching listings.
2. Given I am on the Home page, When I click a category icon (All, Homes, Hotels, Experience, Services), Then the listings below filter to show only that category.

### Story 2 — Browse property listings (Priority: P1)

As a traveler, I want to browse property cards with photos, location, dates, price, and rating so that I can compare options quickly.

Why P1: Browsing listings is the core discovery experience.

Acceptance scenarios:

1. Given I am on the Home page, When I scroll to the "Stay in Seoul" section, Then I see property cards in a grid, each showing an image, location name, sub-location, date range, price per night, and star rating.
2. Given I see a property card, When I click the heart icon, Then the listing is saved to my favorites.

### Story 3 — Filter listings by accommodation type (Priority: P1)

As a traveler, I want to filter the listings by type (Hotels, Motel, Guesthouse, Resort) so that I can narrow results to my preference.

Why P1: Type filtering is a prominent tab row above the listing grid.

Acceptance scenarios:

1. Given I am in the "Stay in Seoul" section, When I click a type tab (e.g., Motel), Then the listing grid updates to show only that type.

### Story 4 — View my reservations (Priority: P2)

As a traveler, I want to see my upcoming and past reservations so that I can manage my trips.

Why P2: Reservation cards appear on the home page but are secondary to search and browsing.

Acceptance scenarios:

1. Given I have reservations, When I visit the Home page, Then I see a horizontal row of reservation cards showing status, property name, and reservation code.

### Story 5 — Get inspired for future trips (Priority: P2)

As a traveler, I want to browse destination suggestions by travel style so that I can discover new places to visit.

Why P2: The "Inspiration for future getaways" section is below the main listings.

Acceptance scenarios:

1. Given I am on the Home page, When I scroll to "Inspiration for future getaways", Then I see category tabs (Popular, Arts & culture, Beach, Mountains, Outdoors, Things to do, Travel tips & inspiration, Airbnb-friendly apartments) and a grid of destination links.
2. Given I click a category tab, Then the destination grid updates to show destinations for that category.

## Edge cases

- When no listings match the search filters, show an empty state with a suggestion to broaden the search.
- When a reservation is canceled, show the "CANCELED" status label on the reservation card (as seen in the design).
- When the user has no reservations, the reservation section is hidden or shows an empty state.

## Functional requirements

- FR-001: The site MUST display a hero section with a search bar containing Where, Check-in, Check-out, and Who fields.
- FR-002: The site MUST show category filter icons (All, Homes, Hotels, Experience, Services) above the search bar.
- FR-003: Users MUST be able to filter listings by accommodation type using tabs (Hotels, Motel, Guesthouse, Resort).
- FR-004: Each property card MUST show an image, location, sub-location, date range, price per night, and star rating.
- FR-005: Users MUST be able to favorite a listing by clicking the heart icon on a property card.
- FR-006: The site MUST display reservation cards with status, property name, and reservation code.
- FR-007: The site MUST include an "Inspiration for future getaways" section with category tabs and destination links.
- FR-008: The site MUST include a footer with Support, Hosting, and Airbnb link columns, plus language/currency selectors and social icons.

## Key entities

- Property listing: location name, sub-location (e.g., Yosemite National Park), date range, price per night, star rating, image, favorite status
- Reservation: status (e.g., CANCELED), property name (e.g., tiny house, tiny farm), reservation code
- Destination: city name, rental type (e.g., Apartment rentals, Villa rentals)

## Success criteria

- SC-001: A user can complete a search (destination + dates + guests) and see filtered results within 3 interactions.
- SC-002: All property cards display location, price, and rating as shown in the design.

## Clarifications

### Session 2026-11-26

- Q: Figma file link → A: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=370-2956&m=draw&t=vTAKSO9qK7OVEu2F-11 (chosen in chat)
- Q: What is out of scope? → A: Only the Home page for now — other pages come later. (chosen in chat)
- Q: Is "Expreience" a typo for "Experience"? → A: Yes, fix to "Experience". (chosen in chat)
- Q: What is the site name — is it "Airbnb" or a clone with a different name? → A: It's an Airbnb clone. (chosen in chat)
