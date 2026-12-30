const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const STORAGE_KEYS = {
  cart: "pahadRootsBag_v1",
  responses: "pahadRootsResponses_v1",
  helpful: "pahadRootsHelpful_v1"
};

const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 79;

const PRODUCTS = [
  {
    id: "mandua-atta",
    name: "Mandua (Finger Millet) Atta",
    category: "pantry",
    intent: ["kitchen", "wellness"],
    tag: "GI Heritage",
    origin: "Almora Terraces · 1,800m",
    altitude: 1800,
    short: "Stone-ground indigenous red finger millet rich in natural calcium, iron, and slow-release dietary fiber.",
    image: "assets/prod-mandua.jpg",
    alt: "Unbranded kraft pouch of stone-ground Mandua flour beside a terracotta bowl and millet stalks",
    variants: [
      { label: "500g Pouch", price: 149 },
      { label: "1kg Family Pack", price: 279 }
    ],
    details: {
      nutrition: [
        "GI-recognized Uttarakhand indigenous Kharif millet grown on rain-fed mountain slopes.",
        "Naturally gluten-free with a low glycemic index and roughly 3x the calcium density of refined wheat.",
        "Stone-milled slowly in village chakkis to preserve bran fiber and iron."
      ],
      usage: "Knead with warm water for soft Mandua ki Roti with ghee, blend 1:2 into daily wheat dough, or simmer into warm Pahadi porridge (Baadi).",
      storage: "Harvested Sep – Oct. Store in an airtight glass or steel tin away from moisture; best used within 4 months of milling."
    }
  },
  {
    id: "travel-harvest-pack",
    name: "Himalayan Trail & Travel Harvest Pack",
    category: "travel",
    intent: ["travel", "wellness"],
    tag: "Travel-Ready",
    isTravel: true,
    origin: "Mixed Uttarakhand SHGs · 2,150m",
    altitude: 2150,
    short: "Compact trek & flight pouch with roasted walnuts, puffed Ramdana-Mandua bites, and pocket honey & Buransh brew sachets.",
    image: "assets/prod-travel-pack.jpg",
    alt: "Minimalist sage canvas trail pouch with roasted walnuts, puffed amaranth bites, pocket honey sachets and travel flask on alpine rock",
    variants: [
      { label: "200g Solo Pouch", price: 399 },
      { label: "400g Twin Pack", price: 749 }
    ],
    details: {
      nutrition: [
        "Combines Uttarakhand walnuts, roasted Bhangjeera (perilla) seeds, and puffed Ramdana (Amaranth) + Mandua millet crunch.",
        "Includes 4 single-serve pocket sachets of raw wildflower honey and sun-dried Buransh petal tea.",
        "Zero refined sugar or synthetic energy fillers—steady omega-3 fats and complex mountain carbs."
      ],
      usage: "Toss into your cabin carry-on, road-trip dash, or trek daypack. Steep the Buransh sachet in hot or cold flask water and stir in raw mountain honey.",
      storage: "Resealable moisture-barrier pouch built for altitude and climate shifts. Stays crisp for 5 months sealed."
    }
  },
  {
    id: "wildflower-honey",
    name: "Wild Forest Multiflora Honey",
    category: "honey",
    intent: ["wellness", "travel", "kitchen"],
    tag: "Raw & Unheated",
    origin: "Chamoli High Valleys · 2,100m",
    altitude: 2100,
    short: "Cold-extracted, unpasteurized honey gathered by native Pahadi bees foraging across high-altitude wildflowers.",
    image: "assets/prod-honey.jpg",
    alt: "Crystal-clear glass jar of amber raw Himalayan wildflower honey with wooden dipper on travertine stone",
    variants: [
      { label: "250g Glass Jar", price: 349 },
      { label: "500g Glass Jar", price: 649 }
    ],
    details: {
      nutrition: [
        "Harvested ethically from native Apis cerana indica colonies foraging across seasonal Himalayan meadows.",
        "Cold-filtered through fine muslin so live enzymes, natural pollen, and floral antioxidants remain intact.",
        "Single-region batches—color and floral notes deepen naturally across autumn and spring blooms."
      ],
      usage: "Drizzle over warm Mandua rotis, stir into lukewarm lemon water each morning, or pair with roasted nuts on the road.",
      storage: "Keep tightly capped at room temperature. Pure raw honey may naturally crystallize in winter—place jar gently in warm water to liquify."
    }
  },
  {
    id: "buransh-tea",
    name: "Buransh (Rhododendron) Tea",
    category: "tea",
    intent: ["wellness", "travel"],
    tag: "Spring Bloom",
    origin: "Garhwal Oak Forests · 2,200m",
    altitude: 2200,
    short: "Shade-dried crimson Rhododendron arboreum petals blended with aromatic mountain lemongrass for a crisp ruby infusion.",
    image: "assets/prod-buransh.jpg",
    alt: "Stoneware bowl of dried crimson Buransh petals and lemongrass beside a clear glass teacup of ruby infusion",
    variants: [
      { label: "50g Apothecary Pack", price: 249 },
      { label: "100g Refill Pouch", price: 449 }
    ],
    details: {
      nutrition: [
        "Hand-plucked during Uttarakhand's brief March – April bloom from edible Rhododendron arboreum forest trees.",
        "Naturally caffeine-free and rich in heart-friendly flavonoids (quercetin & rutin) and anthocyanins.",
        "Sourced exclusively through trained local forest-user collectives for safe, verified botanical harvesting."
      ],
      usage: "Steep 1 teaspoon of dried petals in 200ml hot water for 4 minutes. Enjoy warm after hikes or chill over ice with a drop of wild honey.",
      storage: "Store in an opaque, dry tin out of direct sunlight to retain crimson pigment and bright floral aroma for up to 9 months."
    }
  },
  {
    id: "jakhya-spice",
    name: "Jakhya Tempering Spice",
    category: "spices",
    intent: ["kitchen"],
    tag: "Wild Harvest",
    origin: "Tehri Slopes · 1,600m",
    altitude: 1600,
    short: "Crunchy, nutty wild Cleome viscosa seeds—the signature aromatic tempering (tadka) of authentic Garhwali & Kumaoni cooking.",
    image: "assets/prod-jakhya.jpg",
    alt: "Stone mortar and pestle filled with tiny dark Jakhya seeds beside cork-stoppered spice jar and mountain herbs",
    variants: [
      { label: "100g Glass Jar", price: 199 },
      { label: "200g Kitchen Refill", price: 359 }
    ],
    details: {
      nutrition: [
        "Gathered from wild post-monsoon plants along terraced field edges without chemical fertilizers.",
        "Prized for its crisp crackle and earthy aroma—distinctly lighter and nuttier than standard black mustard.",
        "Traditionally valued in Pahadi households as a warm digestive tempering spice."
      ],
      usage: "Drop 1/2 teaspoon into hot mustard oil or A2 ghee until it pops—ideal for Pahadi Aloo ke Gutke, yellow lentils, and greens.",
      storage: "Sun-cleaned and double-sifted by village SHGs. Keep cork or lid sealed tight; aromatic oils stay potent for 12 months."
    }
  },
  {
    id: "munsyari-rajma",
    name: "Munsyari Heirloom Rajma",
    category: "pantry",
    intent: ["kitchen"],
    tag: "GI Heritage",
    origin: "Johar Valley, Munsyari · 2,300m",
    altitude: 2300,
    short: "Snowmelt-nourished speckled kidney beans famed for thin skins, fast simmering, and a naturally creamy gravy.",
    image: "assets/prod-rajma.jpg",
    alt: "Unbleached cotton drawstring pouch spilling speckled heirloom Munsyari Rajma beans beside an ivory ceramic bowl",
    variants: [
      { label: "500g Cotton Pouch", price: 229 },
      { label: "1kg Harvest Sack", price: 429 }
    ],
    details: {
      nutrition: [
        "GI-protected heirloom pulse cultivated beneath the snowlines of Johar Valley, Pithoragarh.",
        "Winter snow blankets fields until April, naturally enriching soil moisture and yielding high plant protein & folate.",
        "Thin outer skin means faster pressure cooking and less digestive heaviness than plain-grown beans."
      ],
      usage: "Soak 6 hours in room-temperature water, then slow-simmer with ginger, garlic, and a finishing crackle of Jakhya in ghee.",
      storage: "Harvested October. Store cool and dry in cotton or airtight jars; cooks quickest within 10 months of harvest."
    }
  }
];

