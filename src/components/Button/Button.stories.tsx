/* @ds-generated 40e7c3a660d685af — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (0:4856)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-4856";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A button that runs the main action. Use only one Primary button per screen." } },
  },
  args: { variant: "primary", size: "full-width", hasIcon: false, loading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["full-width", "small"] },
    hasIcon: { control: "boolean" },
    loading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2180 / 238:2183 — the ring is a keyboard state, so Tab to it and measure it. */
export const Focus: Story = {
  args: { variant: "primary" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const ring = window.getComputedStyle(button);
    await expect(ring.outlineStyle).toBe("solid");
    await expect(ring.outlineWidth).toBe("4px");
    await expect(ring.outlineColor).toBe("rgb(34, 34, 34)");
    await expect(ring.outlineOffset).toBe("0px");
  },
};

/** Figma 238:2186 / 238:2158 — flat fill, white label, and a click that never calls back. */
export const PrimaryDisabled: Story = {
  args: { variant: "primary", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const SecondaryDisabled: Story = {
  args: { variant: "secondary", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const TertiaryDisabled: Story = {
  args: { variant: "tertiary", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const HasIcon: Story = { args: { hasIcon: true } };

/** Figma 238:2153 + 238:2188 + 238:2256 — Primary (2×2), Secondary (2×2), and Tertiary (2×2) matrices side by side.
 *  Hover/Pressed/Focused are CSS pseudo-states, tested via Focus story and real pointer interactions. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, minWidth: 600 }}>
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>Primary</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#666", width: 80 }}>Full Width</span>
          <Button {...args} variant="primary" size="full-width">Default</Button>
          <Button {...args} variant="primary" size="full-width" disabled>Disabled</Button>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#666", width: 80 }}>Small</span>
          <Button {...args} variant="primary" size="small">Default</Button>
          <Button {...args} variant="primary" size="small" disabled>Disabled</Button>
        </div>
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>Secondary</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#666", width: 80 }}>Full Width</span>
          <Button {...args} variant="secondary" size="full-width">Default</Button>
          <Button {...args} variant="secondary" size="full-width" disabled>Disabled</Button>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#666", width: 80 }}>Small</span>
          <Button {...args} variant="secondary" size="small">Default</Button>
          <Button {...args} variant="secondary" size="small" disabled>Disabled</Button>
        </div>
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px" }}>Tertiary</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#666", width: 80 }}>Full Width</span>
          <Button {...args} variant="tertiary" size="full-width">Default</Button>
          <Button {...args} variant="tertiary" size="full-width" disabled>Disabled</Button>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#666", width: 80 }}>Small</span>
          <Button {...args} variant="tertiary" size="small">Default</Button>
          <Button {...args} variant="tertiary" size="small" disabled>Disabled</Button>
        </div>
      </div>
    </div>
  ),
};

/* Figma 의 State variant(hover, pressed, disabled)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
