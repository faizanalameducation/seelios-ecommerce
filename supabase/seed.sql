-- Seed data for products table
-- Run this after creating the schema

INSERT INTO products (id, name, description, price, category, image_url, images, sizes, tag, stock) VALUES
(1, 'Air Max Pulse', 'Inspired by the energy of London''s music scene, the Air Max Pulse brings an underground touch to the iconic Air Max line. Its textile-wrapped midsole and vacuum-sealed accents keep it looking fresh and clean.', 139.99, 'Men''s Shoes', '/images/products/Air Max Pulse/Side View.jpg', 
 '["/images/products/Air Max Pulse/Side View.jpg", "/images/products/Air Max Pulse/Front View.jpg", "/images/products/Air Max Pulse/Top View.jpg", "/images/products/Air Max Pulse/Back Side.jpg"]'::jsonb,
 '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb,
 'Best Seller', 50),

(2, 'Jordan Retro High', 'The Air Jordan 1 Retro High OG remakes the classic sneaker, giving you a fresh look with a familiar feel. Premium materials with new colors and textures give a modern expression to an all-time favorite.', 179.99, 'Men''s Shoes', '/images/products/Jordan Retro High/Side View.jpg',
 '["/images/products/Jordan Retro High/Side View.jpg", "/images/products/Jordan Retro High/Front View.jpg", "/images/products/Jordan Retro High/Top View.jpg", "/images/products/Jordan Retro High/Back view.jpg"]'::jsonb,
 '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb,
 'New', 30),

(3, 'Zoom Fly 5', 'Bridge the gap between your weekend training run and race day in a durable design that can be deployed not just at the starting line of your favorite race, but in the days and months after your conquest.', 159.99, 'Running Shoes', '/images/products/Zoom Fly 5/Side View.jpg',
 '["/images/products/Zoom Fly 5/Side View.jpg", "/images/products/Zoom Fly 5/Front View.jpg", "/images/products/Zoom Fly 5/Top View.jpg", "/images/products/Zoom Fly 5/Back View.jpg"]'::jsonb,
 '["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"]'::jsonb,
 NULL, 40),

(4, 'Dri-FIT Advanced', 'Take your training to the next level with the Nike Dri-FIT Advanced. Engineered for breathability and mobility.', 79.99, 'Apparel', '/images/products/Dri-FIT Advanced/Front View.jpg',
 '["/images/products/Dri-FIT Advanced/Front View.jpg", "/images/products/Dri-FIT Advanced/Side View.jpg", "/images/products/Dri-FIT Advanced/Top View.jpg", "/images/products/Dri-FIT Advanced/Back View.jpg"]'::jsonb,
 '["S", "M", "L", "XL", "XXL"]'::jsonb,
 NULL, 75),

(5, 'Tech Fleece Hoodie', 'Smooth on both sides, Tech Fleece offers premium warmth and an elevated look without adding weight or bulk.', 130.00, 'Sportswear', 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop',
 '["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop"]'::jsonb,
 '["S", "M", "L", "XL", "XXL"]'::jsonb,
 'Popular', 60),

(6, 'Heritage Backpack', 'Take your gear to go with the Nike Heritage Backpack. Its spacious main compartment features a sleeve that holds up to a 15-inch laptop, so your computer is never out of reach.', 55.00, 'Accessories', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1887&auto=format&fit=crop',
 '["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1887&auto=format&fit=crop"]'::jsonb,
 '["One Size"]'::jsonb,
 NULL, 100);

-- Reset the sequence to continue from the last inserted ID
SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));
