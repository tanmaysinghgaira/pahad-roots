const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const STORAGE = {
  cart: "pahadRootsCart_v2",
  responses: "pahadRootsResponses_v2",
  helpful: "pahadRootsHelpful_v2"
};

const FREE_SHIPPING_MIN = 999;
const SHIPPING_FEE = 79;

const PRODUCTS = [
  {
    id: "ashwagandha-powder",
    name: "Himalayan Ashwagandha Root Powder",
    category: "herbs",
    region: "Uttarakhand",
    altitude: "1,650m",
    badge: "Best Seller",
    travelReady: false,
    inStock: true,
    bestsellerRank: 1,
    rating: 4.9,
    reviewsCount: 84,
    image: "assets/prod-ashwagandha.jpg",
    alt: "Pahad Roots labeled kraft pouch of Himalayan Ashwagandha Root Powder beside wooden spoon and dried roots",
    short: "Pure sun-dried Withania somnifera root powder stone-milled in small batches for calm energy and sleep support.",
    variants: [
      { label: "80g Pouch", price: 425, mrp: 550 },
      { label: "160g Twin", price: 799, mrp: 1050 }
    ],
    details: {
      benefits: [
        "100% pure single-origin Himalayan Ashwagandha root—no stems, leaves, or maltodextrin fillers.",
        "Naturally rich in adaptogenic withanolides supporting restful sleep, stamina, and daily stress balance.",
        "Cleaned, shade-dried, and stone-milled by village self-help groups in Uttarakhand."
      ],
      usage: "Whisk 1/2 teaspoon (2–3g) into warm milk, almond milk, or lukewarm water with raw honey after dinner.",
      origin: "Packaged under the Pahad Roots kraft label with batch elevation, harvest season, and moisture-lock zip seal."
    }
  },
  {
    id: "moringa-powder",
    name: "Himalayan Moringa Leaf Powder",
    category: "herbs",
    region: "Himachal Pradesh",
    altitude: "1,400m",
    badge: "Superfood",
    travelReady: true,
    inStock: true,
    bestsellerRank: 2,
    rating: 4.9,
    reviewsCount: 62,
    image: "assets/prod-moringa.jpg",
    alt: "Pahad Roots labeled pouch of Himalayan Moringa Leaf Powder with vibrant green powder dish",
    short: "Vibrant shade-dried foothill moringa leaves packed with natural plant protein, iron, and clean micronutrients.",
    variants: [
      { label: "80g Pouch", price: 425, mrp: 550 },
      { label: "160g Twin", price: 789, mrp: 1040 }
    ],
    details: {
      benefits: [
        "Shade-dried within hours of plucking to retain vivid chlorophyll green color and heat-sensitive Vitamin C.",
        "High in natural iron, calcium, potassium, and complete plant amino acids.",
        "Zero preservatives, artificial colorants, or stem dust."
      ],
      usage: "Blend 1 teaspoon into morning smoothies, warm lemon water, dal bowls, or rotis for an instant green boost.",
      origin: "Sealed in Pahad Roots moisture-barrier kraft packaging sourced from Himalayan foothill orchards."
    }
  },
  {
    id: "lavender-oil",
    name: "Pure Himalayan Lavender Oil",
    category: "oils",
    region: "Kashmir",
    altitude: "1,950m",
    badge: "100% Pure",
    travelReady: true,
    inStock: true,
    bestsellerRank: 3,
    rating: 4.8,
    reviewsCount: 73,
    image: "assets/prod-lavender.jpg",
    alt: "Pahad Roots labeled amber dropper bottle of Pure Himalayan Lavender Oil with fresh purple lavender sprigs",
    short: "Steam-distilled Kashmiri high-altitude lavender essential oil for calming sleep, scalp care, and travel aromatherapy.",
    variants: [
      { label: "10ml Dropper", price: 349, mrp: 449 },
      { label: "30ml Bottle", price: 679, mrp: 899 }
    ],
    details: {
      benefits: [
        "First-distillation Lavandula angustifolia oil distilled in copper stills using pure alpine spring water.",
        "Free from synthetic fragrance, paraffin, or carrier oil dilution.",
        "Compact amber UV-protective bottle ideal for cabin bags and hotel pillow misting."
      ],
      usage: "Dilute 2–3 drops in coconut/almond oil for scalp massage, add to a diffuser, or dab 1 drop on travel pillows.",
      origin: "Wrapped in our Pahad Roots botanical paper label with batch ID and amber glass pipette protection."
    }
  },
  {
    id: "seabuckthorn-pulp",
    name: "Ladakh Seabuckthorn Berry Pulp",
    category: "seabuckthorn",
    region: "Ladakh",
    altitude: "3,450m",
    badge: "Best Seller",
    travelReady: false,
    inStock: true,
    bestsellerRank: 1,
    rating: 5.0,
    reviewsCount: 118,
    image: "assets/prod-seabuckthorn.jpg",
    alt: "Pahad Roots labeled amber apothecary bottle of Ladakh Seabuckthorn Pulp beside orange berries and juice glass",
    short: "Cold-pressed wild Leh berry concentrate rich in rare Omega-7 fatty acids, Vitamin C, and high-altitude antioxidants.",
    variants: [
      { label: "300ml Glass", price: 699, mrp: 899 },
      { label: "600ml Duo", price: 1299, mrp: 1699 }
    ],
    details: {
      benefits: [
        "Foraged sustainably along cold river valleys of Ladakh above 3,400m elevation.",
        "Naturally abundant in Vitamin C, carotenoids, and Omega 3-6-7-9 essential lipids.",
        "Zero added sugar, water, or artificial acidity regulators."
      ],
      usage: "Dilute 20ml pulp in 150ml cool water each morning; sweeten naturally with a spoon of Pahad Roots forest honey.",
      origin: "Bottled in dark UV-safe amber glass under the Pahad Roots Ladakh reserve label."
    }
  },
  {
    id: "travel-harvest-pack",
    name: "Himalayan Trail & Travel Harvest Pack",
    category: "travel",
    region: "Uttarakhand",
    altitude: "2,150m",
    badge: "Travel Pack",
    isTravel: true,
    travelReady: true,
    inStock: true,
    bestsellerRank: 2,
    rating: 4.9,
    reviewsCount: 54,
    image: "assets/prod-travel-pack.jpg",
    alt: "Pahad Roots branded sage flask and kraft trail brew sachets with roasted walnuts and puffed millet bites",
    short: "Flight & trek farm kit: roasted walnuts, Bhangjeera seeds, puffed Ramdana-Mandua crunch, and pocket honey & Buransh sachets.",
    variants: [
      { label: "200g Solo", price: 399, mrp: 499 },
      { label: "400g Twin", price: 749, mrp: 949 }
    ],
    details: {
      benefits: [
        "Designed specifically for travelers, trekkers, and daily commuters wanting clean mountain farm food on the move.",
        "Combines Uttarakhand walnuts, roasted perilla seeds, puffed amaranth-mandua crunch, and 4 single-serve honey/tea sachets.",
        "Zero refined sugar or ultra-processed preservatives."
      ],
      usage: "Pack inside cabin luggage or daypacks; steep a pocket Buransh brew sachet in flask water and stir in raw honey.",
      origin: "Assembled by Uttarakhand women's self-help collectives with individual Pahad Roots sealed sachets."
    }
  },
  {
    id: "raw-forest-honey",
    name: "Raw Himalayan Forest Honey",
    category: "wellness",
    region: "Himachal Pradesh",
    altitude: "2,100m",
    badge: "Unheated",
    travelReady: true,
    inStock: true,
    bestsellerRank: 4,
    rating: 4.9,
    reviewsCount: 91,
    image: "assets/prod-honey.jpg",
    alt: "Pahad Roots labeled glass jar of golden Raw Himalayan Forest Honey with wooden dipper",
    short: "Cold-extracted multiflora honey gathered by native Himalayan bees across wild meadow blooms.",
    variants: [
      { label: "250g Glass Jar", price: 399, mrp: 499 },
      { label: "500g Glass Jar", price: 699, mrp: 899 }
    ],
    details: {
      benefits: [
        "Never flash-heated or ultrafiltered—retains natural pollen, bee enzymes, and antibacterial properties.",
        "Collected ethically without sugar-syrup feeding from high-altitude forest flora.",
        "Subtle herbal finish that pairs naturally with teas, Seabuckthorn, and warm millet flatbreads."
      ],
      usage: "Stir into lukewarm water, Buransh tea, or Seabuckthorn tonic; avoid boiling liquid to preserve live enzymes.",
      origin: "Packed in recyclable glass jars carrying our Pahad Roots Chamoli & Himachal apiary label."
    }
  },
  {
    id: "buransh-tea",
    name: "Buransh (Rhododendron) Herbal Tea",
    category: "wellness",
    region: "Uttarakhand",
    altitude: "2,200m",
    badge: "Spring Bloom",
    travelReady: true,
    inStock: true,
    bestsellerRank: 5,
    rating: 4.8,
    reviewsCount: 47,
    image: "assets/prod-buransh.jpg",
    alt: "Pahad Roots labeled glass apothecary jar of Buransh Herbal Tea petals beside ruby tea cup",
    short: "Shade-dried crimson Rhododendron arboreum petals & mountain lemongrass for a crisp antioxidant-rich infusion.",
    variants: [
      { label: "50g Apothecary", price: 299, mrp: 379 },
      { label: "100g Refill", price: 549, mrp: 699 }
    ],
    details: {
      benefits: [
        "Plucked exclusively during March–April from safe edible Rhododendron arboreum forest blooms.",
        "Naturally caffeine-free and rich in heart-supportive flavonoids and natural polyphenols.",
        "Balanced with whole mountain lemongrass for a bright floral-citrus finish."
      ],
      usage: "Steep 1 teaspoon in 200ml hot water for 4 minutes; drink warm or chill over ice with a squeeze of lemon.",
      origin: "Sun-cured by Garhwal forest collectives and sealed under the Pahad Roots apothecary label."
    }
  },
  {
    id: "mandua-atta",
    name: "Stone-Ground Mandua Atta",
    category: "pantry",
    region: "Uttarakhand",
    altitude: "1,800m",
    badge: "GI Heritage",
    travelReady: false,
    inStock: true,
    bestsellerRank: 6,
    rating: 4.9,
    reviewsCount: 68,
    image: "assets/prod-mandua.jpg",
    alt: "Pahad Roots labeled kraft pouch of Stone-Ground Mandua Finger Millet Atta beside ceramic bowl",
    short: "GI-recognized Uttarakhand red finger millet stone-milled slowly for high calcium, iron, and gluten-free nutrition.",
    variants: [
      { label: "500g Pouch", price: 149, mrp: 199 },
      { label: "1kg Family", price: 279, mrp: 369 }
    ],
    details: {
      benefits: [
        "Cultivated on rain-fed Kumaon terraces without synthetic pesticides or chemical fertilizers.",
        "Exceptionally rich in bone-supporting calcium, dietary fiber, and low-glycemic complex carbohydrates.",
        "Freshly stone-milled in small weekly lots so natural nutty flavor stays intact."
      ],
      usage: "Knead with warm water for soft Mandua ki Roti topped with Pahadi ghee, or whisk into healthy breakfast cheelas.",
      origin: "Packed in stand-up unbleached kraft pouches stamped with the Pahad Roots Almora GI origin label."
    }
  },
  {
    id: "jakhya-spice",
    name: "Wild Jakhya Tempering Spice",
    category: "pantry",
    region: "Uttarakhand",
    altitude: "1,600m",
    badge: "Wild Harvest",
    travelReady: false,
    inStock: true,
    bestsellerRank: 7,
    rating: 4.9,
    reviewsCount: 52,
    image: "assets/prod-jakhya.jpg",
    alt: "Pahad Roots labeled glass spice jar of Wild Jakhya Tempering Spice beside river-stone mortar",
    short: "Crunchy, aromatic wild Cleome viscosa seeds gathered post-monsoon for authentic Garhwali & Kumaoni tadka.",
    variants: [
      { label: "100g Glass Jar", price: 199, mrp: 249 },
      { label: "200g Kitchen", price: 359, mrp: 459 }
    ],
    details: {
      benefits: [
        "Harvested from wild mountain slopes—prized for an unmistakable crisp crackle and nutty flavor.",
        "Double-sifted and hand-cleaned by village women's cooperatives for dust-free purity.",
        "Traditionally valued in Himalayan kitchens as a warming digestive spice."
      ],
      usage: "Drop 1/2 teaspoon into hot mustard oil or ghee until it crackles over Aloo ke Gutke, dals, or sautéed greens.",
      origin: "Sealed in reusable cork-top glass jars bearing the Pahad Roots Tehri origin label."
    }
  },
  {
    id: "munsyari-rajma",
    name: "Munsyari Heirloom Rajma",
    category: "pantry",
    region: "Uttarakhand",
    altitude: "2,300m",
    badge: "GI Heritage",
    travelReady: false,
    inStock: true,
    bestsellerRank: 8,
    rating: 4.9,
    reviewsCount: 79,
    image: "assets/prod-rajma.jpg",
    alt: "Pahad Roots stamped cotton drawstring pouch spilling speckled heirloom Munsyari Rajma beans",
    short: "Snowmelt-fed Johar Valley speckled kidney beans renowned for thin skins, fast cooking, and creamy gravy.",
    variants: [
      { label: "500g Cotton", price: 229, mrp: 289 },
      { label: "1kg Harvest", price: 429, mrp: 549 }
    ],
    details: {
      benefits: [
        "GI-tagged high-altitude pulse grown beneath Himalayan snowlines in Pithoragarh.",
        "Thin skins cook quickly without mushiness while producing a rich natural gravy.",
        "Zero polishing agents, stones, or synthetic storage fumigation."
      ],
      usage: "Soak 6 hours, pressure cook with ginger and garlic, and finish with a sizzling tadka of Pahad Roots Jakhya.",
      origin: "Packed in reusable organic cotton drawstring pouches ink-stamped with our Pahad Roots Munsyari seal."
    }
  }
];

