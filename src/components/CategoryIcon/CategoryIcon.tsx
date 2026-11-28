import { forwardRef } from "react";
import "./CategoryIcon.css";

export type CategoryIconName =
  | "city"
  | "new-hotel"
  | "beach"
  | "mountain"
  | "family-friendly"
  | "pet"
  | "country-side"
  | "historical"
  | "artistic"
  | "all";

export type CategoryIconSize = "sm" | "md" | "lg";

export interface CategoryIconProps {
  name: CategoryIconName;
  size?: CategoryIconSize;
  className?: string;
  decorative?: boolean;
  label?: string;
}

const glyphs: Record<CategoryIconName, React.ReactNode> = {
  city: <>
    <path d="M16.25 19.5H22.75" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16.25 13H22.75" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22.75 34.125V29.25C22.75 28.388 22.4076 27.5614 21.7981 26.9519C21.1886 26.3424 20.362 26 19.5 26C18.638 26 17.8114 26.3424 17.2019 26.9519C16.5924 27.5614 16.25 28.388 16.25 29.25V34.125" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.75 16.25H6.5C5.63805 16.25 4.8114 16.5924 4.2019 17.2019C3.59241 17.8114 3.25 18.638 3.25 19.5V30.875C3.25 31.737 3.59241 32.5636 4.2019 33.1731C4.8114 33.7826 5.63805 34.125 6.5 34.125H32.5C33.362 34.125 34.1886 33.7826 34.7981 33.1731C35.4076 32.5636 35.75 31.737 35.75 30.875V14.625C35.75 13.763 35.4076 12.9364 34.7981 12.3269C34.1886 11.7174 33.362 11.375 32.5 11.375H29.25" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.75 34.125V8.125C9.75 7.26305 10.0924 6.4364 10.7019 5.8269C11.3114 5.21741 12.138 4.875 13 4.875H26C26.862 4.875 27.6886 5.21741 28.2981 5.8269C28.9076 6.4364 29.25 7.26305 29.25 8.125V34.125" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  "new-hotel": <>
    <path d="M10.1406 31.0029V21.1484" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.1875 14.5H13.2027" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.1875 8.5H13.2027" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16.2344 21.1484V31.0029" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17.7574 21.9999C16.4389 21.0263 14.8353 20.5 13.1873 20.5C11.5392 20.5 9.93563 21.0263 8.61719 21.9999" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.2812 14.5H19.2965" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.2812 8.5H19.2965" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.09375 14.5H7.10898" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.09375 8.5H7.10898" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.04672 1H22.3271C24.0097 1 25.3738 2.34308 25.3738 3.99985V27.9987C25.3738 29.6554 24.0097 30.9985 22.3271 30.9985H4.04672C2.36406 30.9985 1 29.6554 1 27.9987V3.99985C1 2.34308 2.36406 1 4.04672 1Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  beach: <>
    <path d="M20.3125 18.0938L29.5685 34.126" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M33.1895 8.61463C30.6981 5.84957 27.333 4.02356 23.6568 3.44189C19.9806 2.86022 16.2161 3.55814 12.9927 5.41898C9.76938 7.27982 7.2825 10.1908 5.94787 13.6652C4.61323 17.1396 4.51175 20.9669 5.66037 24.5071C5.95775 25.422 7.03025 25.7649 7.86225 25.2839L32.7589 10.9091C33.5909 10.4281 33.8314 9.32801 33.1879 8.61301" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M34.125 34.125H4.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  mountain: <path d="M10.75 1L17.25 14L25.375 5.875L33.5 30.25H1L10.75 1Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />,
  "family-friendly": <>
    <path d="M25.375 31.875V30.25C25.375 29.388 25.0326 28.5614 24.4231 27.9519C23.8136 27.3424 22.987 27 22.125 27H12.375C11.513 27 10.6864 27.3424 10.0769 27.9519C9.46741 28.5614 9.125 29.388 9.125 30.25V31.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M28.625 14H30.25C31.112 14 31.9386 14.3424 32.5481 14.9519C33.1576 15.5614 33.5 16.388 33.5 17.25V18.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5.875 14H4.25C3.38805 14 2.5614 14.3424 1.9519 14.9519C1.34241 15.5614 1 16.388 1 17.25V18.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22.125 15.625C22.125 18.3174 19.9424 20.5 17.25 20.5C14.5576 20.5 12.375 18.3174 12.375 15.625C12.375 12.9326 14.5576 10.75 17.25 10.75C19.9424 10.75 22.125 12.9326 22.125 15.625Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30.25 4.25C30.25 6.04493 28.7949 7.5 27 7.5C25.2051 7.5 23.75 6.04493 23.75 4.25C23.75 2.45507 25.2051 1 27 1C28.7949 1 30.25 2.45507 30.25 4.25Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.75 4.25C10.75 6.04493 9.29493 7.5 7.5 7.5C5.70507 7.5 4.25 6.04493 4.25 4.25C4.25 2.45507 5.70507 1 7.5 1C9.29493 1 10.75 2.45507 10.75 4.25Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  pet: <>
    <path d="M19.5012 8.1261C20.5899 8.1261 21.6949 8.27235 22.7512 8.5486C25.6437 5.2986 30.9249 3.9336 33.1837 4.8761C35.4587 5.8186 32.5012 16.2511 32.5012 16.2511C33.4274 17.9898 34.1262 19.8911 34.1262 21.8411C34.1262 29.0886 27.5774 34.1261 19.5012 34.1261C11.4249 34.1261 4.87617 29.2511 4.87617 21.8411C4.87617 19.8098 5.68867 17.9411 6.50117 16.2511C6.50117 16.2511 3.42992 5.8186 5.68867 4.8761C7.94742 3.9336 13.3587 5.24985 16.2512 8.49985C17.3172 8.25465 18.4073 8.12929 19.5012 8.1261Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 22.75V23.5625" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26 22.75V23.5625" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18.2812 26.4062H20.7188L19.5 27.625L18.2812 26.4062Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  "country-side": <>
    <path d="M16.25 17.875L34.125 19.3375C34.5272 19.4166 34.8846 19.6447 35.1257 19.9762C35.3668 20.3077 35.4737 20.718 35.425 21.125L34.3444 27.8818C34.2833 28.2635 34.0881 28.611 33.7938 28.8618C33.4995 29.1126 33.1255 29.2502 32.7389 29.25H32.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26 29.25H17.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M29.25 8.125C28.819 8.125 28.4057 8.29621 28.101 8.60095C27.7962 8.9057 27.625 9.31902 27.625 9.75V18.8061" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.875 6.5H18.0846C18.4769 6.50022 18.8558 6.64232 19.1515 6.90007C19.4472 7.15782 19.6396 7.51382 19.6934 7.90237L21.125 18.2748" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.5 17.875V6.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11.375 24.375H11.3913" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 16.4125V6.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M32.5 29.25C32.5 31.0449 31.0449 32.5 29.25 32.5C27.4551 32.5 26 31.0449 26 29.25C26 27.4551 27.4551 26 29.25 26C31.0449 26 32.5 27.4551 32.5 29.25Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.5 24.375C19.5 28.8623 15.8623 32.5 11.375 32.5C6.88769 32.5 3.25 28.8623 3.25 24.375C3.25 19.8877 6.88769 16.25 11.375 16.25C15.8623 16.25 19.5 19.8877 19.5 24.375Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  historical: <>
    <path d="M16.25 29.25V17.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18.0684 3.5823C18.514 3.36367 19.0037 3.25 19.5 3.25C19.9963 3.25 20.4861 3.36367 20.9316 3.5823L33.6716 9.83205C33.8366 9.9129 33.9693 10.0473 34.0481 10.2133C34.1269 10.3792 34.1471 10.567 34.1055 10.746C34.0638 10.9249 33.9627 11.0844 33.8187 11.1985C33.6747 11.3126 33.4962 11.3745 33.3125 11.3742H5.6875C5.50391 11.3742 5.32573 11.312 5.182 11.1978C5.03826 11.0836 4.93745 10.924 4.89599 10.7452C4.85453 10.5663 4.87486 10.3787 4.95368 10.2129C5.03249 10.0471 5.16514 9.91283 5.33 9.83205L18.0684 3.5823Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22.75 29.25V17.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M29.25 29.25V17.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.875 35.75H34.125" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.75 29.25V17.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  artistic: <>
    <path d="M17.875 24.375H11.375" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M25.0427 4.04773C25.0842 3.8237 25.2027 3.62124 25.3779 3.47551C25.553 3.32979 25.7736 3.25 26.0015 3.25C26.2293 3.25 26.45 3.32979 26.6251 3.47551C26.8002 3.62124 26.9188 3.8237 26.9602 4.04773L27.984 9.46548C28.0571 9.85025 28.2444 10.2041 28.5215 10.4809C28.7986 10.7577 29.1526 10.9446 29.5375 11.0174L34.9552 12.0427C35.1793 12.0842 35.3817 12.2027 35.5275 12.3779C35.6732 12.553 35.753 12.7736 35.753 13.0015C35.753 13.2293 35.6732 13.45 35.5275 13.6251C35.3817 13.8002 35.1793 13.9188 34.9552 13.9602L29.5375 14.984C29.1527 15.0571 28.7989 15.2444 28.5221 15.5215C28.2453 15.7986 28.0584 16.1526 27.9856 16.5375L26.9602 21.9552C26.9188 22.1793 26.8002 22.3817 26.6251 22.5275C26.45 22.6732 26.2293 22.753 26.0015 22.753C25.7736 22.753 25.553 22.6732 25.3779 22.5275C25.2027 22.3817 25.0842 22.1793 25.0427 21.9552L24.019 16.5375C23.9458 16.1527 23.7585 15.7989 23.4814 15.5221C23.2043 15.2453 22.8503 15.0584 22.4655 14.9856L17.0477 13.9602C16.8237 13.9188 16.6212 13.8002 16.4755 13.6251C16.3298 13.45 16.25 13.2293 16.25 13.0015C16.25 12.7736 16.3298 12.553 16.4755 12.3779C16.6212 12.2027 16.8237 12.0842 17.0477 12.0427L22.4655 11.019C22.8502 10.9458 23.2041 10.7585 23.4809 10.4814C23.7577 10.2043 23.9446 9.85032 24.0174 9.46548L25.0427 4.04773Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M34.125 21.125V30.875C34.125 31.737 33.7826 32.5636 33.1731 33.1731C32.5636 33.7826 31.737 34.125 30.875 34.125H8.125C7.26305 34.125 6.4364 33.7826 5.8269 33.1731C5.21741 32.5636 4.875 31.737 4.875 30.875V8.125C4.875 7.26305 5.21741 6.4364 5.8269 5.8269C6.4364 5.21741 7.26305 4.875 8.125 4.875H17.875" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.625 21.125V27.625" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
  all: <>
    <path d="M32.31 22.5H25.5C24.7044 22.5 23.9413 22.8161 23.3787 23.3787C22.8161 23.9413 22.5 24.7044 22.5 25.5V32.31" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.5 5.00781V7.49781C10.5 8.69129 10.9741 9.83588 11.818 10.6798C12.6619 11.5237 13.8065 11.9978 15 11.9978C15.7956 11.9978 16.5587 12.3139 17.1213 12.8765C17.6839 13.4391 18 14.2022 18 14.9978C18 16.6478 19.35 17.9978 21 17.9978C21.7957 17.9978 22.5587 17.6817 23.1213 17.1191C23.6839 16.5565 24 15.7935 24 14.9978C24 13.3478 25.35 11.9978 27 11.9978H31.755" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16.5031 32.925V27C16.5031 26.2044 16.1871 25.4413 15.6244 24.8787C15.0618 24.3161 14.2988 24 13.5031 24C12.7075 24 11.9444 23.6839 11.3818 23.1213C10.8192 22.5587 10.5031 21.7956 10.5031 21V19.5C10.5031 18.7044 10.1871 17.9413 9.62445 17.3787C9.06184 16.8161 8.29877 16.5 7.50313 16.5H3.07812" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M33 18C33 26.2843 26.2843 33 18 33C9.71573 33 3 26.2843 3 18C3 9.71573 9.71573 3 18 3C26.2843 3 33 9.71573 33 18Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </>,
};

