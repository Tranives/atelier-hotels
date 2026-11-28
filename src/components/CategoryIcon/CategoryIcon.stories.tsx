import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CategoryIcon } from "./CategoryIcon";
import type { CategoryIconName, CategoryIconSize, CategoryIconProps } from "./CategoryIcon";

const names: CategoryIconName[] = [
  "city", "new-hotel", "beach", "mountain", "family-friendly",
  "pet", "country-side", "historical", "artistic", "all",
];
const sizes: CategoryIconSize[] = ["sm", "md", "lg"];
const rootRef = createRef<SVGSVGElement>();

const sizePx: Record<CategoryIconSize, number> = { sm: 32, md: 40, lg: 48 };

const meta = {
  title: "Components/CategoryIcon",
  component: CategoryIcon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { name: "city" },
  argTypes: {
    name: { control: "select", options: names },
    size: { control: "inline-radio", options: sizes },
  },
} satisfies Meta<typeof CategoryIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

async function checkIcon(element: SVGSVGElement, props: CategoryIconProps) {
  const { name, size = "md", decorative = true, label } = props;
  await expect(element).toHaveAttribute("fill", "none");
  await expect(element).toHaveAttribute("focusable", "false");
  await expect(element).not.toHaveAttribute("tabindex");
  if (decorative) {
    await expect(element).toHaveAttribute("aria-hidden", "true");
    await expect(element).not.toHaveAttribute("role");
    await expect(element).not.toHaveAttribute("aria-label");
  } else {
    await expect(element).not.toHaveAttribute("aria-hidden");
    await expect(element).toHaveAttribute("role", "img");
    await expect(element).toHaveAccessibleName(label!);
  }
  const paths = element.querySelectorAll("path");
  await expect(paths.length).toBeGreaterThan(0);
  for (const path of paths) {
    await expect(path).toHaveAttribute("stroke-width", "2");
    await expect(path).toHaveAttribute("stroke-linecap", "round");
    await expect(path).toHaveAttribute("stroke-linejoin", "round");
    await expect(path).not.toHaveAttribute("fill");
  }
  const win = element.ownerDocument.defaultView!;
  const actual = win.getComputedStyle(element);
  const expected = sizePx[size];
  await expect(parseFloat(actual.width)).toBe(expected);
  await expect(parseFloat(actual.height)).toBe(expected);
}

export const Default: Story = {
  render: (args) => <CategoryIcon {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("ds-category-icon") as unknown as SVGSVGElement;
    await expect(rootRef.current).toBe(element);
    await checkIcon(element, args);
  },
};

export const AllIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 4)", flexWrap: "wrap", alignItems: "center" }}>
    {names.map((name) => <CategoryIcon key={name} name={name} />)}
  </div>,
  play: async ({ canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-category-icon");
    await expect(elements).toHaveLength(10);
    for (const [index, name] of names.entries()) {
      await checkIcon(elements[index] as unknown as SVGSVGElement, { name });
    }
  },
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 4)", alignItems: "center" }}>
    {sizes.map((size) => <CategoryIcon key={size} name="city" size={size} />)}
  </div>,
  play: async ({ canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-category-icon");
    await expect(elements).toHaveLength(3);
    for (const [index, size] of sizes.entries()) {
      await checkIcon(elements[index] as unknown as SVGSVGElement, { name: "city", size });
    }
  },
};

export const Meaningful: Story = {
  args: { name: "beach", decorative: false, label: "Beach" },
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByRole("img", { name: args.label }) as unknown as SVGSVGElement;
    await checkIcon(element, args);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "grid", gridTemplateColumns: "repeat(10, auto)", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.flatMap((size) => names.map((name) => (
      <div key={`${name}-${size}`} style={{ textAlign: "center" }}>
        <CategoryIcon name={name} size={size} />
        <div style={{ fontSize: "10px", marginTop: "4px" }}>{name}</div>
      </div>
    )))}
  </div>,
  play: async ({ canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-category-icon");
    await expect(elements).toHaveLength(30);
    let index = 0;
    for (const size of sizes) {
      for (const name of names) {
        await checkIcon(elements[index++] as unknown as SVGSVGElement, { name, size });
      }
    }
  },
};

export const InputContract: Story = {
  parameters: { controls: { disable: true } },
  render: () => <CategoryIcon name="city" />,
  play: async ({ canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-category-icon") as unknown as SVGSVGElement, { name: "city" });
    const invalidNames = ["missing", "add", "close", "__proto__"];
    for (const name of invalidNames) {
      await expect(() => renderToStaticMarkup(<CategoryIcon name={name as CategoryIconName} />)).toThrow("name is not registered");
    }
    for (const label of [undefined, "", "   "]) {
      await expect(() => renderToStaticMarkup(<CategoryIcon name="beach" decorative={false} label={label} />)).toThrow("non-empty label");
    }
    await expect(() => renderToStaticMarkup(<CategoryIcon name="city" label="test" />)).toThrow("label in decorative mode");
    await expect(() => renderToStaticMarkup(<CategoryIcon name="beach" decorative={false} label="Beach" />)).not.toThrow();
  },
};
