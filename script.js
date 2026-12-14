// PRODUCT IMAGES
// Every product shows its emoji (i) by default. To use your own picture instead,
// drop the file into the images/ folder and add  img: "images/your-file.jpg"  to that product, e.g.
//   { n: "City e-bike 250W", c: "Bikes", p: 12990, i: "🚲", img: "images/city-ebike.jpg" },
// If the file is missing or fails to load, the emoji is shown automatically.
const products = [
  { n: "City e-bike 250W", c: "Bikes", p: 12990, i: "🚲"  , img: "j1.jpg"  },
  { n: "Folding e-scooter", c: "Scooters", p: 4690, was: 5490, i: "🛴", img: "j2.jpg" },
  { n: "Kids quad bike 110cc", c: "Vehicles", p: 8490, was: 9990, i: "🏍️" ,img: "j3.jpg"},
  { n: "Camera drone 4K", c: "Gadgets", p: 1990, was: 2490, i: "🚁",img: "j4.jpg" },
  { n: "Electric moped 45 km/h", c: "Scooters", p: 17990, i: "🛵" },
  { n: "Mountain e-bike", c: "Bikes", p: 19990, i: "🚵" , img: "j5.jpg" },
   { n: "City e-bike 250W", c: "Bikes", p: 12990, i: "🚲"  , img: "j1.jpg"  },
  { n: "Folding e-scooter", c: "Scooters", p: 4690, was: 5490, i: "🛴", img: "j2.jpg" },
  { n: "Kids quad bike 110cc", c: "Vehicles", p: 8490, was: 9990, i: "🏍️" ,img: "j3.jpg"},
  { n: "Camera drone 4K", c: "Gadgets", p: 1990, was: 2490, i: "🚁",img: "j4.jpg" },
  { n: "Electric moped 45 km/h", c: "Scooters", p: 17990, i: "🛵" },
  { n: "Mountain e-bike", c: "Bikes", p: 19990, i: "🚵" , img: "j5.jpg" },
  { n: "Mini electric car", c: "Vehicles", p: 39990, i: "🚗" },
  { n: "Camera drone 4K", c: "Gadgets", p: 1990, was: 2490, i: "🚁" ,img: "dexter.jpeg"},
  { n: "Electric moped 45 km/h", c: "Scooters", p: 17990, i: "🛵",img: "cutout_2.jpg" },
  { n: "Mountain e-bike", c: "Bikes", p: 19990, i: "🚵",img: "security.jpg" },
  { n: "Mini electric car", c: "Vehicles", p: 39990, i: "🚗" },
  { n: "Bluetooth speaker", c: "Gadgets", p: 490, was: 690, i: "🔊" },
];
const cats = ["All", ...new Set(products.map((p) => p.c))];
let cat = "All",
  cart = 0,
  view = "shop";
const $ = (id) => document.getElementById(id);
$("chips").innerHTML = cats
  .map((c) => `<button aria-pressed="${c === "All"}">${c}</button>`)
  .join("");
$("chips").onclick = (e) => {
  if (e.target.tagName !== "BUTTON") return;
  cat = e.target.textContent;
  view = "shop";
  show();
};
function show() {
  $("crumb").textContent =
    view === "deals" ? "Deals" : cat === "All" ? "All products" : cat;
  [...$("chips").children].forEach((b) =>
    b.setAttribute("aria-pressed", view === "shop" && b.textContent === cat),
  );
  document
    .querySelectorAll("[data-nav]")
    .forEach((a) =>
      a.dataset.nav === view
        ? a.setAttribute("aria-current", "page")
        : a.removeAttribute("aria-current"),
    );
  render();
}
// Shop / Deals / Help links (also the bottom tab bar on phones)
document.querySelector('nav[aria-label="Main"]').onclick = (e) => {
  const a = e.target.closest("a[data-nav]");
  if (!a) return;
  e.preventDefault();
  const v = a.dataset.nav;
  if (v === "help") {
    $("help").showModal();
    return;
  }
  view = v;
  if (v === "shop") {
    cat = "All";
    $("search").value = "";
  }
  show();
  $("chips").scrollIntoView({ behavior: "smooth", block: "start" });
};
const helpDlg = $("help");
$("closeHelp").onclick = () => helpDlg.close();
helpDlg.addEventListener("click", (e) => {
  if (e.target === helpDlg) helpDlg.close();
});
$("search").oninput = render;
function render() {
  const q = $("search").value.toLowerCase();
  const list = products.filter(
    (p) =>
      (view === "deals" ? p.was : cat === "All" || p.c === cat) &&
      p.n.toLowerCase().includes(q),
  );
  $("empty").hidden = list.length > 0;
  $("grid").innerHTML = list
    .map(
      (
        p,
      ) => `<article class="card"><div class="pic${p.img ? " has-img" : ""}" role="img" aria-label="${p.n}">${p.was ? `<em class="badge">−${Math.round(100 - (p.p / p.was) * 100)}%</em>` : ""}${p.img ? `<img src="${p.img}" alt="" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.nextElementSibling.hidden=false;this.remove()">` : ""}<span${p.img ? " hidden" : ""}>${p.i}</span></div>
 <h2>${p.n}</h2><span class="cat">${p.c}</span><div class="price">kr ${p.p.toLocaleString("nb-NO")}${p.was ? `<s class="was">kr ${p.was.toLocaleString("nb-NO")}</s>` : ""}</div>
 <button data-n="${p.n}">Add to cart</button></article>`,
    )
    .join("");
}
$("grid").onclick = (e) => {
  const b = e.target.closest("button[data-n]");
  if (!b || b.classList.contains("busy")) return;
  // Orbit spinner shows briefly so the click feels acknowledged
  b.classList.add("busy");
  b.setAttribute("aria-busy", "true");
  b.insertAdjacentHTML("beforeend", '<span class="orbit" aria-hidden="true"></span>');
  setTimeout(() => {
    b.classList.remove("busy");
    b.removeAttribute("aria-busy");
    b.querySelector(".orbit")?.remove();
    $("cartCount").textContent = ++cart;
    const t = $("toast");
    t.textContent = `Added “${b.dataset.n}” to cart`;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2000);
  }, 500);
};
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