const ORIGIN_INFO = {
  almora: {
    title: "Kumaon Rain-Fed Millets",
    body: "Traditional Kharif crops like GI-tagged Mandua (finger millet) grow in mineral-rich slate soils without synthetic inputs, yielding high calcium and iron per harvest.",
    meta: "Harvest window: September – October · Stone-milled locally"
  },
  munsyari: {
    title: "Johar Valley Glacial Pulses",
    body: "Resting at 2,300m under winter snow until April, Munsyari farms produce thin-skinned GI-tagged heirloom Rajma prized across North India for its creamy texture.",
    meta: "Harvest window: September – October · Snowmelt irrigated"
  },
  chamoli: {
    title: "High-Altitude Forests & Apiaries",
    body: "Village collectives forage spring Buransh blooms safely from oak-rhododendron groves and tend native Apis cerana beehives for raw, pollen-rich multiflora honey.",
    meta: "Harvest window: March – May & Autumn · Unheated small batches"
  }
};

const INTENT_NOTES = {
  all: "Showing our full seasonal Uttarakhand farm catalog.",
  kitchen: "Highlighted staples for everyday Pahadi meals: Mandua roti, Munsyari rajma, Jakhya tadka & raw honey.",
  travel: "Lightweight, resealable mountain nutrition built for hikes, road trips, and cabin baggage.",
  wellness: "Antioxidant-rich spring Buransh infusions, raw unheated honey, high-calcium millet & clean trail fuel."
};

