import { RequestHandler } from "express";
import { Category, Product, ProductsResponse, CategoriesResponse } from "@shared/api";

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

export const listProducts: RequestHandler = (_req, res) => {
  const response: ProductsResponse = { products: sampleProducts };
  res.status(200).json(response);
};

export const listCategories: RequestHandler = (_req, res) => {
  const response: CategoriesResponse = { categories: sampleCategories };
  res.status(200).json(response);
};
