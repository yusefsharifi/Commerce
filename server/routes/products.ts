import type { RequestHandler } from "express";
import {
  Category,
  Product,
  ProductsResponse,
  CategoriesResponse,
  ProductSearchParams,
  ProductSearchMeta,
} from "@shared/api";

const sampleProducts: Product[] = [
  {
    id: "p-1",
    title: "کفش ورزشی مردانه",
    description: "راحت، سبک و مناسب تمرین روزانه",
    price: 1899000,
    currency: "IRR",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=60",
    category: "مد و پوشاک",
    rating: 4.6,
    badge: "جدید",
  },
  {
    id: "p-2",
    title: "هدفون بی‌سیم نویز کنسلینگ",
    description: "صدای شفاف، باس قوی و باتری قدرتمند",
    price: 4299000,
    currency: "IRR",
    image: "https://images.unsplash.com/photo-1518444397860-6a1d9f81d5ad?w=800&auto=format&fit=crop&q=60",
    category: "کالای دیجیتال",
    rating: 4.8,
    badge: "ویژه",
  },
  {
    id: "p-3",
    title: "ساعت هوشمند سلامت",
    description: "اندازه‌گیری ضربان قلب، پایش خواب و ورزش",
    price: 3199000,
    currency: "IRR",
    image: "https://images.unsplash.com/photo-1518444028785-8d3e0fa5ee36?w=800&auto=format&fit=crop&q=60",
    category: "کالای دیجیتال",
    rating: 4.5,
  },
  {
    id: "p-4",
    title: "عطر زنانه ۵۰ میلی‌لیتر",
    description: "رایحه‌ای ملایم و ماندگار برای استفاده روزانه",
    price: 2599000,
    currency: "IRR",
    image: "https://images.unsplash.com/photo-1605972704643-41b4a227b7ab?w=800&auto=format&fit=crop&q=60",
    category: "زیبایی و سلامت",
    rating: 4.2,
  },
  {
    id: "p-5",
    title: "کتاب مدیریت زمان",
    description: "یادگیری مهارت‌های عملی برای افزایش بهره‌وری",
    price: 349000,
    currency: "IRR",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&auto=format&fit=crop&q=60",
    category: "کتاب و فرهنگ",
    rating: 4.7,
  },
  {
    id: "p-6",
    title: "کوله‌پشتی مسافرتی ۳۵ لیتری",
    description: "طراحی ارگونومیک با فضای کافی برای سفر",
    price: 1599000,
    currency: "IRR",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&auto=format&fit=crop&q=60",
    category: "ورزش و سفر",
    rating: 4.4,
  },
];

const sampleCategories: Category[] = [
  { id: "c-1", name: "همه" },
  { id: "c-2", name: "کالای دیجیتال" },
  { id: "c-3", name: "مد و پوشاک" },
  { id: "c-4", name: "زیبایی و سلامت" },
  { id: "c-5", name: "کتاب و فرهنگ" },
  { id: "c-6", name: "ورزش و سفر" },
];

const priceValues = sampleProducts.map((product) => product.price);
const ratingValues = sampleProducts.map((product) => product.rating);

const defaultPriceRange = priceValues.length
  ? { min: Math.min(...priceValues), max: Math.max(...priceValues) }
  : { min: 0, max: 0 };

const defaultRatingRange = ratingValues.length
  ? { min: Math.min(...ratingValues), max: Math.max(...ratingValues) }
  : { min: 0, max: 5 };

const baseMeta: ProductSearchMeta = {
  categories: sampleCategories.map((category) => category.name),
  priceRange: defaultPriceRange,
  ratingRange: defaultRatingRange,
};

const normalizeCategories = (value: unknown): string[] | undefined => {
  if (!value) return undefined;
  if (Array.isArray(value)) {
    const flattened = value.flatMap((item) => (typeof item === "string" ? item.split(",") : []));
    const unique = Array.from(new Set(flattened.map((category) => category.trim()).filter(Boolean)));
    return unique.length ? unique : undefined;
  }
  if (typeof value === "string") {
    const items = value
      .split(",")
      .map((category) => category.trim())
      .filter(Boolean);
    return items.length ? Array.from(new Set(items)) : undefined;
  }
  return undefined;
};

const parseNumber = (value: unknown): number | undefined => {
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  if (typeof value === "number" && Number.isFinite(value)) return value;
  return undefined;
};

const parseProductSearchParams = (query: Record<string, unknown>): ProductSearchParams => {
  const params: ProductSearchParams = {};
  const categories = normalizeCategories(query.category ?? query.categories);
  if (categories) params.categories = categories;

  const minPrice = parseNumber(query.minPrice);
  if (typeof minPrice === "number") params.minPrice = minPrice;
  const maxPrice = parseNumber(query.maxPrice);
  if (typeof maxPrice === "number") params.maxPrice = maxPrice;

  const minRating = parseNumber(query.minRating);
  if (typeof minRating === "number") params.minRating = minRating;

  if (typeof query.q === "string" && query.q.trim() !== "") params.q = query.q.trim();

  const sort = typeof query.sort === "string" ? query.sort : undefined;
  if (sort && ["price-asc", "price-desc", "rating-desc", "rating-asc", "title-asc", "title-desc"].includes(sort)) {
    params.sort = sort as ProductSearchParams["sort"];
  }

  return params;
};

const applyProductFilters = (products: Product[], params: ProductSearchParams): Product[] => {
  let result = products;

  if (params.q) {
    const term = params.q.toLowerCase();
    result = result.filter((product) =>
      [product.title, product.description, product.category]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }

  if (params.categories && params.categories.length > 0) {
    const set = new Set(params.categories);
    result = result.filter((product) => set.has(product.category));
  }

  if (typeof params.minPrice === "number") {
    result = result.filter((product) => product.price >= params.minPrice!);
  }

  if (typeof params.maxPrice === "number") {
    result = result.filter((product) => product.price <= params.maxPrice!);
  }

  if (typeof params.minRating === "number") {
    result = result.filter((product) => product.rating >= params.minRating!);
  }

  const sortOrder = params.sort ?? "rating-desc";
  const sorted = [...result];
  switch (sortOrder) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating-asc":
      sorted.sort((a, b) => a.rating - b.rating);
      break;
    case "title-desc":
      sorted.sort((a, b) => b.title.localeCompare(a.title, "fa"));
      break;
    case "title-asc":
      sorted.sort((a, b) => a.title.localeCompare(b.title, "fa"));
      break;
    case "rating-desc":
    default:
      sorted.sort((a, b) => b.rating - a.rating);
      break;
  }

  return sorted;
};

export const listProducts: RequestHandler = (req, res) => {
  const params = parseProductSearchParams(req.query as Record<string, unknown>);
  const filtered = applyProductFilters(sampleProducts, params);

  const response: ProductsResponse = {
    products: filtered,
    total: filtered.length,
    meta: baseMeta,
  };

  res.status(200).json(response);
};

export const listCategories: RequestHandler = (_req, res) => {
  const response: CategoriesResponse = { categories: sampleCategories };
  res.status(200).json(response);
};
