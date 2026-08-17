// Renders the product grid on the homepage and handles category filtering.
// Cart behavior (add-to-cart buttons) is wired to Snipcart via data-item-*
// attributes -- see README.md for setup steps.

const GRID = document.getElementById("product-grid");
const RESULT_COUNT = document.getElementById("result-count");
const FILTER_BAR = document.getElementById("filter-bar");

let activeCategory = "all";

function swatchGradient(hex) {
  return `linear-gradient(135deg, ${hex} 0%, ${hex}CC 100%)`;
}

function renderChips() {
  const cats = new Set();
  PLANTS.forEach(p => p.category.forEach(c => cats.add(c)));
  const chips = ["all", ...Array.from(cats).sort()];

  FILTER_BAR.innerHTML = chips.map(c => {
    const label = c === "all" ? "all plants" : (CATEGORY_LABELS[c] || c);
    return `<button class="filter-chip${c === activeCategory ? " active" : ""}" data-cat="${c}">${label}</button>`;
  }).join("");

  FILTER_BAR.querySelectorAll(".filter-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderChips();
      renderGrid();
    });
  });
}

function renderGrid() {
  const filtered = activeCategory === "all"
    ? PLANTS
    : PLANTS.filter(p => p.category.includes(activeCategory));

  RESULT_COUNT.textContent = `${filtered.length} plant${filtered.length !== 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    GRID.innerHTML = `<div class="no-results">No plants match that filter yet.</div>`;
    return;
  }

  GRID.innerHTML = filtered.map(p => `
    <div class="product-card">
      <a href="product.html?id=${p.id}">
        <div class="product-swatch" style="background:${swatchGradient(p.color)}">${p.name}</div>
      </a>
      <div class="product-info">
        <a href="product.html?id=${p.id}">
          <div class="product-name">${p.name}</div>
          <div class="product-latin">${p.latin}</div>
        </a>
        <div class="product-tags">
          ${p.category.slice(0, 2).map(c => `<span class="tag">${CATEGORY_LABELS[c] || c}</span>`).join("")}
        </div>
        <div class="product-meta">
          <span class="product-price">$${p.price}</span>
          <button
            class="add-btn snipcart-add-item"
            data-item-id="${p.id}"
            data-item-price="${p.price}"
            data-item-url="/product.html?id=${p.id}"
            data-item-name="${p.name}"
          >add to cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

if (GRID) {
  renderChips();
  renderGrid();
}

// Update cart count badge (Snipcart fires this event once loaded)
document.addEventListener("snipcart.ready", () => {
  Snipcart.store.subscribe(() => {
    const state = Snipcart.store.getState();
    const count = state.cart.items.count;
    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = count;
  });
});
