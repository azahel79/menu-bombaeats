export type MenuItem = {
  name: string;
  price: number;
  detail?: string;
  featured?: boolean;
  badge?: string;
};

export type MenuExtra = {
  name: string;
  price: number;
};

export type BuilderOption = {
  name: string;
  price?: number;
};

export type BuilderStep = {
  step: string;
  title: string;
  note?: string;
  options: BuilderOption[];
};

export type CategoryAccent = "yellow" | "red" | "pink" | "mint";

export type MenuCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  icon: string;
  accent: CategoryAccent;
  intro?: string;
  note?: string;
  items: MenuItem[];
  flavors?: string[];
  flavorsNote?: string;
  extras?: MenuExtra[];
  extrasTitle?: string;
  combo?: {
    title: string;
    price: number;
    detail: string;
  };
  builder?: BuilderStep[];
};