const REGION_NOTES = {
  all: "Showing small-batch harvests across all four Himalayan regions.",
  Uttarakhand: "Garhwal & Kumaon (1,600m – 2,300m): Ashwagandha, Buransh, Mandua, Jakhya, Munsyari Rajma & Travel Packs.",
  Ladakh: "Leh High Plateau (3,450m): Wild cold-pressed Seabuckthorn berry concentrates & high-altitude harvests.",
  Kashmir: "Alpine Valleys (1,950m): Copper-distilled pure mountain Lavender essential oils.",
  "Himachal Pradesh": "Foothill Orchards & Apiaries (1,400m – 2,100m): Shade-dried Moringa leaf powder & unheated forest honey."
};

const ORIGIN_STORY_DATA = {
  uttarakhand: {
    title: "Garhwal & Kumaon · 1,600m – 2,300m",
    body: "Home to GI-tagged Mandua finger millet, snowmelt-nourished Munsyari Rajma, wild Jakhya seeds, Ashwagandha roots, and spring Buransh blooms harvested by women-led SHGs.",
    meta: "Harvests: Ashwagandha, Buransh, Mandua, Jakhya, Rajma & Travel Pack"
  },
  ladakh: {
    title: "Leh & Nubra High Plateau · 3,450m",
    body: "Extreme winter freezes and intense Himalayan sunlight concentrate natural Omega-7 and Vitamin C inside wild Seabuckthorn berries foraged along glacial riverbeds.",
    meta: "Harvests: Cold-Pressed Seabuckthorn Berry Pulp"
  },
  kashmir: {
    title: "Alpine Karewa Valleys · 1,950m",
    body: "High-altitude summer blooms of Lavandula angustifolia are steam-distilled gently in small copper stills to preserve calming aromatic esters without solvents.",
    meta: "Harvests: 100% Pure Himalayan Lavender Oil"
  },
  himachal: {
    title: "Kangra & Spiti Foothills · 1,400m – 2,100m",
    body: "Nutrient-dense foothill moringa groves and migrating high-altitude apiaries yield bright green leaf powders and cold-extracted raw multiflora forest honey.",
    meta: "Harvests: Himalayan Moringa Leaf Powder & Raw Forest Honey"
  }
};