const viewBoxes: Record<CategoryIconName, string> = {
  city: "0 0 39 39",
  "new-hotel": "0 0 27 32",
  beach: "0 0 39 39",
  mountain: "0 0 35 32",
  "family-friendly": "0 0 35 33",
  pet: "0 0 39 39",
  "country-side": "0 0 39 39",
  historical: "0 0 39 39",
  artistic: "0 0 39 39",
  all: "0 0 36 36",
};

export const CategoryIcon = forwardRef<SVGSVGElement, CategoryIconProps>(function CategoryIcon(
  { name, size = "md", className, decorative = true, label },
  ref,
) {
  if (!Object.hasOwn(glyphs, name)) throw new Error(`CategoryIcon: name is not registered: ${String(name)}`);
  if (decorative && label !== undefined) throw new Error("CategoryIcon: do not provide a label in decorative mode.");
  if (!decorative && (typeof label !== "string" || label.trim().length === 0)) {
    throw new Error("CategoryIcon: meaningful mode needs a non-empty label.");
  }

  return (
    <svg
      ref={ref}
      className={`ds-category-icon ds-category-icon--${size}${className ? ` ${className}` : ""}`}
      data-testid="ds-category-icon"
      viewBox={viewBoxes[name]}
      fill="none"
      focusable="false"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      {glyphs[name]}
    </svg>
  );
});
