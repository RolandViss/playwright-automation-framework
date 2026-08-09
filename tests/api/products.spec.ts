import { test, expect } from '@playwright/test';
import { ProductsResponseSchema } from './types';

test('Retrieve the product catalog', async ({ request }) => {
  const response = await request.get('/products');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const rawBody = await response.json();
  const body = ProductsResponseSchema.parse(rawBody);

  expect(body.data.length).toBeGreaterThan(0);
  expect(body.total).toBeGreaterThanOrEqual(body.data.length);
});

test('Retrieve a specific page of the product catalog', async ({ request }) => {
  const page1Response = await request.get('/products?page=1');
  const page1Body = ProductsResponseSchema.parse(await page1Response.json());

  const page2Response = await request.get('/products?page=2');
  expect(page2Response.status()).toBe(200);
  const page2Body = ProductsResponseSchema.parse(await page2Response.json());

  expect(page2Body.current_page).toBe(2);
  const page1Ids = page1Body.data.map((p) => p.id);
  const page2Ids = page2Body.data.map((p) => p.id);
  expect(page2Ids.every((id) => !page1Ids.includes(id))).toBe(true);
});

test('Sort the product catalog by price', async ({ request }) => {
  const response = await request.get('/products?sort=price,asc');

  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  const prices = body.data.map((p) => p.price);
  const sortedPrices = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sortedPrices);
});

test('Filter the product catalog by brand', async ({ request }) => {
  const baselineResponse = await request.get('/products?page=1');
  const baselineBody = ProductsResponseSchema.parse(await baselineResponse.json());
  const brandId = baselineBody.data[0].brand.id;

  const response = await request.get(`/products?by_brand=${brandId}`);
  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.every((p) => p.brand.id === brandId)).toBe(true);
});

test('Filter the product catalog by category', async ({ request }) => {
  const baselineResponse = await request.get('/products?page=1');
  const baselineBody = ProductsResponseSchema.parse(await baselineResponse.json());
  const categoryId = baselineBody.data[0].category.id;

  const response = await request.get(`/products?by_category=${categoryId}`);
  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.every((p) => p.category.id === categoryId)).toBe(true);
});

test('Filter the product catalog by rental availability', async ({ request }) => {
  const response = await request.get('/products?is_rental=true');

  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.every((p) => p.is_rental === true)).toBe(true);
});

test('Filter the product catalog by price range', async ({ request }) => {
  const response = await request.get('/products?between=price,10,30');

  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.every((p) => p.price >= 10 && p.price <= 30)).toBe(true);
});

test('Combine a category filter with sorting', async ({ request }) => {
  const baselineResponse = await request.get('/products?page=1');
  const baselineBody = ProductsResponseSchema.parse(await baselineResponse.json());
  const categoryId = baselineBody.data[0].category.id;

  const response = await request.get(`/products?by_category=${categoryId}&sort=price,asc`);
  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.every((p) => p.category.id === categoryId)).toBe(true);
  const prices = body.data.map((p) => p.price);
  const sortedPrices = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sortedPrices);
});

test('Request an out-of-range page', async ({ request }) => {
  const response = await request.get('/products?page=9999');

  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBe(0);
  expect(body.from).toBeNull();
  expect(body.to).toBeNull();
});

test('Filter by an unknown brand ID', async ({ request }) => {
  const response = await request.get('/products?by_brand=nonexistent-brand-id');

  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBe(0);
});

test('Filter by an unknown category ID', async ({ request }) => {
  const response = await request.get('/products?by_category=nonexistent-category-id');

  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBe(0);
});

test('Reject an unsupported HTTP method on the products collection', async ({ request }) => {
  const response = await request.delete('/products');

  expect(response.status()).toBe(405);
});

test('Retrieve the product catalog via HTTP QUERY', async ({ request }) => {
  const response = await request.fetch('/products', { method: 'QUERY', data: {} });

  expect(response.status()).toBe(200);
  const body = ProductsResponseSchema.parse(await response.json());

  expect(body.data.length).toBeGreaterThan(0);
});

test('Reject HTTP QUERY without the required JSON request format', async ({ request }) => {
  const response = await request.fetch('/products', { method: 'QUERY' });

  expect(response.status()).toBe(415);
});
