---
kind: page
site: Airbnb
revision: 7
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Card": {
      "codeHash": "7359aacdeb3ff6c7e37accad00ca110361d4056e8529e497ad316f79a1422421",
      "cssHash": "a3bb471286c47f56e22d1e38c07383d23e954047b4d3e099c7055bc4eab195b0",
      "dependencyHash": "b958d6f7aa9fb07bf036286c3f039037360fffd90901f4c57da4cd516a0bb1d9",
      "tokensHash": "295032d0f02bf25fc57bd65fe0d63595b25304e71b7ca0dcba21a9b15c760dd0"
    },
    "Link": {
      "codeHash": "4481a3aa27e707aadf22d3f3a782c1d91ba9980e99ce9ce51acffb7220cfdb94",
      "cssHash": "a19c196cd50b7182e2db870e7b802e6d0c964c896016fcad294f72acbad8df1a",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "295032d0f02bf25fc57bd65fe0d63595b25304e71b7ca0dcba21a9b15c760dd0"
    },
    "Button": {
      "codeHash": "f31640edb7fa9bf74e98478c7e8e3314c8bf4dc14fbacc5e8e0b5051987f9566",
      "cssHash": "5d665c77f13b52a807342d9a8ecff77f395152da6c51288246ef4f6c9ce9484f",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "295032d0f02bf25fc57bd65fe0d63595b25304e71b7ca0dcba21a9b15c760dd0"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "295032d0f02bf25fc57bd65fe0d63595b25304e71b7ca0dcba21a9b15c760dd0"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "295032d0f02bf25fc57bd65fe0d63595b25304e71b7ca0dcba21a9b15c760dd0"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "295032d0f02bf25fc57bd65fe0d63595b25304e71b7ca0dcba21a9b15c760dd0"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Airbnb",
      "evidence": "my-docs/specs/plan.md; my-docs/specs/spec.md",
      "responsive": "Desktop-first; responsive grid for cards and destinations",
      "sections": [
        {
          "id": "navigation",
          "items": [
            {
              "id": "logo",
              "component": "Text",
              "props": { "as": "span", "variant": "title" },
              "children": ["airbnb"],
              "states": ["default"]
            },
            {
              "id": "become-host-link",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Become a Host"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": { "as": "h1", "variant": "title" },
              "children": ["Start Your Trip with Airbnb"],
              "states": ["default"]
            },
            {
              "id": "category-tabs",
              "component": "Tabs",
              "props": { "variant": "line", "size": "sm", "label": "Category filter" },
              "children": [],
              "states": ["default"],
              "bindings": {
                "onTabChange": { "name": "handleCategoryChange", "purpose": "Filter listings by category (All, Homes, Hotels, Experience, Services)" }
              }
            },
            {
              "id": "search-bar",
              "component": "Search",
              "props": { "size": "lg", "label": "Search destinations" },
              "children": [],
              "states": ["default"],
              "bindings": {
                "onChange": { "name": "handleSearch", "purpose": "Demo search — entering values and pressing search shows filtered listings" }
              }
            },
            {
              "id": "search-button",
              "component": "Button",
              "props": { "variant": "primary", "size": "small" },
              "children": ["Search"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "reservations-title",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Your reservation"],
              "states": ["default"]
            },
            {
              "id": "reservation-card-1",
              "component": "Card",
              "props": { "variant": "reservation", "title": "tiny house, tiny farm", "listingType": "CANCELED", "hasDiscount": true, "showReserveButton": true },
              "children": [],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stay-in-seoul",
          "items": [
            {
              "id": "stay-title",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Stay in Seoul"],
              "states": ["default"]
            },
            {
              "id": "type-tabs",
              "component": "Tabs",
              "props": { "variant": "line", "size": "md", "label": "Accommodation type" },
              "children": [],
              "states": ["default"],
              "bindings": {
                "onTabChange": { "name": "handleTypeChange", "purpose": "Filter listings by type (Hotels, Motel, Guesthouse, Resort)" }
              }
            },
            {
              "id": "listing-card-1",
              "component": "Card",
              "props": { "variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dateRange": "Oct 23 - 28", "price": "$289 night", "rating": 4.91 },
              "children": [],
              "states": ["default"]
            },
            {
              "id": "listing-card-2",
              "component": "Card",
              "props": { "variant": "default", "title": "Seoul, South Korea", "subtitle": "Gangnam District", "dateRange": "Nov 5 - 10", "price": "$156 night", "rating": 4.85 },
              "children": [],
              "states": ["default"]
            },
            {
              "id": "listing-card-3",
              "component": "Card",
              "props": { "variant": "default", "title": "Busan, South Korea", "subtitle": "Haeundae Beach", "dateRange": "Dec 1 - 6", "price": "$198 night", "rating": 4.92 },
              "children": [],
              "states": ["default"]
            },
            {
              "id": "listing-card-4",
              "component": "Card",
              "props": { "variant": "default", "title": "Jeju, South Korea", "subtitle": "Seogwipo", "dateRange": "Jan 10 - 15", "price": "$245 night", "rating": 4.88 },
              "children": [],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Inspiration for future getaways"],
              "states": ["default"]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": { "variant": "line", "size": "md", "label": "Destination category" },
              "children": [],
              "states": ["default"],
              "bindings": {
                "onTabChange": { "name": "handleInspirationChange", "purpose": "Filter destinations by category" }
              }
            },
            {
              "id": "destination-1",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Washington / Apartment rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-2",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["West Palm Beach / Cottage rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-3",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Savannah / Villa rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-4",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Manhattan / Vacation rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-5",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Kansas City / Apartment rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-6",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Destin / House rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-7",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Amsterdam / Cabin rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-8",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["St. Petersburg / Vacation rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-9",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Las Vegas / House rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-10",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Cartagena / Villa rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-11",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Milan / Condo rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-12",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Pocono Mountains / Monthly Rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-13",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Sacramento / Apartment rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-14",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Jersey City / House rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-15",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Broken Bow / Cottage rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-16",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Osaka / House rentals"],
              "states": ["default"]
            },
            {
              "id": "destination-17",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle", "size": "small" },
              "children": ["Sarasota / House rentals"],
              "states": ["default"]
            },
            {
              "id": "show-more",
              "component": "Link",
              "props": { "href": "#", "variant": "subtle-chevron", "size": "medium", "hasIcon": true },
              "children": ["Show more"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support-title",
              "component": "Text",
              "props": { "as": "h3", "variant": "body-sm" },
              "children": ["Support"],
              "states": ["default"]
            },
            {
              "id": "footer-support-1",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Help Center"],
              "states": ["default"]
            },
            {
              "id": "footer-support-2",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Get help with a safety issue"],
              "states": ["default"]
            },
            {
              "id": "footer-support-3",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["AirCover"],
              "states": ["default"]
            },
            {
              "id": "footer-support-4",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Travel insurance"],
              "states": ["default"]
            },
            {
              "id": "footer-support-5",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Anti-discrimination"],
              "states": ["default"]
            },
            {
              "id": "footer-support-6",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Disability support"],
              "states": ["default"]
            },
            {
              "id": "footer-support-7",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Cancellation options"],
              "states": ["default"]
            },
            {
              "id": "footer-support-8",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Report neighborhood concern"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-title",
              "component": "Text",
              "props": { "as": "h3", "variant": "body-sm" },
              "children": ["Hosting"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-1",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Airbnb your home"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-2",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Airbnb your hotel"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-3",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Airbnb your experience"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-4",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Airbnb your service"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-5",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["AirCover for Hosts"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-6",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Earnings Protection"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-7",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Hosting resources"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-8",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Community Center"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-9",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Hosting responsibly"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-10",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Airbnb-friendly apartments"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-11",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Join a free hosting class"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-12",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Find a co-host"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting-13",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Refer a host"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb-title",
              "component": "Text",
              "props": { "as": "h3", "variant": "body-sm" },
              "children": ["Airbnb"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb-1",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["2026 Summer Release"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb-2",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Newsroom"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb-3",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Careers"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb-4",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Investors"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb-5",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Gift cards"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb-6",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["Airbnb.org emergency stays"],
              "states": ["default"]
            },
            {
              "id": "footer-copyright",
              "component": "Text",
              "props": { "as": "p", "variant": "body-sm", "tone": "secondary" },
              "children": ["© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"],
              "states": ["default"]
            },
            {
              "id": "footer-locale-1",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["English (US)"],
              "states": ["default"]
            },
            {
              "id": "footer-locale-2",
              "component": "Link",
              "props": { "href": "#", "variant": "legal", "size": "small" },
              "children": ["₩ KRW"],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data | my-docs/specs/plan.md sections and copy | All sections from plan.md included with exact copy | confirmed |
| Parts, public props, eligible scope | Catalog output for Card, Link, Button, Search, Tabs, Text | Using reviewed/approved components within their scope | confirmed |
| Routes, events, demo outcomes | spec.md functional requirements | Demo data for search, category/type filtering, favorites | confirmed |
| Layout tokens, viewports | plan.md mood words: clean, modern, inviting | Responsive grid for cards, flex layout for page structure | confirmed |

| Question ID | Decision needed | Student answer | Status |
|---|---|---|---|
| (none) | All questions resolved in prior sessions | — | settled |
