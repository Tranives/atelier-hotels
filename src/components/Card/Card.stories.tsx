import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=238-2378";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Airbnb-style listing cards with 6 variants matching Figma designs." } },
  },
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dateRange: "Oct 23 - 28",
    price: "$289",
    rating: 4.91,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "discount", "map", "sleep", "reservation", "reservation-confirmation"] },
    showSuperhostBadge: { control: "boolean" },
    showCloseButton: { control: "boolean" },
    hasDiscount: { control: "boolean" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default args for reservation variants to prevent empty cards in Docs
const reservationArgs = {
  variant: "reservation" as const,
  title: "Private room in San Francisco",
  price: "$440",
  originalPrice: "$500",
  rating: 4.99,
  reviewCount: 337,
  hasDiscount: true,
  checkInDate: "2/6/2023",
  checkOutDate: "2/11/2023",
  guests: "1 guest",
  showReserveButton: true,
  chargeNote: "You won't be charged yet",
  priceBreakdown: [
    { label: "500 x 5 nights", amount: "$2,500" },
    { label: "Long stay discount", amount: "-$300", isDiscount: true },
    { label: "Cleaning fee", amount: "$200" },
    { label: "Service fee", amount: "$0" },
  ],
  totalLabel: "Total before taxes",
  totalPrice: "$2,400",
};

const reservationConfirmationArgs = {
  variant: "reservation-confirmation" as const,
  title: "Glacier Pines Cabin",
  listingType: "Entire cabin",
  listingTitle: "Glacier Pines Cabin (New Hot Tub Installed!)",
  rating: 4.66,
  reviewCount: 110,
  superhost: true,
  aircover: true,
  priceBreakdown: [
    { label: "500 x 5 nights", amount: "$2,500" },
    { label: "Long stay discount", amount: "$2,500" },
    { label: "Cleaning fee", amount: "$200" },
    { label: "Service fee", amount: "$0" },
  ],
  totalLabel: "Total (USD)",
  totalPrice: "$2,400",
};

/** Card 1: Default Card — borderless, heart icon, pagination dots, title + rating row, subtitle, date, price */
export const DefaultCard: Story = {
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dateRange: "Oct 23 - 28",
    price: "$289",
    rating: 4.91,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heartButton = canvas.getByLabelText("Add to wishlist");
    await userEvent.click(heartButton);
    await expect(heartButton).toBeInTheDocument();
  },
};

/** Card 2: Discount Card — Superhost badge, truncated description, strikethrough price + discounted + total */
export const DiscountCard: Story = {
  args: {
    variant: "discount",
    title: "Private room in San Francisco",
    description: "Private Room & Balcony-Connected...",
    subtitle: "1 queen bed",
    dateRange: "Oct 23 - 28",
    price: "$289",
    originalPrice: "$289",
    totalPrice: "$120 total",
    rating: 4.91,
    reviewCount: 484,
    showSuperhostBadge: true,
    hasDiscount: true,
  },
};

/** Card 3: Map Card — white card with shadow, close button, compact 2-line footer */
export const MapCard: Story = {
  args: {
    variant: "map",
    title: "Groveland, California",
    dateRange: "Apr 17-22",
    price: "$289",
    rating: 4.91,
    showCloseButton: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const closeButton = canvas.getByLabelText("Close");
    await userEvent.click(closeButton);
    await expect(closeButton).toBeInTheDocument();
  },
};

/** Card 4: Sleep Card — wider image, no heart, no pagination, title + bed count only */
export const SleepCard: Story = {
  args: {
    variant: "sleep",
    title: "Bedroom 2",
    bedCount: "2 single beds",
  },
};

/** Card 5: Reservation Card — header with strikethrough price, date picker box, Reserve button, price breakdown */
export const ReservationCard: Story = {
  args: reservationArgs,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const reserveButton = canvas.getByText("Reserve");
    await userEvent.click(reserveButton);
    await expect(reserveButton).toBeInTheDocument();
  },
};

/** Card 6: Reservation Confirmation Card — listing summary, AirCover banner, price details */
export const ReservationConfirmationCard: Story = {
  args: reservationConfirmationArgs,
};

/** Figma 238:2378 + 238:2383 + 238:2420 — Card variants: 6 columns. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, alignItems: "flex-start" }}>
      <Card
        variant="default"
        title="Groveland, California"
        subtitle="Yosemite National Park"
        dateRange="Oct 23 - 28"
        price="$289"
        rating={4.91}
      />
      <Card
        variant="discount"
        title="Private room in San Francisco"
        description="Private Room & Balcony-Connected..."
        subtitle="1 queen bed"
        dateRange="Oct 23 - 28"
        price="$289"
        originalPrice="$289"
        totalPrice="$120 total"
        rating={4.91}
        reviewCount={484}
        showSuperhostBadge
        hasDiscount
      />
      <Card
        variant="map"
        title="Groveland, California"
        dateRange="Apr 17-22"
        price="$289"
        rating={4.91}
        showCloseButton
      />
      <Card
        variant="sleep"
        title="Bedroom 2"
        bedCount="2 single beds"
      />
      <Card
        variant="reservation"
        title="Private room in San Francisco"
        price="$440"
        originalPrice="$500"
        rating={4.99}
        reviewCount={337}
        hasDiscount
        checkInDate="2/6/2023"
        checkOutDate="2/11/2023"
        guests="1 guest"
        showReserveButton
        chargeNote="You won't be charged yet"
        priceBreakdown={[
          { label: "500 x 5 nights", amount: "$2,500" },
          { label: "Long stay discount", amount: "-$300", isDiscount: true },
          { label: "Cleaning fee", amount: "$200" },
          { label: "Service fee", amount: "$0" },
        ]}
        totalLabel="Total before taxes"
        totalPrice="$2,400"
      />
      <Card
        variant="reservation-confirmation"
        title="Glacier Pines Cabin"
        listingType="Entire cabin"
        listingTitle="Glacier Pines Cabin (New Hot Tub Installed!)"
        rating={4.66}
        reviewCount={110}
        superhost
        aircover
        priceBreakdown={[
          { label: "500 x 5 nights", amount: "$2,500" },
          { label: "Long stay discount", amount: "$2,500" },
          { label: "Cleaning fee", amount: "$200" },
          { label: "Service fee", amount: "$0" },
        ]}
        totalLabel="Total (USD)"
        totalPrice="$2,400"
      />
    </div>
  ),
};
