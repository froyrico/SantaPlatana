/*
  # Insert initial products data

  1. Initial Products
    - Insert sample jewelry products with all required fields
    - Include different categories: anillos, collares, pulseras, aretes
    - Set proper pricing, ratings, and product information

  2. Data Structure
    - All products have proper UUIDs, names, descriptions
    - Images stored as JSON arrays with Pexels URLs
    - Categories match the enum constraint
    - Proper pricing with some having original_price for discounts
*/

-- Insert initial jewelry products
INSERT INTO products (
  id,
  name,
  description,
  price,
  original_price,
  category,
  images,
  is_new,
  rating,
  reviews
) VALUES
-- Anillos
(
  gen_random_uuid(),
  'Anillo de Compromiso Diamante',
  'Elegante anillo de compromiso con diamante central de 1 quilate en oro blanco de 18k. Diseño clásico y atemporal.',
  25000,
  30000,
  'anillos',
  '["https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg", "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg"]',
  true,
  4.9,
  127
),
(
  gen_random_uuid(),
  'Anillo Solitario Oro Rosa',
  'Hermoso anillo solitario en oro rosa de 14k con diamante de corte princesa. Perfecto para ocasiones especiales.',
  18500,
  null,
  'anillos',
  '["https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg", "https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg"]',
  false,
  4.8,
  89
),
(
  gen_random_uuid(),
  'Anillo Vintage Esmeralda',
  'Anillo vintage con esmeralda central rodeada de pequeños diamantes en oro amarillo de 18k. Diseño único y sofisticado.',
  22000,
  25000,
  'anillos',
  '["https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg", "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"]',
  false,
  4.7,
  64
),

-- Collares
(
  gen_random_uuid(),
  'Collar Perlas Cultivadas',
  'Elegante collar de perlas cultivadas de agua dulce con cierre en oro blanco. Longitud de 45cm, perfecto para cualquier ocasión.',
  8500,
  null,
  'collares',
  '["https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg", "https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg"]',
  true,
  4.6,
  156
),
(
  gen_random_uuid(),
  'Collar Cadena Oro Amarillo',
  'Cadena de oro amarillo de 18k con eslabones tipo cubano. Diseño masculino y elegante, longitud de 60cm.',
  12000,
  15000,
  'collares',
  '["https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg", "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"]',
  false,
  4.8,
  92
),
(
  gen_random_uuid(),
  'Collar Colgante Corazón',
  'Delicado collar con colgante en forma de corazón con diamantes incrustados en oro rosa de 14k. Regalo perfecto.',
  6500,
  null,
  'collares',
  '["https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg", "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg"]',
  true,
  4.9,
  203
),

-- Pulseras
(
  gen_random_uuid(),
  'Pulsera Tennis Diamantes',
  'Pulsera tennis con diamantes de corte redondo en oro blanco de 18k. Elegancia y sofisticación en cada detalle.',
  35000,
  40000,
  'pulseras',
  '["https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg", "https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg"]',
  true,
  5.0,
  78
),
(
  gen_random_uuid(),
  'Pulsera Eslabones Oro',
  'Pulsera de eslabones en oro amarillo de 14k con cierre de seguridad. Diseño clásico y versátil.',
  4500,
  null,
  'pulseras',
  '["https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg", "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"]',
  false,
  4.5,
  134
),
(
  gen_random_uuid(),
  'Pulsera Charm Personalizada',
  'Pulsera de charms personalizable en plata 925 con baño de oro. Incluye 3 charms iniciales de regalo.',
  2800,
  3500,
  'pulseras',
  '["https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg", "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg"]',
  true,
  4.4,
  267
),

-- Aretes
(
  gen_random_uuid(),
  'Aretes Diamante Solitario',
  'Aretes solitario con diamantes de 0.5 quilates cada uno en oro blanco de 18k. Clásicos y elegantes.',
  15000,
  null,
  'aretes',
  '["https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg", "https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg"]',
  false,
  4.8,
  145
),
(
  gen_random_uuid(),
  'Aretes Perla y Diamante',
  'Aretes con perlas cultivadas y pequeños diamantes en oro rosa de 14k. Combinación perfecta de elegancia.',
  7500,
  9000,
  'aretes',
  '["https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg", "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"]',
  true,
  4.7,
  98
),
(
  gen_random_uuid(),
  'Aretes Argolla Oro',
  'Aretes tipo argolla en oro amarillo de 14k con acabado brillante. Diseño versátil para uso diario.',
  3200,
  null,
  'aretes',
  '["https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg", "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg"]',
  false,
  4.6,
  189
);