const DEFAULT_RESPONSES = [
  {
    id: "resp-1",
    name: "Raghavendra Negi",
    city: "Bengaluru",
    type: "Travel Feedback",
    product: "Himalayan Trail & Travel Harvest Pack",
    rating: 5,
    comment: "Took the 400g Twin Pack on a 4-day drive across Coorg and early flights back. The puffed amaranth-mandua crunch kept me full without heavy sugar, and the pocket Buransh sachets turned plain hotel hot water into a real treat.",
    date: "Dec 2026",
    helpful: 14
  },
  {
    id: "resp-2",
    name: "Meera Pant",
    city: "New Delhi",
    type: "Review",
    product: "Munsyari Heirloom Rajma",
    rating: 5,
    comment: "Cooks noticeably softer than regular store rajma in half the whistles, and the gravy turns naturally velvety without needing cream. Packaging arrived plastic-free in stitched cotton.",
    date: "Dec 2026",
    helpful: 11
  },
  {
    id: "resp-3",
    name: "Siddharth Rawat",
    city: "Pune",
    type: "Review",
    product: "Jakhya Tempering Spice",
    rating: 5,
    comment: "Clean, dust-free seeds—finally authentic Jakhya outside Uttarakhand! Just half a teaspoon in mustard oil completely lifts simple jeera aloo.",
    date: "Nov 2026",
    helpful: 9
  },
  {
    id: "resp-4",
    name: "Kavita Bisht",
    city: "Dehradun",
    type: "Harvest Request",
    product: "Mandua (Finger Millet) Atta",
    rating: 4,
    comment: "Fresh stone-ground aroma right as you open the pouch. Would love to see Bhatt ki Dal and Bhangjeera chutney powder added in your next winter batch!",
    date: "Nov 2026",
    helpful: 7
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

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

// App State
const state = {
  category: "all",
  intent: "all",
  search: "",
  sort: "featured",
  selectedVariants: Object.fromEntries(PRODUCTS.map((p) => [p.id, 0])),
  travelSpotlightVariant: 0,
  cart: loadJson(STORAGE_KEYS.cart, []),
  responses: loadJson(STORAGE_KEYS.responses, DEFAULT_RESPONSES),
  votedHelpful: loadJson(STORAGE_KEYS.helpful, []),
  formRating: 5,
  modalProductId: null,
  modalVariantIdx: 0,
  modalQty: 1,
  modalTab: "nutrition",
  lastConfirmedSummary: ""
};

// Toast
let toastTimer;
function showToast(msg) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// Product Catalog Rendering & Filtering
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const matchCategory = state.category === "all" || p.category === state.category;
    const matchIntent = state.intent === "all" || p.intent.includes(state.intent);
    const haystack = `${p.name} ${p.origin} ${p.short} ${p.category} ${p.tag}`.toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchCategory && matchIntent && matchQuery;
  });

  if (state.sort === "price-asc") {
    list.sort((a, b) => a.variants[0].price - b.variants[0].price);
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => b.variants[0].price - a.variants[0].price);
  } else if (state.sort === "altitude-desc") {
    list.sort((a, b) => b.altitude - a.altitude);
  }
  return list;
}

