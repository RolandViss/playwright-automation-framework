import { z } from 'zod';

export const BrandSchema = z.object({
  id: z.string(),
  name: z.string(),
  // Documented on BrandResponse, but GET /products never returns it live
  // (verified) — modeled optional per that confirmed discrepancy.
  slug: z.string().optional(),
});

export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  // Documented on CategoryResponse, but GET /products never returns these
  // live (verified) — modeled optional per that confirmed discrepancy.
  parent_id: z.string().nullable().optional(),
  sub_categories: z.array(z.unknown()).optional(),
});

export const ImageSchema = z.object({
  id: z.string(),
  by_name: z.string(),
  by_url: z.string(),
  source_name: z.string(),
  source_url: z.string(),
  file_name: z.string(),
  title: z.string(),
});

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  is_location_offer: z.boolean(),
  is_rental: z.boolean(),
  in_stock: z.boolean(),
  co2_rating: z.string(),
  is_eco_friendly: z.boolean(),
  product_image: ImageSchema,
  category: CategorySchema,
  brand: BrandSchema,
});

export const ProductsResponseSchema = z.object({
  current_page: z.number().int(),
  data: z.array(ProductSchema),
  // Documented as plain "integer" (non-nullable), but verified live: becomes
  // null when the requested page has zero results (confirmed via an
  // out-of-range page). Modeled nullable per that confirmed discrepancy.
  from: z.number().int().nullable(),
  last_page: z.number().int(),
  per_page: z.number().int(),
  to: z.number().int().nullable(),
  total: z.number().int(),
});

export type Product = z.infer<typeof ProductSchema>;
export type ProductsResponse = z.infer<typeof ProductsResponseSchema>;
