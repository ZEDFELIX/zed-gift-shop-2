export type BrandColorKey =
  | "primaryColor"
  | "secondaryColor"
  | "accentColor"
  | "backgroundColor"
  | "announcementColor";

export type BrandColor = {
  key: BrandColorKey;
  label: string;
  default: string;
  description: string;
  usedFor: string[];
  drives: string[];
};

/**
 * The four brand colours that theme the whole storefront. Editing one updates
 * every element that uses it (see `drives` for the underlying CSS variables).
 */
export const BRAND_COLORS: BrandColor[] = [
  {
    key: "primaryColor",
    label: "Primary colour",
    default: "#E91E63",
    description:
      "The main brand colour. It highlights primary actions, prices, active states, sale badges and key storefront accents.",
    usedFor: [
      "Product prices",
      "Links and hover states",
      "Sale badges",
      "Wishlist heart",
      "Primary action buttons",
      "Wishlist and active navigation states",
    ],
    drives: ["--color-rose-500", "--color-rose-600", "--color-rose-400", "--color-rose-700", "--color-soft-sage", "--color-zed-600"],
  },
  {
    key: "secondaryColor",
    label: "Secondary colour",
    default: "#8B0038",
    description:
      "The deep supporting colour. It anchors the footer, announcement bar, dark surfaces and supporting brand details.",
    usedFor: [
      "Footer background",
      "Footer and announcement bar",
      "Dark panels and supporting text",
      "Menu and secondary brand details",
    ],
    drives: ["--color-plum-800", "--color-plum-900", "--color-plum-700", "--color-plum-950", "--color-deep-olive", "--color-zed-950", "--color-zed-900", "--color-zed-800", "--color-zed-700"],
  },
  {
    key: "accentColor",
    label: "Accent colour",
    default: "#FF7900",
    description:
      "The warm highlight colour used sparingly for focus rings, decorative details and selected promotional accents.",
    usedFor: [
      "Input focus rings",
      "Small eyebrow labels",
      "Decorative accents and highlights",
    ],
    drives: ["--color-violet-500", "--color-violet-600", "--color-violet-700", "--color-champagne"],
  },
  {
    key: "backgroundColor",
    label: "Background colour",
    default: "#FFFFFF",
    description:
      "The page canvas behind all content. It is also used for cards and white surfaces, so keep it light for readable text.",
    usedFor: [
      "Page background",
      "Card surfaces",
      "Panels and form backgrounds",
    ],
    drives: ["--color-pure-white", "--color-warm-white", "--color-warm-ivory"],
  },
  {
    key: "announcementColor",
    label: "Announcement bar colour",
    default: "#6C2D5C",
    description:
      "The background of the scrolling announcement bar at the top of every page. It changes only this bar - nothing else on the store is affected.",
    usedFor: ["Top announcement bar", "Mobile information bar"],
    drives: ["--color-announcement"],
  },
];

export function isHexColor(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

export const BRAND_COLOR_DEFAULTS: Record<BrandColorKey, string> = BRAND_COLORS.reduce(
  (acc, color) => {
    acc[color.key] = color.default;
    return acc;
  },
  {} as Record<BrandColorKey, string>,
);
