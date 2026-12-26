const grid = document.getElementById("productGrid");
const cart = new Map();
const money = (n) => "₹" + n.toLocaleString("en-IN");
function renderCart() {
  const entries = [...cart.entries()].map(([id, qty]) => ({
    product: PRODUCTS.find((p) => p.id === id),
    qty,
  }));
  document.getElementById("cartCount").textContent = entries.reduce(
    (s, x) => s + x.qty,
    0,
  );
  document.getElementById("cartItems").innerHTML = entries.length
    ? entries
        .map(
          ({ product: p, qty }) =>
            `<div class="cart-row"><span>${p.name}<br><small>${money(p.price)} × ${qty}</small></span><span>${money(p.price * qty)} <button data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button></span></div>`,
        )
        .join("")
    : '<p class="empty">Your garage is looking a little empty.</p>';
  document.getElementById("subtotal").textContent = money(
    entries.reduce((s, x) => s + x.product.price * x.qty, 0),
  );
}
document.getElementById("cartItems").addEventListener("click", (e) => {
  const b = e.target.closest("[data-remove]");
  if (!b) return;
  cart.delete(Number(b.dataset.remove));
  renderCart();
});
const drawer = document.getElementById("drawer"),
  shade = document.getElementById("shade");
function toggleCart(open) {
  drawer.inert = !open;
  drawer.classList.toggle("open", open);
  shade.classList.toggle("open", open);
}
document.getElementById("cartToggle").onclick = () => toggleCart(true);
document.getElementById("cartClose").onclick = () => toggleCart(false);
shade.onclick = () => toggleCart(false);
document.getElementById("checkout").onclick = () =>
  alert(
    "Checkout preview only. Connect a payment gateway and secure order backend before accepting real orders.",
  );
document.getElementById("year").textContent = new Date().getFullYear();
const $ = (s) => document.querySelector(s);
(() => {
  const intro = $(".cinema"),
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (intro && !reduced && (!location.hash || location.hash === "#top")) {
    try {
      if (!sessionStorage.ssOpening) {
        sessionStorage.ssOpening = "1";
        intro.hidden = false;
        const exit = () => {
          intro.remove();
          document.removeEventListener("keydown", key);
        };
        function key(e) {
          if (e.key === "Escape" || e.key === "Tab") exit();
        }
        $("#skip").onclick = exit;
        document.addEventListener("keydown", key);
        setTimeout(exit, 5000);
      }
    } catch {
      intro.remove();
    }
  }
  if (!reduced && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.animate(
            [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 650, easing: "ease-out" },
          );
          observer.unobserve(target);
        }
      }),
    );
    document
      .querySelectorAll(".showroom ~ section")
      .forEach((s) => observer.observe(s));
  }
})();
const modal = $("#preview"),
  query = $("#query"),
  categories = [...new Set(PRODUCTS.map((p) => p.category))];
let category = "All",
  saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.scaleSaved || "[]"));
} catch {}
const card = (p) =>
  `<article><div class="media"><button class="photo" data-quick="${p.id}"><img loading="lazy" src="${p.id}.webp" alt="${p.name}"></button><button data-heart="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="Save ${p.name}">${saved.has(p.id) ? "♥" : "♡"}</button><div class="hoverbar"><button data-quick="${p.id}">Quick view</button><button data-id="${p.id}">Add to bag</button></div></div><div class="copy"><small>${p.category}</small><h3>${p.name}</h3>${money(p.price)}</div></article>`;
function renderProducts() {
  const list = PRODUCTS.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (p.name + " " + p.category)
        .toLowerCase()
        .includes(query.value.trim().toLowerCase()),
  );
  grid.innerHTML =
    list.map(card).join("") || "<p>No models found. Try another search.</p>";
  document
    .querySelectorAll("#filters button")
    .forEach((b) =>
      b.classList.toggle("active", b.dataset.category === category),
    );
}
function display(content) {
  modal.innerHTML =
    '<form method="dialog"><button aria-label="Close">✕</button></form>' +
    content;
  if (!modal.open) modal.showModal();
}
function wishlist() {
  display(
    '<h2>Wishlist</h2><div class="grid">' +
      (PRODUCTS.filter((p) => saved.has(p.id))
        .map(card)
        .join("") || "<p>Tap a heart to save a model.</p>") +
      "</div>",
  );
}
function filter(value = "", group = "All") {
  category = group;
  query.value = value;
  renderProducts();
}
$("#brands .rail").innerHTML = [
  "Camaro",
  "Nissan",
  "Porsche",
  "Toyota",
  "Audi",
  "Mercedes-AMG",
  "Mazda",
  "McLaren",
]
  .map((v) => `<a href="#collection" data-filter="${v}">${v}</a>`)
  .join("");
$(".cult").innerHTML = categories
  .map(
    (v, i) =>
      `<a href="#collection" data-category="${v}"><span>0${i + 1}<b>↗</b></span><strong>${v}</strong><small>Explore collection</small></a>`,
  )
  .join("");
$("#arrivals .grid").innerHTML = PRODUCTS.slice(-4)
  .reverse()
  .map(card)
  .join("");
query.oninput = renderProducts;
$("#saved").onclick = wishlist;
$("#heartCount").textContent = saved.size || "";
$("#search").onclick = () => {
  filter();
  location.hash = "collection";
  query.focus({ preventScroll: true });
  $("#collection").scrollIntoView();
};
function menu(open) {
  $("nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    menu(false);
    toggleCart(false);
  }
});
document.addEventListener("click", (e) => {
  const el = e.target.closest("button,a");
  menu(el?.id === "menu" && !$("nav").classList.contains("open"));
  if (!el) return;
  const d = el.dataset;
  if (d.category || d.filter) filter(d.filter, d.category);
  if (d.heart) {
    const id = +d.heart;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    try {
      localStorage.scaleSaved = JSON.stringify([...saved]);
    } catch {}
    $("#heartCount").textContent = saved.size || "";
    document.querySelectorAll("[data-heart='" + id + "']").forEach((btn) => {
      btn.setAttribute("aria-pressed", saved.has(id));
      btn.textContent = saved.has(id) ? "♥" : "♡";
    });
    if (modal.open) wishlist();
  }
  if (d.quick) {
    const p = PRODUCTS.find((p) => p.id === +d.quick);
    display(
      `<img class="peek" src="${p.id}.webp" alt="${p.name}"><small class="eyebrow">${p.category}</small><h2>${p.name}</h2><button class="cta" data-id="${p.id}">Add to bag · ${money(p.price)}</button>`,
    );
  }
  if (d.id) {
    const id = +d.id;
    cart.set(id, (cart.get(id) || 0) + 1);
    modal.close();
    renderCart();
    toggleCart(true);
    $("#cartClose").focus();
  }
});
renderProducts();
renderCart();
