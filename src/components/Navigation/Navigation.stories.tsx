import { createRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, fn } from "@storybook/test";
import { Navigation } from "./Navigation";
import type { NavigationCategoryItem, NavigationProps } from "./Navigation";

const defaultCategories: NavigationCategoryItem[] = [
  { key: "all", label: "All", icon: "all" },
  { key: "new-hotel", label: "New Hotel", icon: "new-hotel" },
  { key: "beach", label: "Beach", icon: "beach" },
  { key: "mountain", label: "Mountain", icon: "mountain" },
  { key: "family-friendly", label: "Family Friendly", icon: "family-friendly" },
];

const rootRef = createRef<HTMLElement>();

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => (
    <div style={{ background: "var(--color-bg)", minHeight: "120px" }}>
      <Story />
    </div>
  )],
  args: {
    variant: "main",
    categories: defaultCategories,
    activeCategory: "all",
    onBecomeHostClick: fn(),
    onLanguageClick: fn(),
    onSearchClick: fn(),
    onCategoryClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["main", "compact-search", "expanded-search", "category-filter"],
    },
  },
} satisfies Meta<typeof Navigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { variant: "main" },
  render: (args) => <Navigation {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    expect(rootRef.current).toBe(nav);
    expect(nav).toHaveAttribute("data-variant", "main");

    expect(canvas.getByText("ATELIER HOTELS")).toBeTruthy();
    expect(canvas.getByText("Become a Host")).toBeTruthy();

    const globeBtn = nav.querySelector(".ds-navigation__globe-btn") as HTMLButtonElement;
    expect(globeBtn).toBeTruthy();
    globeBtn.click();
    await expect(args.onLanguageClick).toHaveBeenCalled();

    const userMenu = nav.querySelector(".ds-navigation__user-menu") as HTMLButtonElement;
    expect(userMenu).toBeTruthy();
    userMenu.click();
    await expect(args.onBecomeHostClick).toHaveBeenCalled();
  },
};

export const CompactSearch: Story = {
  args: { variant: "compact-search" },
  render: (args) => <Navigation {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    expect(nav).toHaveAttribute("data-variant", "compact-search");

    const labels = nav.querySelectorAll(".ds-navigation__search-label, .ds-navigation__search-placeholder");
    const texts = Array.from(labels).map((el) => el.textContent);
    expect(texts).toContain("Anywhere");
    expect(texts).toContain("Any week");
    expect(texts).toContain("Add guests");

    const searchBtn = nav.querySelector(".ds-navigation__search-btn") as HTMLButtonElement;
    expect(searchBtn).toBeTruthy();
    searchBtn.click();
    await expect(args.onSearchClick).toHaveBeenCalled();
  },
};

export const ExpandedSearch: Story = {
  args: { variant: "expanded-search" },
  render: (args) => <Navigation {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    expect(nav).toHaveAttribute("data-variant", "expanded-search");

    const sectionLabels = nav.querySelectorAll(".ds-navigation__search-label-sm");
    const labelTexts = Array.from(sectionLabels).map((el) => el.textContent);
    expect(labelTexts).toContain("Anywhere");
    expect(labelTexts).toContain("Check-in");
    expect(labelTexts).toContain("Check-out");
    expect(labelTexts).toContain("Add guests");

    const searchBtn = nav.querySelector(".ds-navigation__search-btn") as HTMLButtonElement;
    expect(searchBtn).toBeTruthy();
    searchBtn.click();
    await expect(args.onSearchClick).toHaveBeenCalled();
  },
};