function renderProducts() {
  const grid = $("#productGrid");
  const empty = $("#emptyState");
  const list = getFilteredProducts();

  if (!list.length) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = list.map((p) => {
    const activeIdx = state.selectedVariants[p.id] || 0;
    const variant = p.variants[activeIdx] || p.variants[0];
    return `
      <article class="product-card ${p.isTravel ? "is-travel-highlight" : ""}" data-product-id="${escapeHtml(p.id)}">
        <div class="product-thumb">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy">
          <span class="product-tag ${p.isTravel ? "travel-tag" : ""}">${escapeHtml(p.tag)}</span>
          <button type="button" class="quick-inspect-trigger" data-inspect="${escapeHtml(p.id)}" aria-label="Inspect ${escapeHtml(p.name)}">
            <span class="inspect-pill">Quick view</span>
          </button>
        </div>
        <div class="product-meta">${escapeHtml(p.origin)}</div>
        <div class="product-title-row">
          <h3>${escapeHtml(p.name)}</h3>
          <span class="product-price">₹${variant.price}</span>
        </div>
        <p class="product-short">${escapeHtml(p.short)}</p>
        <div class="card-variants" role="group" aria-label="Pack sizes for ${escapeHtml(p.name)}">
          ${p.variants.map((v, idx) => `
            <button
              type="button"
              class="mini-variant ${idx === activeIdx ? "active" : ""}"
              data-card-variant="${escapeHtml(p.id)}"
              data-variant-idx="${idx}"
            >${escapeHtml(v.label)}</button>
          `).join("")}
        </div>
        <div class="card-actions">
          <button type="button" class="add-bag-btn" data-add-id="${escapeHtml(p.id)}">
            <span>Add to bag</span>
            <span>+</span>
          </button>
          <button type="button" class="inspect-btn" data-inspect="${escapeHtml(p.id)}">Details</button>
        </div>
      </article>
    `;
  }).join("");
}