const DEFAULT_RESPONSES = [
  {
    id: "r1",
    name: "Anirudh Joshi",
    city: "Gurugram",
    type: "Verified Review",
    product: "Himalayan Ashwagandha Root Powder",
    rating: 5,
    comment: "Clean kraft pouch with clear Pahad Roots labeling and zero bitterness from stale filler. Dissolves smoothly in warm milk before bed.",
    date: "Dec 2026",
    helpful: 16
  },
  {
    id: "r2",
    name: "Meghna Kapur",
    city: "Mumbai",
    type: "Verified Review",
    product: "Ladakh Seabuckthorn Berry Pulp",
    rating: 5,
    comment: "Intense natural tang and vibrant color—clearly pure cold-pressed pulp, not watery syrup. Pairing 20ml with your raw forest honey has become my daily morning routine.",
    date: "Dec 2026",
    helpful: 13
  },
  {
    id: "r3",
    name: "Raghavendra Negi",
    city: "Bengaluru",
    type: "Travel Feedback",
    product: "Himalayan Trail & Travel Harvest Pack",
    rating: 5,
    comment: "Carried the 400g Twin Pack on flights and weekend treks. Loved the labeled single-serve Buransh & honey sachets—super clean packaging and sustained energy.",
    date: "Dec 2026",
    helpful: 11
  },
  {
    id: "r4",
    name: "Shruti Bhandari",
    city: "Dehradun",
    type: "Harvest Request",
    product: "Pure Himalayan Lavender Oil",
    rating: 5,
    comment: "Authentic floral lavender scent unlike synthetic oils. Would love to see Pahad Roots add Kashmiri Kahwa and Ladakhi Shilajit resin next!",
    date: "Nov 2026",
    helpful: 8
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage errors
  }
}