export const CategoryFilter: Story = {
  args: {
    variant: "category-filter",
    categories: defaultCategories,
    activeCategory: "all",
  },
  render: (args) => <Navigation {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    expect(nav).toHaveAttribute("data-variant", "category-filter");

    const categoryItems = nav.querySelectorAll(".ds-navigation__category-item");
    await expect(categoryItems).toHaveLength(5);

    const labels = Array.from(categoryItems).map((el) => el.querySelector(".ds-navigation__category-label")?.textContent);
    expect(labels).toContain("All");
    expect(labels).toContain("New Hotel");
    expect(labels).toContain("Beach");
    expect(labels).toContain("Mountain");
    expect(labels).toContain("Family Friendly");

    const icons = nav.querySelectorAll("[data-testid='ds-category-icon']");
    await expect(icons).toHaveLength(5);

    const activeItem = nav.querySelector(".ds-navigation__category-item--active") as HTMLButtonElement;
    expect(activeItem).toBeTruthy();
    expect(activeItem.querySelector(".ds-navigation__category-label")?.textContent).toBe("All");

    const beachBtn = Array.from(categoryItems).find(
      (el) => el.querySelector(".ds-navigation__category-label")?.textContent === "Beach",
    ) as HTMLButtonElement;
    expect(beachBtn).toBeTruthy();
    beachBtn.click();
    await expect(args.onCategoryClick).toHaveBeenCalledWith("beach");
  },
};

export const CategoryFilterHover: Story = {
  args: {
    variant: "category-filter",
    categories: defaultCategories,
    activeCategory: "all",
  },
  render: (args) => (
    <div style={{ padding: "20px" }}>
      <Navigation {...args} />
      <p style={{ marginTop: "16px", fontSize: "14px", color: "#666" }}>
        Hover over an <strong>unselected</strong> item → black icon/text + light-grey underline below the label.
        Hover over the <strong>selected</strong> item ("All") → stays black with solid black underline (never turns grey).
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Category filter hover behavior: unselected items get a light-grey (#D6D1C9) underline below the label; selected items keep their solid black underline even on hover.",
      },
    },
  },
};

export const CategoryFilterSelected: Story = {
  args: {
    variant: "category-filter",
    categories: defaultCategories,
    activeCategory: "beach",
  },
  render: (args) => (
    <div style={{ padding: "20px" }}>
      <Navigation {...args} />
      <p style={{ marginTop: "16px", fontSize: "14px", color: "#666" }}>
        "Beach" is selected — bold black label, dark icon, solid black underline sits directly below the text.
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Category filter with 'Beach' selected. The active item has a bold black label, dark icon, and solid black underline positioned directly below the text label.",
      },
    },
  },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(var(--spacing) * 8)", padding: "calc(var(--spacing) * 4)" }}>
      <Navigation variant="main" />
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Navigation variant="compact-search" />
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Navigation variant="expanded-search" />
      </div>
      <Navigation variant="category-filter" categories={defaultCategories} activeCategory="all" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const navs = within(canvasElement).getAllByTestId("ds-navigation");
    await expect(navs).toHaveLength(4);
    await expect(navs[0]).toHaveAttribute("data-variant", "main");
    await expect(navs[1]).toHaveAttribute("data-variant", "compact-search");
    await expect(navs[2]).toHaveAttribute("data-variant", "expanded-search");
    await expect(navs[3]).toHaveAttribute("data-variant", "category-filter");
  },
};

export const TabOrder: Story = {
  parameters: { controls: { disable: true } },
  render: (args: NavigationProps) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(var(--spacing) * 8)", padding: "calc(var(--spacing) * 4)" }}>
      <Navigation variant="main" onBecomeHostClick={args.onBecomeHostClick} onLanguageClick={args.onLanguageClick} />
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Navigation variant="compact-search" onSearchClick={args.onSearchClick} />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const navs = within(canvasElement).getAllByTestId("ds-navigation");
    const mainNav = navs[0];
    if (!mainNav) throw new Error("Main navigation not found");
    const buttons = mainNav.querySelectorAll("button");
    await expect(buttons.length).toBeGreaterThanOrEqual(2);

    for (const btn of buttons) {
      await expect(btn.tagName).toBe("BUTTON");
      await expect(btn).not.toHaveAttribute("tabindex", "-1");
    }
  },
};
