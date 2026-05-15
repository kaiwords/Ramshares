export const site = {
  name: "Ramshares",
  tagline: "Notes on money, meaning, and the things I'm building.",
  description:
    "A personal notebook on finance, spirituality, business, and the books that shape how I think.",
  author: "Ram",
  url: "https://ramshares.com",
  email: "wegotyou@creyeti.com.au",
  social: {
    twitter: "",
    instagram: "",
    youtube: "",
  },
};

export type CategorySlug =
  | "finance"
  | "spiritual"
  | "tech"
  | "business"
  | "books"
  | "lifestyle";

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
  color: string;
  tint: string;
};

export const categories: Category[] = [
  {
    slug: "finance",
    name: "Finance",
    blurb: "Markets, money habits, and long-term thinking.",
    color: "#7a4a1f",
    tint: "#f3ead9",
  },
  {
    slug: "spiritual",
    name: "Spiritual",
    blurb: "Reflections on practice, presence, and inner work.",
    color: "#3d4475",
    tint: "#e7e8f1",
  },
  {
    slug: "tech",
    name: "Tech & Tools",
    blurb: "Software, AI, and the systems behind the work.",
    color: "#1f4f5e",
    tint: "#dceaee",
  },
  {
    slug: "business",
    name: "Business",
    blurb: "Building, marketing, and running a company.",
    color: "#3f5424",
    tint: "#e6ecd8",
  },
  {
    slug: "books",
    name: "Books",
    blurb: "Notes from what I'm reading.",
    color: "#6b2a3e",
    tint: "#efdde2",
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    blurb: "Travel, habits, and the quiet days in between.",
    color: "#1f5a4a",
    tint: "#dbeae3",
  },
];

export const categoryMap = Object.fromEntries(
  categories.map((c) => [c.slug, c])
) as Record<CategorySlug, Category>;
