// Product catalogue. Put images in the project folder and set img: "file.jpg"; the emoji is the fallback.
const products = [
  { id: 1, n: "City e-bike 250W", c: "Bikes", p: 12990, i: "🚲", img: "j1.jpg" },
  { id: 2, n: "Folding e-scooter", c: "Scooters", p: 4690, was: 5490, i: "🛴", img: "j2.jpg" },
  { id: 3, n: "Kids quad bike 110cc", c: "Vehicles", p: 8490, was: 9990, i: "🏍️", img: "j3.jpg" },
  { id: 4, n: "Camera drone 4K", c: "Gadgets", p: 1990, was: 2490, i: "🚁", img: "j4.jpg" },
  { id: 5, n: "Electric moped 45 km/h", c: "Scooters", p: 17990, i: "🛵" },
  { id: 6, n: "Mountain e-bike", c: "Bikes", p: 19990, i: "🚵", img: "j5.jpg" },
   { id: 1, n: "City e-bike 250W", c: "Bikes", p: 12990, i: "🚲", img: "j1.jpg" },
  { id: 2, n: "Folding e-scooter", c: "Scooters", p: 4690, was: 5490, i: "🛴", img: "j2.jpg" },
  { id: 3, n: "Kids quad bike 110cc", c: "Vehicles", p: 8490, was: 9990, i: "🏍️", img: "j3.jpg" },
  { id: 4, n: "Camera drone 4K", c: "Gadgets", p: 1990, was: 2490, i: "🚁", img: "j4.jpg" },
  { id: 5, n: "Electric moped 45 km/h", c: "Scooters", p: 17990, i: "🛵" },
  { id: 6, n: "Mountain e-bike", c: "Bikes", p: 19990, i: "🚵", img: "j5.jpg" },
  { id: 7, n: "Mini electric car", c: "Vehicles", p: 39990, i: "🚗" },
  { id: 8, n: "Bluetooth speaker", c: "Gadgets", p: 490, was: 690, i: "🔊" },
];
const cats = ["All", ...new Set(products.map((p) => p.c))];
let cat = "All",
  view = "shop",
  cart = {};