const state = {
  search: "",
  navCategory: "all",
  regionPill: "all",
  inStockOnly: true,
  travelOnly: false,
  maxPrice: 1000,
  checkedCategories: [],
  checkedRegions: [],
  sortBy: "featured",
  selectedVariant: Object.fromEntries(PRODUCTS.map((p) => [p.id, 0])),
  travelSpotlightIdx: 0,
  cart: loadJson(STORAGE.cart, []),
  responses: loadJson(STORAGE.responses, DEFAULT_RESPONSES),
  votedHelpful: loadJson(STORAGE.helpful, []),
  formRating: 5,
  modalProductId: null,
  modalVariantIdx: 0,
  modalQty: 1,
  modalTab: "benefits",
  lastOrderText: ""
};

let toastTimer;
function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2500);
}

function getDiscountPct(v) {
  return Math.round(((v.mrp - v.price) / v.mrp) * 100);
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const activeCats = state.checkedCategories.length
    ? state.checkedCategories
    : state.navCategory !== "all"
      ? [state.navCategory]
      : [];

  const activeRegs = state.checkedRegions.length
    ? state.checkedRegions
    : state.regionPill !== "all"
      ? [state.regionPill]
      : [];

  const filtered = PRODUCTS.filter((p) => {
    if (state.inStockOnly && !p.inStock) return false;
    if (state.travelOnly && !p.travelReady) return false;
    if (activeCats.length && !activeCats.includes(p.category)) return false;
    if (activeRegs.length && !activeRegs.includes(p.region)) return false;

    const varIdx = state.selectedVariant[p.id] || 0;
    const activePrice = (p.variants[varIdx] || p.variants[0]).price;
    if (activePrice > state.maxPrice && p.variants[0].price > state.maxPrice) return false;

    if (q) {
      const hay = `${p.name} ${p.region} ${p.category} ${p.short} ${p.badge}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sortBy === "bestselling") {
    filtered.sort((a, b) => a.bestsellerRank - b.bestsellerRank);
  } else if (state.sortBy === "price-asc") {
    filtered.sort((a, b) => a.variants[0].price - b.variants[0].price);
  } else if (state.sortBy === "price-desc") {
    filtered.sort((a, b) => b.variants[0].price - a.variants[0].price);
  } else if (state.sortBy === "discount") {
    filtered.sort((a, b) => getDiscountPct(b.variants[0]) - getDiscountPct(a.variants[0]));
  } else if (state.sortBy === "alpha") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }
  return filtered;
}

function renderActiveChips() {
  const chipsEl = $("#activeChips");
  const chips = [];

  if (state.search.trim()) chips.push({ key: "search", label: `Search: "${state.search.trim()}"` });
  if (state.navCategory !== "all") chips.push({ key: "navCat", label: `Collection: ${state.navCategory}` });
  if (state.regionPill !== "all") chips.push({ key: "regPill", label: `Region: ${state.regionPill}` });
  if (state.travelOnly) chips.push({ key: "travel", label: "Travel-Ready Only" });
  if (state.maxPrice < 1000) chips.push({ key: "price", label: `Up to ₹${state.maxPrice}` });
  state.checkedCategories.forEach((c) => chips.push({ key: `cat:${c}`, label: `Category: ${c}` }));
  state.checkedRegions.forEach((r) => chips.push({ key: `reg:${r}`, label: `Region: ${r}` }));

  if (!chips.length) {
    chipsEl.hidden = true;
    chipsEl.innerHTML = "";
    return;
  }

  chipsEl.hidden = false;
  chipsEl.innerHTML = chips.map((ch) => `
    <button type="button" class="filter-chip" data-remove-chip="${escapeHtml(ch.key)}">
      <span>${escapeHtml(ch.label)}</span>
      <span aria-hidden="true">×</span>
    </button>
  `).join("");
}

function renderProducts() {
  const list = getFilteredProducts();
  const grid = $("#productGrid");
  const empty = $("#emptyState");

  $("#resultCount").textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
  renderActiveChips();

  if (!list.length) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = list.map((p) => {
    const varIdx = state.selectedVariant[p.id] || 0;
    const v = p.variants[varIdx] || p.variants[0];
    const savePct = getDiscountPct(v);
    return `
      <article class="product-card" data-id="${escapeHtml(p.id)}">
        <div class="card-media">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy">
          <span class="card-badge ${p.isTravel ? "badge-travel" : ""}">${p.isTravel ? "Travel Pack" : `Save ${savePct}%`}</span>
          <button type="button" class="card-quick-btn" data-quick-view="${escapeHtml(p.id)}">Quick View</button>
        </div>

        <div class="card-body">
          <div class="card-top-meta">
            <span>${escapeHtml(p.region)} · ${escapeHtml(p.altitude)}</span>
            <span class="card-rating"><span>★</span> ${p.rating.toFixed(1)} (${p.reviewsCount})</span>
          </div>

          <h3 class="card-title" data-quick-view="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          <div class="card-brand-line">Pahad Roots · ${escapeHtml(p.badge)}</div>

          <div class="card-variants" role="group" aria-label="Weight options for ${escapeHtml(p.name)}">
            ${p.variants.map((opt, idx) => `
              <button type="button" class="var-chip ${idx === varIdx ? "active" : ""}" data-card-var="${escapeHtml(p.id)}" data-var-idx="${idx}">
                ${escapeHtml(opt.label)}
              </button>
            `).join("")}
          </div>

          <div class="card-price-line">
            <strong>₹${v.price}</strong>
            <del>₹${v.mrp}</del>
            <span class="save-off">${savePct}% off</span>
          </div>

          <button type="button" class="card-add-btn" data-add-id="${escapeHtml(p.id)}">Add to Cart</button>
        </div>
      </article>
    `;
  }).join("");
}

function resetAllFilters() {
  state.search = "";
  state.navCategory = "all";
  state.regionPill = "all";
  state.inStockOnly = true;
  state.travelOnly = false;
  state.maxPrice = 1000;
  state.checkedCategories = [];
  state.checkedRegions = [];
  state.sortBy = "featured";

  $("#headerSearchInput").value = "";
  $("#filterInStock").checked = true;
  $("#filterTravelReady").checked = false;
  $("#priceSlider").value = "1000";
  $("#priceMaxDisplay").textContent = "Up to ₹1,000";
  $("#sortSelect").value = "featured";

  $$('input[name="catFilter"]').forEach((c) => { c.checked = false; });
  $$('input[name="regFilter"]').forEach((c) => { c.checked = false; });
  $$(".nav-cat[data-nav-cat]").forEach((b) => b.classList.toggle("active", b.dataset.navCat === "all"));
  $$(".region-pill").forEach((b) => b.classList.toggle("active", b.dataset.region === "all"));
  $$(".preset-chip").forEach((b) => b.classList.toggle("active", Number(b.dataset.maxPrice) === 1000));
  $("#regionNote").textContent = REGION_NOTES.all;
  renderProducts();
}

// Cart Management
function addToCart(productId, variantIdx, qty = 1) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const v = p.variants[variantIdx] || p.variants[0];
  const existing = state.cart.find((item) => item.id === productId && item.variantLabel === v.label);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: p.id,
      name: p.name,
      image: p.image,
      variantLabel: v.label,
      price: v.price,
      mrp: v.mrp,
      qty
    });
  }
  saveJson(STORAGE.cart, state.cart);
  renderCart();

  const badge = $("#cartCount");
  badge.classList.add("bump");
  setTimeout(() => badge.classList.remove("bump"), 220);
  showToast(`Added ${p.name} (${v.label}) to cart`);
}

function renderCart() {
  const count = state.cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = state.cart.reduce((s, i) => s + i.qty * i.price, 0);
  const mrpTotal = state.cart.reduce((s, i) => s + i.qty * (i.mrp || i.price), 0);
  const savings = Math.max(0, mrpTotal - subtotal);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const grandTotal = subtotal + shipping;

  $("#cartCount").textContent = String(count);
  $("#drawerCount").textContent = `(${count})`;
  $("#cartSavings").textContent = `₹${savings}`;
  $("#cartSubtotal").textContent = `₹${subtotal}`;
  $("#cartShipping").textContent = subtotal === 0 ? "₹0" : shipping === 0 ? "Free" : `₹${shipping}`;
  $("#cartTotal").textContent = `₹${grandTotal}`;

  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_MIN) * 100));
  $("#shippingFill").style.width = `${pct}%`;
  if (subtotal === 0) {
    $("#shippingText").textContent = `Add ₹${FREE_SHIPPING_MIN} for free eco-parcel shipping`;
  } else if (subtotal >= FREE_SHIPPING_MIN) {
    $("#shippingText").textContent = "Unlocked free Pahad Roots eco-parcel delivery.";
  } else {
    $("#shippingText").textContent = `Add ₹${FREE_SHIPPING_MIN - subtotal} more for free eco-parcel shipping`;
  }

  const wrap = $("#cartItems");
  if (!state.cart.length) {
    wrap.innerHTML = `<p class="cart-empty">Your cart is empty. Try our labeled Ashwagandha, Lavender Oil, Ladakh Seabuckthorn, or the Trail &amp; Travel Pack.</p>`;
    $("#openCheckoutBtn").disabled = true;
    $("#openCheckoutBtn").style.opacity = "0.55";
    if ($("#orderConfirmation").hidden) {
      $("#checkoutForm").hidden = true;
      $("#openCheckoutBtn").hidden = false;
    }
  } else {
    $("#openCheckoutBtn").disabled = false;
    $("#openCheckoutBtn").style.opacity = "1";
    wrap.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-row">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
        <div class="cart-row-info">
          <strong>${escapeHtml(item.name)}</strong>
          <small>${escapeHtml(item.variantLabel)} · ₹${item.price} each</small>
        </div>
        <div class="cart-row-controls">
          <button type="button" data-cart-act="minus" data-idx="${idx}" aria-label="Decrease ${escapeHtml(item.name)}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-act="plus" data-idx="${idx}" aria-label="Increase ${escapeHtml(item.name)}">+</button>
        </div>
      </div>
    `).join("");
  }
}

function openCart() {
  $("#checkoutForm").hidden = true;
  $("#orderConfirmation").hidden = true;
  $("#openCheckoutBtn").hidden = false;
  $("#cartPanel").classList.add("open");
  $("#cartPanel").setAttribute("aria-hidden", "false");
}

function closeCart() {
  $("#cartPanel").classList.remove("open");
  $("#cartPanel").setAttribute("aria-hidden", "true");
}

// Quick View Modal
function renderModalTab() {
  const p = PRODUCTS.find((x) => x.id === state.modalProductId);
  if (!p) return;
  const panel = $("#modalInfoPanel");
  if (state.modalTab === "benefits") {
    panel.innerHTML = `<ul>${p.details.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`;
  } else if (state.modalTab === "usage") {
    panel.innerHTML = `<p>${escapeHtml(p.details.usage)}</p>`;
  } else {
    panel.innerHTML = `<p>${escapeHtml(p.details.origin)}</p>`;
  }
  $$(".info-tab").forEach((t) => {
    const active = t.dataset.infoTab === state.modalTab;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });
}

function openModal(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  state.modalProductId = productId;
  state.modalVariantIdx = state.selectedVariant[productId] || 0;
  state.modalQty = 1;
  state.modalTab = "benefits";

  $("#modalImg").src = p.image;
  $("#modalImg").alt = p.alt;
  $("#modalTag").textContent = p.badge;
  $("#modalOrigin").textContent = `Pahad Roots · ${p.region} · ${p.altitude}`;
  $("#modalTitle").textContent = p.name;
  $("#modalRating").textContent = `★ ${p.rating.toFixed(1)} · ${p.reviewsCount} customer ratings`;
  $("#modalDesc").textContent = p.short;
  $("#modalQtyValue").textContent = "1";

  const syncModalPricing = () => {
    const v = p.variants[state.modalVariantIdx] || p.variants[0];
    const save = getDiscountPct(v);
    $("#modalSalePrice").textContent = `₹${v.price}`;
    $("#modalMrpPrice").textContent = `₹${v.mrp}`;
    $("#modalSaveBadge").textContent = `Save ${save}%`;
    $("#modalBtnTotal").textContent = `₹${v.price * state.modalQty}`;
    $("#modalVariants").innerHTML = p.variants.map((opt, idx) => `
      <button type="button" class="modal-var-btn ${idx === state.modalVariantIdx ? "active" : ""}" data-modal-var="${idx}">
        ${escapeHtml(opt.label)} · ₹${opt.price}
      </button>
    `).join("");
  };

  syncModalPricing();
  renderModalTab();

  $("#modalVariants").onclick = (e) => {
    const btn = e.target.closest("[data-modal-var]");
    if (!btn) return;
    state.modalVariantIdx = Number(btn.dataset.modalVar);
    state.selectedVariant[productId] = state.modalVariantIdx;
    syncModalPricing();
    renderProducts();
  };

  $("#productModal").classList.add("open");
  $("#productModal").setAttribute("aria-hidden", "false");
}

function closeModal() {
  $("#productModal").classList.remove("open");
  $("#productModal").setAttribute("aria-hidden", "true");
}

// Origin Explorer
function renderOrigin(key) {
  const data = ORIGIN_STORY_DATA[key];
  if (!data) return;
  $("#originPanel").innerHTML = `
    <h4>${escapeHtml(data.title)}</h4>
    <p>${escapeHtml(data.body)}</p>
    <span>${escapeHtml(data.meta)}</span>
  `;
  $$(".origin-tab").forEach((t) => {
    const active = t.dataset.origin === key;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });
}

// Customer Responses
function renderResponses() {
  const total = state.responses.length;
  const avg = total
    ? (state.responses.reduce((s, r) => s + Number(r.rating || 5), 0) / total).toFixed(1)
    : "5.0";
  $("#avgRatingValue").textContent = avg;
  $("#responseCountLabel").textContent = `Based on ${total} customer response${total === 1 ? "" : "s"}`;

  $("#responseFeed").innerHTML = state.responses.map((r) => {
    const voted = state.votedHelpful.includes(r.id);
    const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    return `
      <article class="response-card">
        <div class="response-top">
          <div>
            <strong>${escapeHtml(r.name)}</strong>
            <span>${escapeHtml(r.city)} · ${escapeHtml(r.product)}</span>
          </div>
          <span class="resp-badge">${escapeHtml(r.type)}</span>
        </div>
        <div class="resp-stars" aria-label="${r.rating} out of 5 stars">${stars}</div>
        <p>${escapeHtml(r.comment)}</p>
        <div class="response-foot">
          <span>${escapeHtml(r.date)}</span>
          <button type="button" class="helpful-btn ${voted ? "voted" : ""}" data-helpful-id="${escapeHtml(r.id)}">
            ${voted ? "Helpful ✓" : "Helpful"} (${r.helpful})
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function setStarRating(val) {
  state.formRating = val;
  $("#starHint").textContent = `${val} / 5`;
  $$("#starPicker .star-btn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.rating) <= val);
  });
}

function openMobileFilters() {
  $("#filterSidebar").classList.add("open");
  $("#filterBackdrop").hidden = false;
}

function closeMobileFilters() {
  $("#filterSidebar").classList.remove("open");
  $("#filterBackdrop").hidden = true;
}

function bindEvents() {
  // Mobile nav toggle
  $("#menuToggle").addEventListener("click", () => {
    const open = $("#subNav").classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(open));
  });

  // Header search
  $("#headerSearchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  // Sub-nav category selection
  $$(".nav-cat[data-nav-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.navCategory = btn.dataset.navCat;
      state.checkedCategories = [];
      $$('input[name="catFilter"]').forEach((c) => { c.checked = false; });
      $$(".nav-cat[data-nav-cat]").forEach((b) => b.classList.toggle("active", b === btn));
      $("#subNav").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
      renderProducts();
      $("#collection").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Shop by Region dropdown
  $("#regionDropdownBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const menu = $("#regionMenu");
    const open = menu.hidden;
    menu.hidden = !open;
    $("#regionDropdownBtn").setAttribute("aria-expanded", String(open));
  });

  $("#regionMenu").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-nav-region]");
    if (!btn) return;
    const reg = btn.dataset.navRegion;
    state.regionPill = reg;
    state.checkedRegions = [];
    $$('input[name="regFilter"]').forEach((c) => { c.checked = false; });
    $$(".region-pill").forEach((p) => p.classList.toggle("active", p.dataset.region === reg));
    $("#regionNote").textContent = REGION_NOTES[reg] || REGION_NOTES.all;
    $("#regionMenu").hidden = true;
    $("#regionDropdownBtn").setAttribute("aria-expanded", "false");
    renderProducts();
    $("#collection").scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".region-dropdown-wrap")) {
      $("#regionMenu").hidden = true;
      $("#regionDropdownBtn").setAttribute("aria-expanded", "false");
    }
  });

  // Region Pills Bar
  $("#regionPills").addEventListener("click", (e) => {
    const btn = e.target.closest(".region-pill");
    if (!btn) return;
    const reg = btn.dataset.region;
    state.regionPill = reg;
    state.checkedRegions = [];
    $$('input[name="regFilter"]').forEach((c) => { c.checked = false; });
    $$(".region-pill").forEach((p) => p.classList.toggle("active", p === btn));
    $("#regionNote").textContent = REGION_NOTES[reg] || REGION_NOTES.all;
    renderProducts();
  });

  // Sidebar Filters
  $("#filterInStock").addEventListener("change", (e) => {
    state.inStockOnly = e.target.checked;
    renderProducts();
  });

  $("#filterTravelReady").addEventListener("change", (e) => {
    state.travelOnly = e.target.checked;
    renderProducts();
  });

  $("#priceSlider").addEventListener("input", (e) => {
    state.maxPrice = Number(e.target.value);
    $("#priceMaxDisplay").textContent = `Up to ₹${state.maxPrice}`;
    $$(".preset-chip").forEach((b) => b.classList.toggle("active", Number(b.dataset.maxPrice) === state.maxPrice));
    renderProducts();
  });

  $$(".preset-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.maxPrice = Number(btn.dataset.maxPrice);
      $("#priceSlider").value = String(state.maxPrice);
      $("#priceMaxDisplay").textContent = `Up to ₹${state.maxPrice}`;
      $$(".preset-chip").forEach((b) => b.classList.toggle("active", b === btn));
      renderProducts();
    });
  });

  $("#sidebarCategoryList").addEventListener("change", () => {
    state.checkedCategories = $$('input[name="catFilter"]:checked').map((c) => c.value);
    if (state.checkedCategories.length) {
      state.navCategory = "all";
      $$(".nav-cat[data-nav-cat]").forEach((b) => b.classList.remove("active"));
    }
    renderProducts();
  });

  $("#sidebarRegionList").addEventListener("change", () => {
    state.checkedRegions = $$('input[name="regFilter"]:checked').map((c) => c.value);
    if (state.checkedRegions.length) {
      state.regionPill = "all";
      $$(".region-pill").forEach((b) => b.classList.remove("active"));
    }
    renderProducts();
  });

  $("#clearAllFilters").addEventListener("click", resetAllFilters);
  $("#emptyResetBtn").addEventListener("click", resetAllFilters);

  $("#openFilterBtn").addEventListener("click", openMobileFilters);
  $("#closeFilterBtn").addEventListener("click", closeMobileFilters);
  $("#filterBackdrop").addEventListener("click", closeMobileFilters);

  // Active chips removal
  $("#activeChips").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-remove-chip]");
    if (!chip) return;
    const key = chip.dataset.removeChip;
    if (key === "search") {
      state.search = "";
      $("#headerSearchInput").value = "";
    } else if (key === "navCat") {
      state.navCategory = "all";
      $$(".nav-cat[data-nav-cat]").forEach((b) => b.classList.toggle("active", b.dataset.navCat === "all"));
    } else if (key === "regPill") {
      state.regionPill = "all";
      $$(".region-pill").forEach((b) => b.classList.toggle("active", b.dataset.region === "all"));
      $("#regionNote").textContent = REGION_NOTES.all;
    } else if (key === "travel") {
      state.travelOnly = false;
      $("#filterTravelReady").checked = false;
    } else if (key === "price") {
      state.maxPrice = 1000;
      $("#priceSlider").value = "1000";
      $("#priceMaxDisplay").textContent = "Up to ₹1,000";
      $$(".preset-chip").forEach((b) => b.classList.toggle("active", Number(b.dataset.maxPrice) === 1000));
    } else if (key.startsWith("cat:")) {
      const cat = key.slice(4);
      state.checkedCategories = state.checkedCategories.filter((x) => x !== cat);
      const box = $(`input[name="catFilter"][value="${cat}"]`);
      if (box) box.checked = false;
    } else if (key.startsWith("reg:")) {
      const reg = key.slice(4);
      state.checkedRegions = state.checkedRegions.filter((x) => x !== reg);
      const box = $(`input[name="regFilter"][value="${reg}"]`);
      if (box) box.checked = false;
    }
    renderProducts();
  });

  // Sort
  $("#sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Product Grid Actions
  $("#productGrid").addEventListener("click", (e) => {
    const varBtn = e.target.closest("[data-card-var]");
    if (varBtn) {
      state.selectedVariant[varBtn.dataset.cardVar] = Number(varBtn.dataset.varIdx);
      renderProducts();
      return;
    }
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      const id = addBtn.dataset.addId;
      addToCart(id, state.selectedVariant[id] || 0, 1);
      return;
    }
    const qvBtn = e.target.closest("[data-quick-view]");
    if (qvBtn) {
      openModal(qvBtn.dataset.quickView);
    }
  });

  // Travel Spotlight
  $$("[data-travel-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.travelIdx);
      state.travelSpotlightIdx = idx;
      $$("[data-travel-idx]").forEach((b) => b.classList.toggle("active", b === btn));
      const tp = PRODUCTS.find((x) => x.id === "travel-harvest-pack");
      if (tp) $("#travelPriceLabel").textContent = `₹${tp.variants[idx].price}`;
    });
  });

  $("#addTravelBtn").addEventListener("click", () => {
    addToCart("travel-harvest-pack", state.travelSpotlightIdx, 1);
  });

  $("#inspectTravelBtn").addEventListener("click", () => {
    openModal("travel-harvest-pack");
  });

  // Modal Controls
  $("#closeModal").addEventListener("click", closeModal);
  $("[data-close-modal]").addEventListener("click", closeModal);
  $$(".info-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modalTab = btn.dataset.infoTab;
      renderModalTab();
    });
  });
  $("#modalQtyMinus").addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty--;
      $("#modalQtyValue").textContent = String(state.modalQty);
      const p = PRODUCTS.find((x) => x.id === state.modalProductId);
      if (p) $("#modalBtnTotal").textContent = `₹${p.variants[state.modalVariantIdx].price * state.modalQty}`;
    }
  });
  $("#modalQtyPlus").addEventListener("click", () => {
    if (state.modalQty < 15) {
      state.modalQty++;
      $("#modalQtyValue").textContent = String(state.modalQty);
      const p = PRODUCTS.find((x) => x.id === state.modalProductId);
      if (p) $("#modalBtnTotal").textContent = `₹${p.variants[state.modalVariantIdx].price * state.modalQty}`;
    }
  });
  $("#modalAddBtn").addEventListener("click", () => {
    if (!state.modalProductId) return;
    addToCart(state.modalProductId, state.modalVariantIdx, state.modalQty);
    closeModal();
  });

  // Origin Explorer
  $$(".origin-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderOrigin(btn.dataset.origin));
  });

  // Cart Drawer & Checkout
  $("#cartButton").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#cartBackdrop").addEventListener("click", closeCart);

  $("#cartItems").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-act]");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const item = state.cart[idx];
    if (!item) return;
    if (btn.dataset.cartAct === "plus") item.qty++;
    else item.qty--;
    if (item.qty <= 0) state.cart.splice(idx, 1);
    saveJson(STORAGE.cart, state.cart);
    renderCart();
  });

  $("#openCheckoutBtn").addEventListener("click", () => {
    if (!state.cart.length) return;
    $("#openCheckoutBtn").hidden = true;
    $("#checkoutForm").hidden = false;
  });

  $("#backToBagBtn").addEventListener("click", () => {
    $("#checkoutForm").hidden = true;
    $("#openCheckoutBtn").hidden = false;
  });

  $("#checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#chkName").value.trim();
    const phone = $("#chkPhone").value.trim();
    const pin = $("#chkPin").value.trim();
    const addr = $("#chkAddress").value.trim();
    if (!name || !phone || !pin || !addr) return;

    const subtotal = state.cart.reduce((s, i) => s + i.qty * i.price, 0);
    const shipping = subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;
    const ref = `PR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const lines = state.cart.map((i) => `• ${i.qty}× ${i.name} (${i.variantLabel}) — ₹${i.qty * i.price}`).join("\n");
    state.lastOrderText = `Pahad Roots Order Request (${ref})\nName: ${name} (${phone})\nAddress: ${addr}, PIN ${pin}\n${lines}\nTotal: ₹${total}`;

    $("#confirmRef").textContent = `Ref #${ref}`;
    $("#confirmSummary").textContent = `Thank you, ${name}. Your Pahad Roots request (${state.cart.reduce((n, i) => n + i.qty, 0)} item(s), ₹${total}) to PIN ${pin} is ready.`;

    state.cart = [];
    saveJson(STORAGE.cart, state.cart);
    renderCart();
    $("#checkoutForm").hidden = true;
    $("#checkoutForm").reset();
    $("#openCheckoutBtn").hidden = true;
    $("#orderConfirmation").hidden = false;
    showToast(`Order request ${ref} logged`);
  });

  $("#copyOrderBtn").addEventListener("click", async () => {
    if (!state.lastOrderText) return;
    try {
      await navigator.clipboard.writeText(state.lastOrderText);
      showToast("Order summary copied");
    } catch {
      showToast("Could not copy automatically");
    }
  });

  $("#continueShoppingBtn").addEventListener("click", closeCart);

  // Customer Responses
  $("#responseFeed").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-helpful-id]");
    if (!btn) return;
    const id = btn.dataset.helpfulId;
    const entry = state.responses.find((r) => r.id === id);
    if (!entry) return;
    if (state.votedHelpful.includes(id)) {
      state.votedHelpful = state.votedHelpful.filter((x) => x !== id);
      entry.helpful = Math.max(0, entry.helpful - 1);
    } else {
      state.votedHelpful.push(id);
      entry.helpful += 1;
    }
    saveJson(STORAGE.helpful, state.votedHelpful);
    saveJson(STORAGE.responses, state.responses);
    renderResponses();
  });

  $$("#starPicker .star-btn").forEach((b) => {
    b.addEventListener("click", () => setStarRating(Number(b.dataset.rating)));
  });

  $("#responseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#respName").value.trim();
    const city = $("#respCity").value.trim();
    const type = $("#respType").value;
    const product = $("#respProduct").value;
    const comment = $("#respComment").value.trim();
    if (!name || !city || !comment) {
      $("#responseFormStatus").textContent = "Please fill in your name, city, and message.";
      return;
    }
    state.responses.unshift({
      id: `r-${Date.now()}`,
      name,
      city,
      type,
      product,
      rating: state.formRating,
      comment,
      date: "Just now",
      helpful: 0
    });
    saveJson(STORAGE.responses, state.responses);
    renderResponses();
    e.target.reset();
    setStarRating(5);
    $("#responseFormStatus").textContent = "Thank you — your response is now live above.";
    showToast("Response published");
  });

  // Footer filter links
  $$("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      state.navCategory = link.dataset.footerCat;
      state.checkedCategories = [];
      $$('input[name="catFilter"]').forEach((c) => { c.checked = false; });
      $$(".nav-cat[data-nav-cat]").forEach((b) => b.classList.toggle("active", b.dataset.navCat === state.navCategory));
      renderProducts();
    });
  });

  $$("[data-footer-reg]").forEach((link) => {
    link.addEventListener("click", () => {
      const reg = link.dataset.footerReg;
      state.regionPill = reg;
      state.checkedRegions = [];
      $$('input[name="regFilter"]').forEach((c) => { c.checked = false; });
      $$(".region-pill").forEach((b) => b.classList.toggle("active", b.dataset.region === reg));
      $("#regionNote").textContent = REGION_NOTES[reg] || REGION_NOTES.all;
      renderProducts();
    });
  });

  // Newsletter
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#newsletterEmail").value.trim();
    if (!email) return;
    $("#newsletterStatus").textContent = `Thanks — ${email} has been added to seasonal dispatch updates.`;
    e.target.reset();
    showToast("Subscribed to seasonal updates");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeCart();
      closeMobileFilters();
    }
  });
}

$("#year").textContent = String(new Date().getFullYear());
renderProducts();
renderCart();
renderResponses();
bindEvents();
