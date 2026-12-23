/* Approved buyer-guide links can prefill the existing contact form. */
const applyArticleEnquiryContext = () => {
  if (window.location.pathname.replace(/\/$/, '') !== '/contact') return;
  const contexts = {
  "cake-slice-containers-for-tiramisu": {
    "product": "Individual cake slice containers",
    "application": "How to Choose Cake Slice Containers for Rectangular Tiramisu",
    "fields": [
      "Usable slab size and cutting grid",
      "Largest slice with board, tab and topping (L × W × H in mm)",
      "Preferred tin or clear box and sets required",
      "Destination country and postal code"
    ]
  },
  "tamper-evident-labels-for-dessert-boxes": {
    "product": "Chilled dessert boxes and labels",
    "application": "How to Choose Tamper-Evident Labels for Chilled Dessert Boxes",
    "fields": [
      "Box model, lid and quantity in sets",
      "Surface temperature and moisture at application",
      "Seal position, artwork and opening signal required",
      "Destination country and postal code"
    ]
  },
  "mini-loaf-pan-lid-compatibility": {
    "product": "N214(166) foil pan and PET lid",
    "application": "How to Match Mini Loaf Pans With Lids Across Two Deliveries",
    "fields": [
      "Pan and lid codes, colors and lot numbers",
      "Pairings tested and counts of remaining parts",
      "Complete sets or replacement parts requested",
      "Destination country and postal code"
    ]
  },
  "cake-box-size-for-cake-boards": {
    "product": "Round PET boxes with handles",
    "application": "Will an 8- or 10-Inch Cake Board Fit a Box With a Handle?",
    "fields": [
      "Board diameter and maximum span with tab (mm)",
      "Packed height, total weight and carrying conditions",
      "HK-2380 or HK-2680 and sets needed",
      "Destination country and postal code"
    ]
  },
  "wedding-tiramisu-bowl-portions": {
    "product": "Stainless steel pedestal bowls",
    "application": "How to Choose a Tiramisu Bowl for a 100-Guest Wedding",
    "fields": [
      "Event date, stations and servings per station",
      "Available counter space and measured trial yield",
      "NX-309 or NX-310 and number of empty bowls",
      "Destination country and postal code"
    ]
  },
  "oval-glass-dish-replacement-lid": {
    "product": "Oval glass dish and cover compatibility",
    "application": "How to Measure an Oval Glass Dish for a Replacement Lid",
    "fields": [
      "Dish model, lot and old cover code if known",
      "Seating length and width, measuring height and edge profile",
      "Number of dishes and covers needed separately",
      "Destination country and postal code"
    ]
  },
  "filling-tiramisu-containers-clean-layers": {
    "product": "Filling & presentation — tiramisu containers",
    "application": "How to Fill Tiramisu Containers with Clean, Visible Layers",
    "fields": [
      "Direct filling or inserted portion, tool width and withdrawal path",
      "Finished portion, board and decoration dimensions in mm",
      "Where the first mark appears and the sample model tested",
      "Sets per model and, for foil pans, where the topping first touches the lid",
      "Destination country and postcode"
    ]
  },
  "tiramisu-containers-250g-500g": {
    "product": "Portion weight — tiramisu containers",
    "application": "250g and 500g Tiramisu Containers: Choose by Filled Weight",
    "fields": [
      "Target net dessert weight (g) and recipe version",
      "Direct fill or slice on a board",
      "Finished dimensions including board and highest topping",
      "Candidate container, matching lid and measured gap above the topping",
      "Sets needed per model (one box and one matching lid per set)",
      "Delivery country, postcode and required date"
    ]
  },
  "single-serve-vs-family-tiramisu-containers": {
    "product": "Single portions & sharing — tiramisu containers",
    "application": "Single-Serve vs Family-Size Tiramisu Containers for Bakeries",
    "fields": [
      "Individual and sharing dessert dimensions, including topping and board",
      "Target net fill per pack and batch output",
      "Serving method, shelf opening or carrier limits",
      "Candidate models and complete plastic sets per model (one box and one matching lid per set)",
      "Destination country and postcode"
    ]
  },
  "storing-empty-tiramisu-containers": {
    "product": "Empty packaging storage — tiramisu containers",
    "application": "How to Store Empty Tiramisu Containers Before Filling",
    "fields": [
      "Box model and matching lid reference",
      "Usable sets per model, spare parts and intact cartons if required",
      "Carton dimensions, sets per carton or inner packing details needed",
      "Shelf opening or handling constraints, if relevant",
      "Affected quantity, component lot and storage issue, if applicable",
      "Destination country and postcode"
    ]
  },
  "tiramisu-container-inventory-reorder": {
    "product": "Inventory & replenishment — tiramisu containers",
    "application": "Tiramisu Container Inventory: When to Reorder Bodies and Lids",
    "fields": [
      "Box model and approved matching lid reference",
      "Free boxes or pans and matching lids after holds and reservations",
      "Replenishment quantity in complete sets or full cartons per model",
      "Confirmed pack size or model to check (N214(166) has 2,500 sets per carton)",
      "Delivery country, postcode and required usable date",
      "Earliest quantity needed and any split delivery dates"
    ]
  },
  "tiramisu-packaging-distributor-starter-range": {
    "product": "Distributor sourcing — tiramisu containers",
    "application": "Tiramisu Packaging for Distributors: Build a Starter Range",
    "fields": [
      "Trade customer types and portion formats",
      "Candidate models and matching lids",
      "Weekly sets and opening cartons per model, including any N214(166) pan and PET lid sets",
      "Resale unit, sample requirements and any sealed-carton orders",
      "Packed dimensions, gross weight and mix options to confirm",
      "Delivery country, postcode and required date"
    ]
  },
  "glass-vs-plastic-tiramisu-containers": {
    "product": "Tiramisu containers — material selection",
    "application": "Glass vs Plastic Tiramisu Containers: Buyer Guide",
    "fields": [
      "Glass dish model and pieces needed, with any cover requested separately",
      "Plastic model and complete sets needed (one box and one matching lid per set)",
      "Dessert dimensions and net weight",
      "Clear length × width × height inside the carrier",
      "Service route and return deadline, if applicable",
      "Delivery country, postcode and required date"
    ]
  },
  "tiramisu-containers-refrigerated-display": {
    "product": "Tiramisu containers — refrigerated display",
    "application": "Tiramisu Containers for Refrigerated Display: Lid Fit and Condensation Checks",
    "fields": [
      "Body and matching lid reference, topping height",
      "Stage and surface where moisture first appeared",
      "Display conditions, label or sleeve and handling route",
      "Complete sets per model and viewing angle through the lid",
      "Destination country, postcode and sample deadline"
    ]
  },
  "tiramisu-container-lid-not-closing": {
    "product": "Tiramisu containers — lid troubleshooting",
    "application": "Why Won’t Your Tiramisu Container Lid Close? A Troubleshooting Guide",
    "fields": [
      "Body and lid reference and order batch",
      "First change in fit with the empty container, insert, board or dessert",
      "Affected quantity and photos",
      "Dessert height and storage conditions"
    ]
  },
  "stacking-filled-tiramisu-containers": {
    "product": "Tiramisu containers — filled-pack stacking",
    "application": "Stackable Tiramisu Containers: Filled-Pack Load Checks",
    "fields": [
      "Box model and matching lid reference",
      "Gross mass per filled pack (g) and tallest topping height (mm)",
      "Layers including bottom, support points and any divider or tray",
      "Hold duration, storage conditions and first change observed",
      "Complete sets per model and points of contact on the lower lid",
      "Destination country, postcode and required sample date"
    ]
  },
  "tiramisu-containers-for-delivery": {
    "product": "Tiramisu containers — delivery packaging",
    "application": "Tiramisu Containers for Delivery: Filled-Pack Trial Guide",
    "fields": [
      "Box model and matching lid reference",
      "Dessert dimensions and filled pack mass",
      "Carrier opening and clear base dimensions, supports or dividers",
      "Bag or tote, drop sequence and first issue observed, if any",
      "Complete sets per model or N214(166) cartons (2,500 pan and PET lid sets each)",
      "For foil pans or tins, size including rim or clasps and change in the insert and board gaps",
      "Delivery country, postcode and required sample date"
    ]
  },
  "tiramisu-container-cost-per-set": {
    "product": "Tiramisu containers — cost comparison",
    "application": "How to Compare Tiramisu Container Costs per Complete Set",
    "fields": [
      "Model and matching lid",
      "Plastic sets per model or N214(166) cartons (2,500 pan and PET lid sets each)",
      "Metal pack components and quantities per case for separately quoted trays and lids",
      "Oval glass dishes in pieces, if needed",
      "Delivery country and postcode",
      "Packing and delivery charges to include",
      "Printed accessories and quantity per design, if needed"
    ]
  }
,
    'tiramisu-container-size-guide': {
      product: 'Tiramisu containers — size selection',
      application: 'Tiramisu container size selection',
      fields: ['Selected model or models (if known)', 'Finished dessert length × width × height including board and topping', 'Target portion weight if filling directly', 'Flat base, clear opening and space beneath the closed lid, if measured', 'Sets per model and any insert required for a clasp tin', 'Destination country and postcode']
    },
    'tiramisu-container-wholesale-buying-guide': {
      product: 'Wholesale tiramisu container order',
      application: 'Wholesale tiramisu container procurement',
      fields: ['Model or finished dessert dimensions', 'Plastic sets per model (1 box and 1 matching lid per set)', 'For metal packs, pan or tin size, matching lid, insert if needed and quantity per design', 'Oval glass dishes in pieces, if needed', 'Printed accessories and quantity per design, if needed', 'Destination country, postcode and required arrival date', 'Sample and document requirements']
    },
    'how-to-test-tiramisu-packaging-samples': {
      product: 'Tiramisu packaging sample review',
      application: 'Filled sample and lid fit approval',
      fields: [
        "Box model and matching lid version, if known",
        "Dessert dimensions including board, peak height and net weight",
        "Storage, stacking and delivery conditions",
        "Sample sets needed per model (one box and one matching lid per set)",
      "For metal packs, lid type, closure, insert revision and smallest measured gap",
        "Open fit or document questions and sample ID, if any",
        "Delivery country, postcode and required date"
      ]
    },
    'eco-friendly-dessert-containers-bulk': {
      product: 'Tiramisu container material review',
      application: 'Model-specific environmental documentation',
      fields: ['Container body and matching lid SKU', 'Environmental claim and document scope to verify', 'Order quantity and destination market', 'Intended dessert and handling conditions']
    },
    'how-to-choose-large-tiramisu-box': {
      product: 'PS and PET tiramisu container comparison',
      application: 'PS/PET container sample comparison',
      fields: [
        "Candidate models and matching lid codes, if known",
        "Body and lid material requirements or clear appearance only",
        "Dessert dimensions, topping height and filled weight",
        "Storage, display and transport conditions",
        "Required documents and any recycled-content target by component",
        "Sets per model (one box and one matching lid per set)",
        "Destination country, postcode and required date"
      ]
    },
    'custom-dessert-packaging-guide': {
      product: 'Tiramisu box paper sleeve or logo label',
      application: 'Branded tiramisu container quotation',
      fields: ['Selected container and lid SKU', 'For clasp tins, closed width across the clasps and sleeve removal direction', 'Sleeve or label design, dimensions and artwork', 'Quantity per design and packing process', 'Destination postcode and sample requirement']
    },
    'how-to-use-acrylic-cocoa-stencils': {
      product: 'Tiramisu cocoa stencil and container',
      application: 'Cocoa stencil with tiramisu container',
      fields: ["Exact text, artwork revision and preferred contrast (dark or light letters)", "Visible dessert area and design size in mm", "Box and matching lid, quantity in complete sets", "Stencil copies per design and number of workstations", "Event date, sample deadline, destination country and postcode"]
    }
  };
  const slug = new URLSearchParams(window.location.search).get('guide');
  const context = Object.prototype.hasOwnProperty.call(contexts, slug) ? contexts[slug] : null;
  const form = document.querySelector('[data-inquiry-form]');
  if (!context || !form) return;
  const product = form.querySelector('[name="product"]');
  const message = form.querySelector('[name="message"]');
  if (product && !product.value.trim()) product.value = context.product;
  if (message && !message.value.trim()) {
    message.value = `Source article: https://www.cleardessertpack.com/${slug}\n\n${context.fields.map(field => `${field}:`).join('\n')}`;
  }
  if (!form.querySelector('[name="application"]')) {
    const field = document.createElement('input');
    field.type = 'hidden';
    field.name = 'application';
    field.value = context.application;
    form.appendChild(field);
  }
};
// Run after the existing form's DOMContentLoaded initializer has set its fields.
if (document.readyState === 'complete') applyArticleEnquiryContext();
else document.addEventListener('DOMContentLoaded', applyArticleEnquiryContext, { once: true });