try {
  cart = JSON.parse(localStorage.getItem("arnCart") || "{}");
} catch (e) {}
const $ = (id) => document.getElementById(id);
const esc = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const kr = (n) => "kr " + n.toLocaleString("nb-NO");
const byId = (id) => products.find((p) => p.id === +id);
const toast = (msg, ms = 2000) => {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), ms);
};
$("year").textContent = new Date().getFullYear();
$("chips").innerHTML = cats.map((c) => `<button aria-pressed="${c === "All"}">${c}</button>`).join("");
$("chips").onclick = (e) => {
  if (e.target.tagName !== "BUTTON") return;
  cat = e.target.textContent;
  view = "shop";
  show();
};
function show() {
  $("crumb").textContent = view === "deals" ? "Deals" : cat === "All" ? "All products" : cat;
  [...$("chips").children].forEach((b) =>
    b.setAttribute("aria-pressed", view === "shop" && b.textContent === cat),
  );
  document.querySelectorAll(".top [data-nav]").forEach((a) =>
    a.dataset.nav === view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"),
  );
  render();
}
// Shop / Deals / Help links (header, bottom tab bar and footer)
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-nav]");
  if (!a) return;
  e.preventDefault();
  const v = a.dataset.nav;
  if (v === "help") return $("help").showModal();
  view = v;
  if (v === "shop") {
    cat = "All";
    $("search").value = "";
  }
  show();
  $("chips").scrollIntoView({ behavior: "smooth", block: "start" });
});
const helpDlg = $("help");
$("closeHelp").onclick = () => helpDlg.close();
helpDlg.addEventListener("click", (e) => e.target === helpDlg && helpDlg.close());
$("search").oninput = render;
$("sort").onchange = render;
function render() {
  const q = $("search").value.trim().toLowerCase();
  const list = products.filter(
    (p) => (view === "deals" ? p.was : cat === "All" || p.c === cat) && p.n.toLowerCase().includes(q),
  );
  const sort = $("sort").value;
  if (sort === "low") list.sort((a, b) => a.p - b.p);
  else if (sort === "high") list.sort((a, b) => b.p - a.p);
  else if (sort === "name") list.sort((a, b) => a.n.localeCompare(b.n));
  $("empty").hidden = list.length > 0;
  $("grid").innerHTML = list
    .map(
      (p) => `<article class="card"><div class="pic${p.img ? " has-img" : ""}" role="img" aria-label="${esc(p.n)}">${p.was ? `<em class="badge">−${Math.round(100 - (p.p / p.was) * 100)}%</em>` : ""}${p.img ? `<img src="${p.img}" alt="" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.nextElementSibling.hidden=false;this.remove()">` : ""}<span${p.img ? " hidden" : ""}>${p.i}</span></div>
 <h2>${esc(p.n)}</h2><span class="cat">${p.c}</span><div class="price">${kr(p.p)}${p.was ? `<s class="was">${kr(p.was)}</s>` : ""}</div>
 <button data-id="${p.id}">Add to cart</button></article>`,
    )
    .join("");
}

// ---------- Cart ----------
function saveCart() {
  try {
    localStorage.setItem("arnCart", JSON.stringify(cart));
  } catch (e) {}
  $("cartCount").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}
function renderCart() {
  const rows = Object.entries(cart).filter(([id]) => byId(id));
  if (!rows.length) {
    $("cartBody").innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    return;
  }
  let total = 0;
  const items = rows
    .map(([id, q]) => {
      const p = byId(id);
      total += p.p * q;
      return `<li class="line"><span class="l-ico" aria-hidden="true">${p.i}</span><div class="l-info"><strong>${esc(p.n)}</strong><span>${kr(p.p)}</span></div>
      <div class="qty" role="group" aria-label="Quantity for ${esc(p.n)}"><button data-q="-1" data-id="${id}" aria-label="Decrease quantity">−</button><output>${q}</output><button data-q="1" data-id="${id}" aria-label="Increase quantity">+</button></div>
      <button class="rm" data-rm="${id}" aria-label="Remove ${esc(p.n)}">✕</button></li>`;
    })
    .join("");
  $("cartBody").innerHTML = `<ul class="lines">${items}</ul><div class="total"><span>Total (incl. VAT)</span><strong>${kr(total)}</strong></div><button class="checkout" id="checkout">Checkout</button>`;
}
$("cartBtn").onclick = () => {
  renderCart();
  $("cart").showModal();
};
$("closeCart").onclick = () => $("cart").close();
$("cart").addEventListener("click", (e) => {
  if (e.target === $("cart")) return $("cart").close();
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.q) {
    const id = b.dataset.id;
    cart[id] = (cart[id] || 0) + +b.dataset.q;
    if (cart[id] < 1) delete cart[id];
  } else if (b.dataset.rm) delete cart[b.dataset.rm];
  else if (b.id === "checkout") {
    cart = {};
    saveCart();
    $("cartBody").innerHTML = '<div class="done"><h3>Thank you for your order</h3><p>A confirmation will be sent to your email.</p></div>';
    return;
  } else return;
  saveCart();
  renderCart();
});
$("grid").onclick = (e) => {
  const b = e.target.closest("button[data-id]");
  if (!b || b.classList.contains("busy")) return;
  b.classList.add("busy");
  b.setAttribute("aria-busy", "true");
  b.insertAdjacentHTML("beforeend", '<span class="orbit" aria-hidden="true"></span>');
  setTimeout(() => {
    b.classList.remove("busy");
    b.removeAttribute("aria-busy");
    b.querySelector(".orbit")?.remove();
    cart[b.dataset.id] = (cart[b.dataset.id] || 0) + 1;
    saveCart();
    toast(`Added “${byId(b.dataset.id).n}” to cart`);
  }, 500);
};
saveCart();
render();

// Theme: light, dark ("Nordic night") or match the device. Choice is remembered.
const modeBtns = document.querySelectorAll("[data-mode]"),
  sys = matchMedia("(prefers-color-scheme: dark)");
function applyMode(m) {
  try {
    localStorage.setItem("mode", m);
  } catch (e) {}
  document.documentElement.dataset.theme =
    m === "dark" || (m === "auto" && sys.matches) ? "dark" : "light";
  modeBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === m));
  const t = document.getElementById("toast");
  if (t && applyMode.ready) {
    t.textContent = {
      light: "Light mode on",
      dark: "Nordic night mode on",
      auto: "Matching your device",
    }[m];
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 1500);
  }
}
modeBtns.forEach((b) => (b.onclick = () => applyMode(b.dataset.mode)));
sys.addEventListener("change", () => {
  let m = "auto";
  try {
    m = localStorage.getItem("mode") || "auto";
  } catch (e) {}
  if (m === "auto") applyMode("auto");
});
let saved = "auto";
try {
  saved = localStorage.getItem("mode") || "auto";
} catch (e) {}
applyMode(saved);
applyMode.ready = true;

// Settings sheet + font styles
const dlg = document.getElementById("settings"),
  fontBtns = document.querySelectorAll("[data-font]");
document.getElementById("setBtn").onclick = () => dlg.showModal();
document.getElementById("closeSet").onclick = () => dlg.close();
dlg.addEventListener("click", (e) => {
  if (e.target === dlg) dlg.close();
});
function applyFont(f) {
  document.documentElement.dataset.font = f;
  try {
    localStorage.setItem("arnFont", f);
  } catch (e) {}
  fontBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.font === f));
}
fontBtns.forEach((b) => (b.onclick = () => applyFont(b.dataset.font)));
let savedFont = "default";
try {
  savedFont = localStorage.getItem("arnFont") || "default";
} catch (e) {}
applyFont(savedFont);

// Hourglass loader: appears instantly, leaves as soon as the page is ready.
// It does NOT wait for fonts or images. MIN_SHOW (ms, counted from page start) only stops a flicker; set 0 for none.
(function () {
  const MIN_SHOW = 450,
    ld = document.getElementById("loader");
  if (!ld) return;
  const hide = () =>
    setTimeout(
      () => {
        ld.classList.add("done");
        document.body.removeAttribute("aria-busy");
        setTimeout(() => ld.remove(), 300);
      },
      Math.max(0, MIN_SHOW - performance.now()),
    );
  requestAnimationFrame(hide);
})();
