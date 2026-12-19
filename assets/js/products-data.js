/**
 * Unified Product Data Source
 * Contains all 17 SKUs for the Clear Dessert Pack series.
 */

const PRODUCTS = [
  {
    sku: "HK-28188",
    name: "HK-28188 Large Clear Tiramisu Box",
    category: "Rectangular",
    material: "PS",
    size_cm: "28 × 18 × 8 cm",
    capacity_ml: 4000,
    shape: "Rectangular",
    // User-supplied catalogue table, PDF p.1; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "10 cartons",
    carton_size_cm: "61 × 41 × 54 cm",
    qty_per_ctn: 28,
    best_for: "wedding desserts, party tiramisu and catering trays",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/hk-28188-large-clear-tiramisu-box-4000ml.webp",
    slug: "hk-28188-large-clear-tiramisu-box-4000ml",
    meta_title: "HK-28188 Large Clear Tiramisu Box (4000ml) | Wholesale",
    meta_description: "4000ml Large Rectangular Clear Tiramisu Box in food-grade PS, ideal for wedding desserts, party tiramisu and catering trays."
  },
  {
    sku: "HK-21157",
    name: "HK-21157 Clear Tiramisu Container",
    category: "Rectangular",
    material: "PS",
    size_cm: "21 × 15 × 7 cm",
    capacity_ml: 1800,
    shape: "Rectangular",
    // User-supplied catalogue table, PDF p.1; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "10 cartons",
    carton_size_cm: "68 × 49 × 40 cm",
    qty_per_ctn: 72,
    best_for: "large tiramisu boxes and family-size desserts",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/hk-21157-clear-tiramisu-container-1800ml.webp",
    slug: "hk-21157-clear-tiramisu-container-1800ml",
    meta_title: "HK-21157 Clear Tiramisu Container (1800ml) | Wholesale",
    meta_description: "1800ml Rectangular Clear Tiramisu Container in food-grade PS, ideal for large tiramisu boxes and family-size desserts."
  },
  {
    sku: "E1300",
    name: "E1300 Clear PET Dessert Box",
    category: "Rectangular",
    material: "PET",
    size_cm: "18 × 13 × 6.4 cm",
    capacity_ml: 1300,
    shape: "Rectangular",
    // User-supplied catalogue table, PDF p.1; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    carton_size_cm: "67 × 40 × 51 cm",
    qty_per_ctn: 96,
    best_for: "bakery takeaway and standard dessert packaging",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/e1300-clear-pet-dessert-box-1300ml.webp",
    slug: "e1300-clear-pet-dessert-box-1300ml",
    meta_title: "E1300 Clear PET Dessert Box (1300ml) | Wholesale",
    meta_description: "1300ml Rectangular Clear PET Dessert Box in food-grade PET, ideal for bakery takeaway and standard dessert packaging."
  },
  {
    sku: "SSM-016",
    name: "SSM-016 Clear Round Dessert Container",
    category: "Round",
    material: "PS",
    size_cm: "Ø12.2 × 5.5 cm",
    // Capacity follows the supplied PDF table, confirmed by the owner on 2026-10-06.
    capacity_ml: 500,
    shape: "Round",
    // User-supplied catalogue table, PDF p.2; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    carton_size_cm: "67 × 40 × 51 cm",
    qty_per_ctn: 147,
    best_for: "round tiramisu, mousse cake and premium desserts",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-016-clear-round-dessert-container-600ml.webp",
    slug: "ssm-016-clear-round-dessert-container-600ml",
    meta_title: "SSM-016 Clear Round Dessert Container (500ml) | Wholesale",
    meta_description: "500ml Clear Round Dessert Container in food-grade PS, ideal for round tiramisu, mousse cake and premium desserts."
  },
  {
    sku: "SSM-004",
    name: "SSM-004 Clear Square Box",
    category: "Square",
    material: "PS",
    size_cm: "9.5 × 9.5 × 6.3 cm",
    capacity_ml: 450,
    shape: "Square",
    // User-supplied catalogue table, PDF p.3; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    carton_size_cm: "61 × 41 × 54 cm",
    qty_per_ctn: 200,
    best_for: "small dessert portion, single-serve tiramisu",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-004-clear-square-box-450ml.webp",
    slug: "ssm-004-clear-square-box-450ml",
    meta_title: "SSM-004 Clear Square Box (450ml) | Wholesale",
    meta_description: "450ml Clear Square Box in food-grade PS, ideal for small dessert portions and single-serve tiramisu.",
    // Catalogue size/capacity matched to supplied PDF; internal fit and packing units still require order confirmation.
  },
  {
    sku: "HK-034",
    name: "HK-034 Large Clear Tiramisu Box",
    category: "Rectangular",
    material: "PS",
    size_cm: "37 × 20 × 7.2 cm",
    capacity_ml: 4500,
    shape: "Rectangular / Tray",
    // User-supplied catalogue table, PDF p.1; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    carton_size_cm: "66 × 40 × 40 cm",
    qty_per_ctn: 12,
    best_for: "large tiramisu box and catering dessert trays",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/hk-034-large-clear-tiramisu-box-4500ml.webp",
    slug: "hk-034-large-clear-tiramisu-box-4500ml",
    meta_title: "HK-034 Large Clear Tiramisu Box (4500ml) | Wholesale",
    meta_description: "4500ml Large Rectangular Clear Tiramisu Box/Tray in food-grade PS, ideal for large tiramisu box and catering dessert trays.",
    // Catalogue size/capacity matched to supplied PDF; internal fit and packing units still require order confirmation.
  },
  {
    sku: "SM-040",
    name: "SM-040 Clear Tiramisu Box",
    category: "Rectangular",
    material: "PS",
    size_cm: "20 × 13.6 × 5.5 cm",
    capacity_ml: 1250,
    shape: "Rectangular",
    qty_per_ctn: 45,
    best_for: "medium dessert box and tiramisu display",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/sm-040-clear-tiramisu-box-1250ml.webp",
    slug: "sm-040-clear-tiramisu-box-1250ml",
    meta_title: "SM-040 Clear Tiramisu Box (1250ml) | Wholesale",
    meta_description: "1250ml Rectangular Clear Tiramisu Box in food-grade PS, ideal for medium dessert box and tiramisu display."
  },
  {
    sku: "SSM-045",
    name: "SSM-045 Clear Dessert Container",
    category: "Rectangular",
    material: "PS",
    size_cm: "16 × 13 × 4.8 cm",
    capacity_ml: 600,
    shape: "Rectangular",
    qty_per_ctn: 117,
    best_for: "medium dessert box and standard mousse cake",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-045-clear-dessert-container-600ml.webp",
    slug: "ssm-045-clear-dessert-container-600ml",
    meta_title: "SSM-045 Clear Dessert Container (600ml) | Wholesale",
    meta_description: "600ml Rectangular Clear Dessert Container in food-grade PS, ideal for medium dessert box and standard mousse cake.",
    // TODO: confirm final specification with supplier before launch
  },
  {
    sku: "SSM-002",
    name: "SSM-002 Clear Rectangular Box",
    category: "Rectangular",
    material: "PS",
    size_cm: "11.8 × 6 × 5.1 cm",
    // Capacity follows the supplied PDF table, confirmed by the owner on 2026-10-06.
    capacity_ml: 240,
    shape: "Rectangular",
    // User-supplied catalogue table, PDF p.3; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    qty_per_ctn: 294,
    best_for: "small dessert box and tiramisu portion",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-002-clear-rectangular-box-300ml.webp",
    slug: "ssm-002-clear-rectangular-box-300ml",
    meta_title: "SSM-002 Clear Rectangular Box (240ml) | Wholesale",
    meta_description: "240ml Rectangular Clear Dessert Box in food-grade PS, ideal for small dessert box and tiramisu portions."
  },
  {
    sku: "SSM-012",
    name: "SSM-012 Clear Rectangular Box",
    category: "Rectangular",
    material: "PS",
    size_cm: "11.8 × 6 × 7 cm",
    // Capacity follows the supplied PDF table, confirmed by the owner on 2026-10-06.
    capacity_ml: 350,
    shape: "Rectangular",
    // User-supplied catalogue table, PDF p.3; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    qty_per_ctn: 225,
    best_for: "small dessert box and tall tiramisu",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-012-clear-rectangular-box-400ml.webp",
    slug: "ssm-012-clear-rectangular-box-400ml",
    meta_title: "SSM-012 Clear Rectangular Box (350ml) | Wholesale",
    meta_description: "350ml Rectangular Clear Dessert Box in food-grade PS, ideal for small dessert box and tall tiramisu."
  },
  {
    sku: "SSM-205",
    name: "SSM-205 Clear Square Box",
    category: "Square",
    material: "PS",
    size_cm: "8.5 × 8.5 × 6.3 cm",
    // Capacity follows the supplied PDF table, confirmed by the owner on 2026-10-06.
    capacity_ml: 350,
    shape: "Square",
    // User-supplied catalogue table, PDF p.3; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    qty_per_ctn: 258,
    best_for: "small dessert box and mousse cake",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-205-clear-square-box-380ml.webp",
    slug: "ssm-205-clear-square-box-380ml",
    meta_title: "SSM-205 Clear Square Box (350ml) | Wholesale",
    meta_description: "350ml Square Clear Dessert Box in food-grade PS, ideal for small dessert box and mousse cake."
  },
  {
    sku: "SSM-028",
    name: "SSM-028 Clear Rectangular Box",
    category: "Rectangular",
    material: "PS",
    size_cm: "13 × 8.5 × 6.2 cm",
    // Capacity follows the supplied PDF table, confirmed by the owner on 2026-10-06.
    capacity_ml: 550,
    shape: "Rectangular",
    // User-supplied catalogue table, PDF p.2; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    carton_size_cm: "67 × 40 × 51 cm",
    // Current photo count confirmed by the owner on 2026-12-19. One set includes the box and matching lid.
    qty_per_ctn: 183,
    best_for: "medium rectangular dessert box and cake packaging",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-028-clear-rectangular-box-500ml.webp",
    slug: "ssm-028-clear-rectangular-box-500ml",
    meta_title: "SSM-028 Clear Rectangular Box (550ml) | Wholesale",
    meta_description: "550ml Rectangular Clear Dessert Box in food-grade PS, ideal for medium rectangular dessert box and cake packaging."
  },
  {
    sku: "SSM-024",
    review_note: "Model dimensions and capacity require confirmation before ordering. Image annotations and catalogue specifications are not yet reconciled.",
    dimension_review: true,
    specification_review: true,
    name: "SSM-024 Clear Square Box",
    category: "Square",
    material: "PS",
    size_cm: "11.8 × 11.8 × 6 cm",
    capacity_ml: 600,
    shape: "Square",
    qty_per_ctn: 125,
    best_for: "medium square dessert box and tiramisu cake",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-024-clear-square-box.webp",
    slug: "ssm-024-clear-square-box-600ml",
    meta_title: "SSM-024 Clear Square Box | Confirm Specifications",
    meta_description: "SSM-024 clear square dessert box. Confirm model dimensions, capacity and matching lid before ordering."
  },
  {
    sku: "SSM-018",
    name: "SSM-018 Clear Square Box",
    category: "Square",
    material: "PS",
    size_cm: "10.5 × 10.5 × 6 cm",
    // Capacity follows the supplied PDF table, confirmed by the owner on 2026-10-06.
    capacity_ml: 550,
    shape: "Square",
    // User-supplied catalogue table, PDF p.2; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "5 cartons",
    carton_size_cm: "67 × 40 × 45 cm",
    // Current photo count confirmed by the owner on 2026-12-19. One set includes the box and matching lid.
    qty_per_ctn: 180,
    best_for: "medium square dessert box and tall tiramisu",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/ssm-018-clear-square-box-500ml.webp",
    slug: "ssm-018-clear-square-box-500ml",
    meta_title: "SSM-018 Clear Square Box (550ml) | Wholesale",
    meta_description: "550ml Square Clear Dessert Box in food-grade PS, ideal for medium square dessert box and tall tiramisu."
  },
  {
    sku: "HK-37106",
    name: "HK-37106 Clear Tiramisu Box",
    category: "Rectangular",
    material: "PS",
    size_cm: "37 × 10 × 6 cm",
    // Capacity follows the supplied PDF table, confirmed by the owner on 2026-10-06.
    capacity_ml: 1800,
    shape: "Rectangular",
    // User-supplied catalogue table, PDF p.6; reviewed 2026-10-06. Not internal measurements.
    wholesale_moq: "500 sets",
    carton_size_cm: "61 × 40 × 35 cm",
    qty_per_ctn: 100,
    best_for: "medium tiramisu box and bakery takeaway",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/hk-37106-clear-tiramisu-box-1300ml.webp",
    slug: "hk-37106-clear-tiramisu-box-1300ml",
    meta_title: "HK-37106 Clear Tiramisu Box (1800ml) | Wholesale",
    meta_description: "1800ml Rectangular Clear Dessert Box in food-grade PS, ideal for medium tiramisu box and bakery takeaway."
  },
  {
    sku: "HK-30117",
    name: "HK-30117 Clear PS Tray / Box (30x11)",
    category: "Rectangular",
    material: "PS",
    size_cm: "30 × 11 × 7.1 cm",
    capacity_ml: 2300,
    shape: "Rectangular / Tray",
    qty_per_ctn: 40,
    best_for: "long dessert tray and catering share plates",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/clear-ps-tray-box-30-11-7.webp",
    slug: "hk-30117-clear-ps-tray-box-30-11-7",
    meta_title: "HK-30117 Clear PS Tray / Box (2300ml) | Wholesale",
    meta_description: "2300ml Rectangular Clear Dessert Box / Tray in food-grade PS, ideal for long dessert tray and catering share plates."
  },
  {
    sku: "HK-40117",
    review_note: "Confirm the exact model and external dimensions before ordering; image and catalogue lengths differ.",
    dimension_review: true,
    name: "HK-40117 Clear PS Tray / Box (40x11)",
    category: "Rectangular",
    material: "PS",
    size_cm: "40 × 11 × 7.1 cm",
    capacity_ml: 3000,
    shape: "Rectangular / Tray",
    qty_per_ctn: 32,
    best_for: "extra large dessert tray and catering presentation",
    custom_options: "Paper sleeves, logo stickers, ribbons, cocoa stencils",
    image: "assets/img/products/clear-ps-box-40-11-7.webp",
    slug: "hk-40117-clear-ps-box-40-11-7",
    meta_title: "HK-40117 Clear PS Tray / Box (3000ml) | Wholesale",
    meta_description: "3000ml Rectangular Clear Dessert Box / Tray in food-grade PS, ideal for extra large dessert tray and catering presentation."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PRODUCTS;
}
