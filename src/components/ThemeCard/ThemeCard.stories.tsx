import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { ThemeCard } from "./ThemeCard";

const FIGMA_URL =
  "https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=472-7691";

const meta = {
  title: "Components/ThemeCard",
  component: ThemeCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Vertical editorial theme card with a top image slot, location subtitle, large title, and underlined action link. Designed for reuse on Home and Listing Detail pages.",
      },
    },
  },
  args: {
    imageSrc: "https://images.unsplash.com/photo-1548013146-72479768bada?w=646&h=978&fit=crop",
    subtitle: "Marrakech, Morocco",
    title: "Terracotta Sanctuary",
    linkText: "View hotels in Marrakech",
    href: "#",
  },
} satisfies Meta<typeof ThemeCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-theme-card");
    await expect(card).toBeInTheDocument();
    const link = card.querySelector("a");
    if (link) {
      await userEvent.tab();
      await expect(link).toHaveFocus();
    }
  },
};