// Cart Management
function addToCart(productId, variantIdx, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const variant = product.variants[variantIdx] || product.variants[0];
  const existing = state.cart.find((item) => item.id === productId && item.variantLabel === variant.label);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      image: product.image,
      variantLabel: variant.label,
      price: variant.price,
      qty
    });
  }
  saveJson(STORAGE_KEYS.cart, state.cart);
  renderCart();
  const badge = $("#cartCount");
  badge.classList.add("bump");
  setTimeout(() => badge.classList.remove("bump"), 220);
  showToast(`Added ${product.name} (${variant.label}) to bag`);
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = subtotal + shipping;

  $("#cartCount").textContent = String(totalCount);
  $("#drawerCount").textContent = `(${totalCount})`;
  $("#cartSubtotal").textContent = `₹${subtotal}`;
  $("#cartShipping").textContent = subtotal === 0 ? "₹0" : shipping === 0 ? "Free" : `₹${shipping}`;
  $("#cartTotal").textContent = `₹${grandTotal}`;

  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  $("#shippingFill").style.width = `${pct}%`;
  if (subtotal === 0) {
    $("#shippingText").textContent = `Add ₹${FREE_SHIPPING_THRESHOLD} for free eco-parcel shipping`;
  } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    $("#shippingText").textContent = "Unlocked free plastic-minimal mountain parcel shipping.";
  } else {
    $("#shippingText").textContent = `Add ₹${FREE_SHIPPING_THRESHOLD - subtotal} more for free eco-parcel shipping`;
  }

  const itemsWrap = $("#cartItems");
  if (!state.cart.length) {
    itemsWrap.innerHTML = `<p class="cart-empty">Your bag is waiting for fresh Uttarakhand harvests. Try adding Mandua flour or the Himalayan Trail &amp; Travel Pack.</p>`;
    $("#openCheckoutBtn").disabled = true;
    $("#openCheckoutBtn").style.opacity = "0.55";
    if ($("#orderConfirmation").hidden) {
      $("#checkoutForm").hidden = true;
      $("#openCheckoutBtn").hidden = false;
    }
  } else {
    $("#openCheckoutBtn").disabled = false;
    $("#openCheckoutBtn").style.opacity = "1";
    itemsWrap.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-row">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
        <div class="cart-row-info">
          <strong>${escapeHtml(item.name)}</strong>
          <small>${escapeHtml(item.variantLabel)} · ₹${item.price}</small>
        </div>
        <div class="cart-row-controls">
          <button type="button" data-cart-action="minus" data-idx="${idx}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-action="plus" data-idx="${idx}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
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

// Product Quick-View Modal
function renderModalInfo() {
  const product = PRODUCTS.find((p) => p.id === state.modalProductId);
  if (!product) return;
  const panel = $("#modalInfoPanel");
  const tab = state.modalTab;

  if (tab === "nutrition") {
    panel.innerHTML = `<ul>${product.details.nutrition.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`;
  } else if (tab === "usage") {
    panel.innerHTML = `<p>${escapeHtml(product.details.usage)}</p>`;
  } else {
    panel.innerHTML = `<p>${escapeHtml(product.details.storage)}</p>`;
  }

  $$(".info-tab").forEach((btn) => {
    const active = btn.dataset.infoTab === tab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.modalProductId = productId;
  state.modalVariantIdx = state.selectedVariants[productId] || 0;
  state.modalQty = 1;
  state.modalTab = "nutrition";

  $("#modalImg").src = product.image;
  $("#modalImg").alt = product.alt;
  $("#modalBadge").textContent = product.tag;
  $("#modalOrigin").textContent = product.origin;
  $("#modalTitle").textContent = product.name;
  $("#modalDesc").textContent = product.short;
  $("#modalQtyValue").textContent = "1";

  const renderModalVariants = () => {
    const chosen = product.variants[state.modalVariantIdx] || product.variants[0];
    $("#modalPrice").textContent = `₹${chosen.price * state.modalQty}`;
    $("#modalVariants").innerHTML = product.variants.map((v, idx) => `
      <button type="button" class="modal-variant-btn ${idx === state.modalVariantIdx ? "active" : ""}" data-modal-var="${idx}">
        ${escapeHtml(v.label)} · ₹${v.price}
      </button>
    `).join("");
  };

  renderModalVariants();
  renderModalInfo();

  $("#modalVariants").onclick = (e) => {
    const btn = e.target.closest("[data-modal-var]");
    if (!btn) return;
    state.modalVariantIdx = Number(btn.dataset.modalVar);
    state.selectedVariants[productId] = state.modalVariantIdx;
    renderModalVariants();
    renderProducts();
  };

  $("#productModal").classList.add("open");
  $("#productModal").setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  $("#productModal").classList.remove("open");
  $("#productModal").setAttribute("aria-hidden", "true");
}

// Origin Explorer
function renderOrigin(key) {
  const info = ORIGIN_INFO[key];
  if (!info) return;
  $("#originPanel").innerHTML = `
    <h4>${escapeHtml(info.title)}</h4>
    <p>${escapeHtml(info.body)}</p>
    <span class="origin-meta">${escapeHtml(info.meta)}</span>
  `;
  $$(".origin-tab").forEach((btn) => {
    const active = btn.dataset.origin === key;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

// Customer Responses
function renderResponses() {
  const feed = $("#responseFeed");
  const total = state.responses.length;
  const avg = total
    ? (state.responses.reduce((s, r) => s + Number(r.rating || 5), 0) / total).toFixed(1)
    : "5.0";

  $("#avgRatingValue").textContent = avg;
  $("#responseCountLabel").textContent = `Based on ${total} customer response${total === 1 ? "" : "s"}`;

  feed.innerHTML = state.responses.map((item) => {
    const voted = state.votedHelpful.includes(item.id);
    const stars = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);
    return `
      <article class="response-card">
        <div class="response-card-top">
          <div class="response-author">
            <strong>${escapeHtml(item.name)}</strong>
            <span>${escapeHtml(item.city)} · ${escapeHtml(item.product)}</span>
          </div>
          <span class="response-tag">${escapeHtml(item.type)}</span>
        </div>
        <div class="response-stars" aria-label="${item.rating} out of 5 stars">${stars}</div>
        <p>${escapeHtml(item.comment)}</p>
        <div class="response-card-foot">
          <span>${escapeHtml(item.date)}</span>
          <button type="button" class="helpful-btn ${voted ? "voted" : ""}" data-helpful-id="${escapeHtml(item.id)}">
            ${voted ? "Helpful ✓" : "Helpful"} (${item.helpful})
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function updateStarPicker(rating) {
  state.formRating = rating;
  $("#starHint").textContent = `${rating} / 5`;
  $$(".star-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.rating) <= rating);
  });
}

// Event Listeners
function bindEvents() {
  // Mobile nav
  $("#menuToggle").addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach((link) => {
    link.addEventListener("click", () => {
      $("#nav").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    });
  });

  // Search shortcut
  $("#searchShortcut").addEventListener("click", () => {
    $("#shop").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#productSearch").focus(), 250);
  });

  // Intent pills
  $("#intentPills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-intent]");
    if (!btn) return;
    state.intent = btn.dataset.intent;
    $$("#intentPills .intent-pill").forEach((p) => p.classList.toggle("active", p === btn));
    $("#intentNote").textContent = INTENT_NOTES[state.intent] || INTENT_NOTES.all;
    renderProducts();
  });

  // Category tabs
  $("#categoryTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    $$("#categoryTabs .cat-tab").forEach((t) => {
      const active = t === btn;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderProducts();
  });

  // Search & Sort
  $("#productSearch").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });
  $("#productSort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });
  $("#resetFiltersBtn").addEventListener("click", () => {
    state.category = "all";
    state.intent = "all";
    state.search = "";
    state.sort = "featured";
    $("#productSearch").value = "";
    $("#productSort").value = "featured";
    $$("#categoryTabs .cat-tab").forEach((t) => {
      const isAll = t.dataset.category === "all";
      t.classList.toggle("active", isAll);
      t.setAttribute("aria-selected", String(isAll));
    });
    $$("#intentPills .intent-pill").forEach((p) => p.classList.toggle("active", p.dataset.intent === "all"));
    $("#intentNote").textContent = INTENT_NOTES.all;
    renderProducts();
  });

  // Product Grid delegation
  $("#productGrid").addEventListener("click", (e) => {
    const varBtn = e.target.closest("[data-card-variant]");
    if (varBtn) {
      const id = varBtn.dataset.cardVariant;
      state.selectedVariants[id] = Number(varBtn.dataset.variantIdx);
      renderProducts();
      return;
    }
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      const id = addBtn.dataset.addId;
      addToCart(id, state.selectedVariants[id] || 0, 1);
      return;
    }
    const inspectBtn = e.target.closest("[data-inspect]");
    if (inspectBtn) {
      openProductModal(inspectBtn.dataset.inspect);
    }
  });

  // Travel Spotlight interactions
  $$("[data-travel-variant]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.travelVariant);
      state.travelSpotlightVariant = idx;
      $$("[data-travel-variant]").forEach((b) => b.classList.toggle("active", b === btn));
      const travelProd = PRODUCTS.find((p) => p.id === "travel-harvest-pack");
      if (travelProd) {
        $("#travelSelectedPrice").textContent = `₹${travelProd.variants[idx].price}`;
      }
    });
  });

  $("#addTravelPackBtn").addEventListener("click", () => {
    addToCart("travel-harvest-pack", state.travelSpotlightVariant, 1);
  });

  $("#inspectTravelPackBtn").addEventListener("click", () => {
    openProductModal("travel-harvest-pack");
  });

  // Modal interactions
  $("#closeModal").addEventListener("click", closeProductModal);
  $("[data-close-modal]").addEventListener("click", closeProductModal);
  $$(".info-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modalTab = btn.dataset.infoTab;
      renderModalInfo();
    });
  });
  $("#modalQtyMinus").addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty--;
      $("#modalQtyValue").textContent = String(state.modalQty);
      const product = PRODUCTS.find((p) => p.id === state.modalProductId);
      if (product) $("#modalPrice").textContent = `₹${product.variants[state.modalVariantIdx].price * state.modalQty}`;
    }
  });
  $("#modalQtyPlus").addEventListener("click", () => {
    if (state.modalQty < 15) {
      state.modalQty++;
      $("#modalQtyValue").textContent = String(state.modalQty);
      const product = PRODUCTS.find((p) => p.id === state.modalProductId);
      if (product) $("#modalPrice").textContent = `₹${product.variants[state.modalVariantIdx].price * state.modalQty}`;
    }
  });
  $("#modalAddBtn").addEventListener("click", () => {
    if (!state.modalProductId) return;
    addToCart(state.modalProductId, state.modalVariantIdx, state.modalQty);
    closeProductModal();
  });

  // Origin explorer
  $$(".origin-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderOrigin(btn.dataset.origin));
  });

  // Cart drawer & checkout
  $("#cartButton").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#cartBackdrop").addEventListener("click", closeCart);

  $("#cartItems").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-action]");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const item = state.cart[idx];
    if (!item) return;
    if (btn.dataset.cartAction === "plus") item.qty++;
    else item.qty--;
    if (item.qty <= 0) state.cart.splice(idx, 1);
    saveJson(STORAGE_KEYS.cart, state.cart);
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
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shipping;
    const ref = `PR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const lines = state.cart.map((i) => `• ${i.qty}× ${i.name} (${i.variantLabel}) — ₹${i.qty * i.price}`).join("\n");
    state.lastConfirmedSummary = `Pahad Roots Order Request (${ref})\nCustomer: ${name} (${phone})\nDelivery: ${addr}, PIN ${pin}\n${lines}\nEstimated Total: ₹${total}`;

    $("#confirmRef").textContent = `Ref #${ref}`;
    $("#confirmSummary").textContent = `Thank you, ${name}. Your request for ${state.cart.reduce((n, i) => n + i.qty, 0)} farm item(s) (₹${total}) to PIN ${pin} is ready for dispatch confirmation.`;

    state.cart = [];
    saveJson(STORAGE_KEYS.cart, state.cart);
    renderCart();

    $("#checkoutForm").hidden = true;
    $("#checkoutForm").reset();
    $("#openCheckoutBtn").hidden = true;
    $("#orderConfirmation").hidden = false;
    showToast(`Order request ${ref} logged`);
  });

  $("#copyOrderBtn").addEventListener("click", async () => {
    if (!state.lastConfirmedSummary) return;
    try {
      await navigator.clipboard.writeText(state.lastConfirmedSummary);
      showToast("Order summary copied to clipboard");
    } catch {
      showToast("Unable to access clipboard automatically");
    }
  });

  $("#startNewOrderBtn").addEventListener("click", () => {
    closeCart();
  });

  // Customer Responses & Helpful votes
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
    saveJson(STORAGE_KEYS.helpful, state.votedHelpful);
    saveJson(STORAGE_KEYS.responses, state.responses);
    renderResponses();
  });

  $$("#starPicker .star-btn").forEach((btn) => {
    btn.addEventListener("click", () => updateStarPicker(Number(btn.dataset.rating)));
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

    const newEntry = {
      id: `resp-${Date.now()}`,
      name,
      city,
      type,
      product,
      rating: state.formRating,
      comment,
      date: "Just now",
      helpful: 0
    };

    state.responses.unshift(newEntry);
    saveJson(STORAGE_KEYS.responses, state.responses);
    renderResponses();
    e.target.reset();
    updateStarPicker(5);
    $("#responseFormStatus").textContent = "Thank you — your response has been added above.";
    showToast("Customer response published");
  });

  // Newsletter
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#newsletterEmail").value.trim();
    if (!email) return;
    $("#newsletterStatus").textContent = `Thanks — ${email} is noted for the next seasonal harvest dispatch list.`;
    e.target.reset();
    showToast("Subscribed to seasonal harvest notes");
  });

  // Escape key closes overlays
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeCart();
    }
  });
}

// Init
$("#year").textContent = String(new Date().getFullYear());
renderProducts();
renderCart();
renderResponses();
bindEvents();
