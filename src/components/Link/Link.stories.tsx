import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

const FIGMA_URL =
  "https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=238-2309";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Inline text links with multiple variants and focus states." } },
  },
  args: { variant: "subtle", size: "small", hasIcon: false, href: "#", children: "Link", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["subtle", "subtle-chevron", "underlined", "legal"] },
    size: { control: "inline-radio", options: ["small", "medium"] },
    hasIcon: { control: "boolean" },
    href: { control: "text" },
    children: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div onClick={(e) => e.preventDefault()}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Subtle: Story = {
  args: { variant: "subtle", size: "small", children: "Cleaning fee" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-link"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const SubtleChevron: Story = {
  args: { variant: "subtle-chevron", size: "medium", hasIcon: true, children: "Show more" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-link"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Underlined: Story = {
  args: { variant: "underlined", size: "small", children: "Show" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-link"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Legal: Story = {
  args: { variant: "legal", size: "small", children: "Terms of Service" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-link"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2312 — Focus ring on subtle link via keyboard Tab. */
export const Focus: Story = {
  args: { variant: "subtle", size: "small", children: "Show" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await userEvent.tab();
    await expect(link).toHaveFocus();
    const ring = window.getComputedStyle(link);
    await expect(ring.borderStyle).toBe("solid");
    await expect(ring.borderColor).toBe("rgb(34, 34, 34)");
  },
};

/** Figma 238:2309 — Link variants: 4 rows (subtle, subtle-chevron, underlined, legal). */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16, minWidth: 400 }}>
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>Subtle (Small)</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link {...args} variant="subtle" size="small">Cleaning fee</Link>
        </div>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>Subtle Chevron (Medium)</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link {...args} variant="subtle-chevron" size="medium" hasIcon>Show more</Link>
        </div>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>Underlined (Small)</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link {...args} variant="underlined" size="small">Show</Link>
        </div>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>Legal (Small)</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link {...args} variant="legal" size="small">Terms of Service</Link>
        </div>
      </div>
    </div>
  ),
};
