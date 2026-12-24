/* =========================================================
   livlivi — shared script for every page
   ========================================================= */

// ---- shop settings (edit here) ----
const SHOP = {
  email: "livvliviiiii@gmail.com",           // orders are delivered to this inbox
  web3formsKey: "08bc0a53-c574-47c2-b577-042821def263",                          // Web3Forms access key (public)
  // size label → price in GEL
  prices: {
    "A5 · პატარა (17×23 სმ)": 32,
    "A4 · საშუალო (23×32 სმ)": 42,
    "A3 · სტანდარტული (30×42 სმ)": 69,
    "A2 · დიდი (43×59 სმ)": 120,
  },
  defaultSize: "A4 · საშუალო (23×32 სმ)",
  // courier delivery price by destination type
  shipping: {
    city: { label: "ქალაქი", price: 10 },
    village: { label: "ქალაქგარეთ", price: 13 },
  },
  // frame colours; "price" is added to every poster (0 = included in the poster price)
  frames: {
    black: { label: "შავი ჩარჩო", price: 0 },
    white: { label: "თეთრი ჩარჩო", price: 0 },
  },
  currency: "₾",
};

// delivery destinations — cities (courier "city" price) and municipalities for villages ("village" price)
const CITIES = [
  "თბილისი", "ბათუმი", "ქუთაისი", "რუსთავი",
  "აბაშა", "ამბროლაური", "ახალქალაქი", "ახალციხე", "ახმეტა", "ბაღდათი", "ბოლნისი", "ბორჯომი",
  "გარდაბანი", "გორი", "გურჯაანი", "დედოფლისწყარო", "დმანისი", "დუშეთი", "ვალე", "ვანი",
  "ზესტაფონი", "ზუგდიდი", "თეთრიწყარო", "თელავი", "თერჯოლა", "კასპი", "ლაგოდეხი", "ლანჩხუთი",
  "მარნეული", "მარტვილი", "მცხეთა", "ნინოწმინდა", "ოზურგეთი", "ონი", "საგარეჯო", "სამტრედია",
  "საჩხერე", "სენაკი", "სიღნაღი", "ტყიბული", "ფოთი", "ქარელი", "ქობულეთი", "ყვარელი",
  "ცაგერი", "წალენჯიხა", "წალკა", "წნორი", "წყალტუბო", "ჭიათურა", "ხაშური", "ხობი", "ხონი", "ჯვარი",
];
const MUNICIPALITIES = {
  "აჭარა": ["ქედა", "ქობულეთი", "შუახევი", "ხელვაჩაური", "ხულო"],
  "გურია": ["ლანჩხუთი", "ოზურგეთი", "ჩოხატაური"],
  "იმერეთი": ["ბაღდათი", "ვანი", "ზესტაფონი", "თერჯოლა", "სამტრედია", "საჩხერე", "ტყიბული", "წყალტუბო", "ჭიათურა", "ხარაგაული", "ხონი"],
  "კახეთი": ["ახმეტა", "გურჯაანი", "დედოფლისწყარო", "თელავი", "ლაგოდეხი", "საგარეჯო", "სიღნაღი", "ყვარელი"],
  "მცხეთა-მთიანეთი": ["დუშეთი", "თიანეთი", "მცხეთა", "ყაზბეგი"],
  "რაჭა-ლეჩხუმი და ქვემო სვანეთი": ["ამბროლაური", "ლენტეხი", "ონი", "ცაგერი"],
  "სამეგრელო-ზემო სვანეთი": ["აბაშა", "ზუგდიდი", "მარტვილი", "მესტია", "სენაკი", "ჩხოროწყუ", "წალენჯიხა", "ხობი"],
  "სამცხე-ჯავახეთი": ["ადიგენი", "ასპინძა", "ახალქალაქი", "ახალციხე", "ბორჯომი", "ნინოწმინდა"],
  "ქვემო ქართლი": ["ბოლნისი", "გარდაბანი", "დმანისი", "თეთრიწყარო", "მარნეული", "წალკა"],
  "შიდა ქართლი": ["გორი", "კასპი", "ქარელი", "ხაშური"],
};
SHOP.sizes = Object.keys(SHOP.prices);
const MIN_PRICE = Math.min(...Object.values(SHOP.prices));

// Poster catalogue: [file number, category, title]
const POSTERS = [
  [0, "cars", "Porsche"], [1, "cars", "Mercedes E55"], [2, "cars", "Honda Fit"], [3, "cars", "Retro Vibe"],
  [4, "cars", "Pink Porsche"], [5, "geo", "სიყვარული"], [6, "art", "Chill"], [7, "art", "Just chillin'"],
  [8, "movies", "Moana"], [9, "movies", "Minions"], [10, "art", "Más amor por favor"], [11, "movies", "The eyes, Chico"],
  [12, "art", "Abstract"], [13, "cars", "Need money for Porsche"], [14, "movies", "Interstellar"], [15, "movies", "Fight Club"],
  [16, "movies", "Avatar"], [17, "movies", "Lilo & Stitch"], [18, "movies", "Deadpool"], [19, "movies", "Born to die"],
  [20, "movies", "Euphoria"], [21, "geo", "მზეს უმზერა"], [22, "geo", "ქართული კინო"], [23, "geo", "შემოდგომა"],
  [24, "geo", "მხოლოდ მე და შენ"], [25, "art", "Besties!"], [26, "geo", "შენ ხარ ჩემი ვარსკვლავი"], [27, "geo", "გულით"],
  [28, "geo", "ყოველთვის ერთად"], [29, "geo", "შენ ხარ ვარსკვლავი"], [30, "geo", "ერთად დაბერება"], [31, "art", "Sunflowers"],
  [32, "geo", "Very Megrelian!"], [33, "geo", "შენ — ჩემი მზე"], [34, "art", "Best Mum Ever"], [35, "art", "Me & You"],
  [36, "geo", "მიყვარხარ"], [37, "art", "What??"], [38, "movies", "Pulp Fiction"], [39, "movies", "Daily Prophet"],
  [40, "movies", "One Piece"], [41, "movies", "Spider-Man"], [42, "movies", "Starboy"], [43, "cars", "Driving"],
  [44, "geo", "ქართული კინო II"], [45, "movies", "Platform 9¾"], [46, "art", "Dancing Queen"], [47, "cars", "Cadillac 1959"],
  [48, "movies", "Scream"], [49, "geo", "ბროწეული"], [50, "cars", "Porsche 911"], [51, "art", "Love"],
  [52, "cars", "Ferrari F40"], [53, "geo", "ჩვენი მეგობრობა"], [54, "movies", "Back to the Future"], [55, "geo", "მიყვარხარ!"],
  [56, "art", "It's all good"], [57, "cars", "Ferrari LaFerrari"], [58, "geo", "ღრუბლებში"], [59, "geo", "WALL·E"],
  [60, "geo", "ერთად"], [61, "cars", "Ferrari 812"], [62, "geo", "შენ ხარ ვარსკვლავი (ფოტო)"],
];
const byId = id => POSTERS.find(p => p[0] === id);
// posters whose main photo has a white frame (all others are black);
// the photo with the other frame colour is in assets/posters/alt/ under the same file name
const WHITE_PHOTO = new Set([4, 6, 7, 8, 9, 10, 17, 24, 31, 36, 37, 45, 46, 47, 48, 50, 51, 53, 54, 55, 56, 58]);
const photoFrame = n => (WHITE_PHOTO.has(n) ? "white" : "black");
const src = (n, frame = photoFrame(n)) =>
  `assets/posters/${frame === photoFrame(n) ? "" : "alt/"}p${String(n).padStart(2, "0")}.jpg`;
const code = n => `LV-${String(n).padStart(2, "0")}`;
const priceOf = (size, frame) => SHOP.prices[size] + (SHOP.frames[frame]?.price || 0);
const frameLabel = frame => SHOP.frames[frame]?.label || "";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PAGE = document.body.dataset.page;

/* ---------------- layout: header + footer ---------------- */
const LINKS = [
  ["index.html", "home", "მთავარი"],
  ["posters.html", "posters", "პოსტერები"],
  ["about.html", "about", "About us"],
  ["contact.html", "contact", "კონტაქტი"],
  ["orders.html", "orders", "ჩემი შეკვეთები"],
];
document.body.insertAdjacentHTML("afterbegin", `
  <header class="nav">
    <a href="index.html" class="nav__brand" aria-label="livlivi — მთავარი">
      <img src="assets/logo.jpg" alt="livlivi logo"><span>livlivi</span>
    </a>
    <nav class="nav__links" id="menu">
      ${LINKS.map(([href, key, label]) => `<a href="${href}"${key === PAGE ? ' class="is-current" aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
    <div class="nav__right">
      <a href="cart.html" class="cart-btn${PAGE === "cart" ? " is-current" : ""}" aria-label="კალათა">
        <svg viewBox="0 0 24 24"><path d="M7 8V7a5 5 0 0 1 10 0v1h3.5L19 22H5L3.5 8zm2 0h6V7a3 3 0 0 0-6 0zM5.7 10l1.1 10h10.4l1.1-10z"/></svg>
        <span class="cart-btn__count" hidden>0</span>
      </a>
      <button class="nav__toggle" aria-label="მენიუ" aria-controls="menu" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer class="footer">
    <div class="footer__brand">
      <img src="assets/logo.jpg" alt="" width="56" height="56">
      <p>livlivi · Made in Georgia</p>
    </div>
    <nav class="footer__links">
      ${LINKS.map(([href, , label]) => `<a href="${href}">${label}</a>`).join("")}
      <a href="cart.html">კალათა</a>
    </nav>
    <div class="footer__social">
      <a href="https://www.facebook.com/share/1G2QF2jwnX/?mibextid=wwXIfr" target="_blank" rel="noopener">Facebook</a>
      <a href="https://www.instagram.com/livliviii1?stkn=MWl1MXBmd3Y4cGozbQ==" target="_blank" rel="noopener">Instagram</a>
      <a href="mailto:${SHOP.email}">${SHOP.email}</a>
      <a href="tel:+995591919071">591 91 90 71</a>
    </div>
    <p class="footer__copy">© ${new Date().getFullYear()} livlivi</p>
  </footer>
  <div class="toast" role="status" aria-live="polite"></div>`);

// nav behaviour
const nav = document.querySelector(".nav");
const toggle = nav.querySelector(".nav__toggle");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", nav.classList.toggle("open")));

// intro loader (home page only, once per session)
const loader = document.querySelector(".loader");
if (loader) {
  let seen = false;
  try { seen = sessionStorage.getItem("lv-intro") === "1"; sessionStorage.setItem("lv-intro", "1"); } catch {}
  if (seen) document.body.classList.add("loaded");
  else {
    addEventListener("load", () => setTimeout(() => document.body.classList.add("loaded"), 900));
    setTimeout(() => document.body.classList.add("loaded"), 3500);
  }
} else document.body.classList.add("loaded");

/* ---------------- cart store ---------------- */
const Cart = {
  key: "livlivi-cart",
  read() {
    let items = [];
    try { items = JSON.parse(localStorage.getItem(this.key)) || []; } catch {}
    if (!Array.isArray(items)) items = [];
    // drop unknown posters and reset sizes / frames that no longer exist
    return items.filter(i => byId(i.id)).map(i => ({
      ...i,
      size: SHOP.sizes.includes(i.size) ? i.size : SHOP.defaultSize,
      frame: Object.hasOwn(SHOP.frames, i.frame) ? i.frame : photoFrame(i.id),
      qty: Math.min(99, Math.max(1, Math.floor(+i.qty) || 1)),
    }));
  },
  // rows that became identical (same poster, size and frame) are joined into one
  merge(items) {
    return items.reduce((out, it) => {
      const hit = out.find(o => o.id === it.id && o.size === it.size && o.frame === it.frame);
      if (hit) hit.qty = Math.min(99, hit.qty + it.qty); else out.push(it);
      return out;
    }, []);
  },
  write(items) { try { localStorage.setItem(this.key, JSON.stringify(items)); } catch {} this.badge(); },
  add(id, size = SHOP.defaultSize, qty = 1, frame = photoFrame(id)) {
    this.write(this.merge([...this.read(), { id, size, qty, frame }]));
  },
  count() { return this.read().reduce((s, i) => s + i.qty, 0); },
  badge() {
    const el = document.querySelector(".cart-btn__count");
    const n = this.count();
    el.hidden = n === 0;
    if (el.textContent !== String(n)) {
      el.textContent = n;
      el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    }
  },
};
Cart.badge();
addEventListener("storage", e => e.key === Cart.key && Cart.badge());
addEventListener("pageshow", e => e.persisted && Cart.badge()); // page restored by the Back button

/* ---------------- order history (kept in this browser, no expiry) ---------------- */
const Orders = {
  key: "livlivi-orders",
  read() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch { return []; } },
  add(order) {
    try { localStorage.setItem(this.key, JSON.stringify([order, ...this.read()])); return true; } catch { return false; }
  },
};
const newOrderNo = () => {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `LV${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
};
const MONTHS = ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"];
const fmtDate = iso => {
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${d.getFullYear()} · ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

let toastTimer;
function toast(html) {
  const t = document.querySelector(".toast");
  t.innerHTML = html;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function addToCart(id) {
  Cart.add(id);
  toast(`<span>✓ „${esc(byId(id)[2])}“ კალათაშია</span><a href="cart.html">კალათა →</a>`);
}

/* ---------------- scroll reveal ---------------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
    const num = e.target.querySelector("[data-count]");
    if (num) countUp(num, +num.dataset.count, 1200);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
const observeReveal = root => root.querySelectorAll(".reveal, .tile").forEach(el => io.observe(el));
observeReveal(document);

function countUp(el, to, ms = 500) {
  const from = +el.textContent || 0, start = performance.now();
  const step = t => {
    const p = Math.min(1, (t - start) / ms);
    el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------- marquee (home) ---------------- */
const marquee = document.getElementById("marquee");
if (marquee) {
  const pick = [15, 50, 26, 38, 7, 52, 21, 41, 35, 57, 49, 10, 43, 55];
  marquee.innerHTML = [...pick, ...pick].map(n => `<img src="${src(n)}" alt="" loading="lazy">`).join("");
}

/* ---------------- poster grid (home + posters page) ---------------- */
const grid = document.getElementById("grid");
let visible = [];
if (grid) {
  const only = grid.dataset.only ? grid.dataset.only.split(",").map(Number) : null;
  const list = only ? only.map(byId) : POSTERS;
  grid.innerHTML = list.map(([n, cat, title], i) => `
    <article class="tile" data-cat="${cat}" data-id="${n}" style="--d:${(i % 4) * 70}ms">
      <button class="tile__open" aria-label="${esc(title)} — დიდად ნახვა">
        <img src="${src(n)}" alt="${esc(title)} — livlivi პოსტერი" loading="lazy" decoding="async">
      </button>
      <div class="tile__bar">
        <div><h3>${esc(title)}</h3><small>${code(n)} · ${MIN_PRICE} ${SHOP.currency}-დან</small></div>
        <button class="tile__add" data-add="${n}" aria-label="კალათაში დამატება">
          <svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>
        </button>
      </div>
    </article>`).join("");
  const tiles = [...grid.children];
  visible = tiles;
  observeReveal(grid);

  grid.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) {
      addToCart(+add.dataset.add);
      add.classList.remove("pop"); void add.offsetWidth; add.classList.add("pop");
      return;
    }
    const open = e.target.closest(".tile__open");
    if (open) openLb(visible.indexOf(open.parentElement));
  });

  // filters
  const countEl = document.getElementById("count");
  if (countEl) countUp(countEl, tiles.length);
  const applyFilter = f => {
    visible = [];
    tiles.forEach(t => {
      const show = f === "all" || t.dataset.cat === f;
      t.classList.toggle("hide", !show);
      if (show) { visible.push(t); t.classList.remove("in"); t.style.setProperty("--d", `${Math.min(visible.length, 12) * 40}ms`); }
    });
    requestAnimationFrame(() => requestAnimationFrame(() => visible.forEach(t => t.classList.add("in"))));
    if (countEl) countUp(countEl, visible.length);
  };
  document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
    document.querySelector(".chip.is-active").classList.remove("is-active");
    chip.classList.add("is-active");
    applyFilter(chip.dataset.filter);
  }));
  const hashFilter = location.hash.slice(1);
  const preset = hashFilter && document.querySelector(`.chip[data-filter="${hashFilter}"]`);
  if (preset) preset.click();
}

/* ---------------- lightbox ---------------- */
const lb = document.getElementById("lightbox");
let current = 0;
function lbShow(idx) {
  current = (idx + visible.length) % visible.length;
  const id = +visible[current].dataset.id;
  const [, , title] = byId(id);
  const img = lb.querySelector(".lb__img");
  img.classList.add("swap");
  setTimeout(() => {
    img.onload = () => img.classList.remove("swap");
    img.src = src(id); img.alt = title;
    lb.querySelector(".lb__title").textContent = title;
    lb.querySelector(".lb__meta").textContent = `${code(id)} · ${MIN_PRICE} ${SHOP.currency}-დან · ${current + 1} / ${visible.length}`;
    lb.dataset.id = id;
  }, 150);
}
function openLb(idx) {
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  lbShow(idx);
  requestAnimationFrame(() => lb.classList.add("open"));
}
function closeLb() {
  lb.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => (lb.hidden = true), 300);
}
if (lb) {
  lb.querySelector(".lb__close").addEventListener("click", closeLb);
  lb.querySelector(".lb__prev").addEventListener("click", () => lbShow(current - 1));
  lb.querySelector(".lb__next").addEventListener("click", () => lbShow(current + 1));
  lb.querySelector(".lb__add").addEventListener("click", () => addToCart(+lb.dataset.id));
  lb.querySelector(".lb__buy").addEventListener("click", () => { Cart.add(+lb.dataset.id); location.href = "cart.html"; });
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") lbShow(current - 1);
    if (e.key === "ArrowRight") lbShow(current + 1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", e => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) lbShow(current + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

/* ---------------- hero tilt (home) ---------------- */
const art = document.querySelector(".hero__art");
if (art && matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  art.addEventListener("mousemove", e => {
    const r = art.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    art.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  art.addEventListener("mouseleave", () => (art.style.transform = ""));
}

/* ---------------- cart page + checkout ---------------- */
const cartRoot = document.getElementById("cart");
if (cartRoot) {
  const listEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const form = document.getElementById("order-form");
  const statusEl = document.getElementById("form-status");

  const render = () => {
    const items = Cart.read();
    cartRoot.classList.toggle("is-empty", items.length === 0);
    listEl.innerHTML = items.map((it, i) => {
      const [n, , title] = byId(it.id);
      const p = priceOf(it.size, it.frame);
      return `
      <li class="line">
        <div class="line__info">
          <h3>${esc(title)}</h3>
          <small>${code(n)}</small>
          <label class="line__size">ზომა
            <select data-i="${i}" data-field="size">
              ${SHOP.sizes.map(s => `<option value="${esc(s)}"${s === it.size ? " selected" : ""}>${esc(s)} — ${priceOf(s, it.frame)} ${SHOP.currency}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="qty">
          <button type="button" data-i="${i}" data-step="-1" aria-label="შემცირება">−</button>
          <span>${it.qty}</span>
          <button type="button" data-i="${i}" data-step="1" aria-label="გაზრდა">+</button>
        </div>
        <div class="line__price">${p != null ? `${p * it.qty} ${SHOP.currency}` : ""}</div>
        <button type="button" class="line__remove" data-remove="${i}" aria-label="წაშლა">×</button>
        <div class="line__frames" role="group" aria-label="აირჩიე ჩარჩოს ფერი">
          <p>აირჩიე ჩარჩო</p>
          ${Object.entries(SHOP.frames).map(([key, f]) => `
          <button type="button" class="frame-card" data-i="${i}" data-frame="${key}" aria-pressed="${key === it.frame}">
            <img src="${src(n, key)}" alt="${esc(title)} — ${esc(f.label)}">
            <span>${esc(f.label)}${f.price ? ` <b>+${f.price} ${SHOP.currency}</b>` : ""}</span>
          </button>`).join("")}
        </div>
      </li>`;
    }).join("");
    const count = items.reduce((s, i) => s + i.qty, 0);
    document.getElementById("cart-count").textContent = count;
    const t = totals(items);
    document.getElementById("cart-subtotal").textContent = `${t.subtotal} ${SHOP.currency}`;
    document.getElementById("cart-area").textContent = t.area.label;
    document.getElementById("cart-shipping").textContent = `${t.shipping} ${SHOP.currency}`;
    totalEl.textContent = `${t.total} ${SHOP.currency}`;
  };

  // posters subtotal + courier fee for the selected destination type
  const area = () => SHOP.shipping[form.area.value] || SHOP.shipping.city;
  const totals = items => {
    const subtotal = items.reduce((s, i) => s + priceOf(i.size, i.frame) * i.qty, 0);
    const shipping = area().price;
    return { subtotal, shipping, total: subtotal + shipping, area: area() };
  };

  // destination picker: city list or municipality list (+ village name), fee follows the choice
  const placeSel = document.getElementById("f-place");
  const villageField = document.getElementById("village-field");
  const villageInput = document.getElementById("f-village");
  const fillPlaces = () => {
    const village = form.area.value === "village";
    document.getElementById("f-place-label").textContent = village ? "მუნიციპალიტეტი *" : "ქალაქი *";
    placeSel.innerHTML = village
      ? `<option value="" disabled selected>აირჩიე მუნიციპალიტეტი</option>` +
        Object.entries(MUNICIPALITIES).map(([region, list]) =>
          `<optgroup label="${esc(region)}">${list.map(m => `<option>${esc(m)}</option>`).join("")}</optgroup>`).join("")
      : CITIES.map(c => `<option>${esc(c)}</option>`).join("");
    villageField.hidden = !village;
    villageInput.required = village;
    if (!village) villageInput.value = "";
  };
  const placeText = fd => form.area.value === "village"
    ? `${fd.get("village")} (მუნიციპალიტეტი: ${fd.get("place")})`
    : fd.get("place");
  fillPlaces();
  form.addEventListener("change", e => {
    if (e.target.name !== "area") return;
    fillPlaces();
    render();
  });

  listEl.addEventListener("click", e => {
    let items = Cart.read();
    const step = e.target.closest("[data-step]");
    const rm = e.target.closest("[data-remove]");
    const dot = e.target.closest("[data-frame]");
    if (step) {
      const it = items[+step.dataset.i];
      it.qty = Math.max(1, Math.min(99, it.qty + +step.dataset.step));
    } else if (dot) {
      items[+dot.dataset.i].frame = dot.dataset.frame;
      items = Cart.merge(items);
    }
    else if (rm) items.splice(+rm.dataset.remove, 1);
    else return;
    Cart.write(items);
    cartRoot.classList.add("is-updating"); // no entrance animation when only a choice changed
    render();
    if (dot) listEl.querySelector(`[data-i="${dot.dataset.i}"][data-frame="${dot.dataset.frame}"]`)?.focus({ preventScroll: true });
  });
  listEl.addEventListener("change", e => {
    if (e.target.dataset.field !== "size") return;
    const items = Cart.read();
    items[+e.target.dataset.i].size = e.target.value;
    Cart.write(Cart.merge(items));
    cartRoot.classList.add("is-updating");
    render();
  });

  const orderText = items => items.map((it, k) => {
    const [n, , title] = byId(it.id);
    const p = priceOf(it.size, it.frame);
    return `${k + 1}. ${title} (${code(n)}) — ${it.size}, ${frameLabel(it.frame)} × ${it.qty}${p != null ? ` = ${p * it.qty} ${SHOP.currency}` : ""}`;
  }).join("\n");

  // text fields must hold more than spaces; the phone needs a real number
  const checkField = el => {
    const v = el.value.trim();
    let msg = "";
    if (el.required && !v) msg = "შეავსე ეს ველი";
    else if (el.name === "phone" && (!/^[+\d\s()-]+$/.test(v) || !/^\d{9,15}$/.test(v.replace(/\D/g, "")))) msg = "შეიყვანე სწორი ტელეფონის ნომერი, მაგ.: 555 12 34 56";
    el.setCustomValidity(msg);
  };
  const textFields = [...form.querySelectorAll("input[name]:not([type=radio]):not([type=hidden]):not(.hp)")];
  form.addEventListener("input", e => textFields.includes(e.target) && checkField(e.target));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const items = Cart.read();
    if (!items.length) return render();
    textFields.forEach(checkField);
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    if (fd.get("_honey")) return;

    // everything is fixed here, so edits made while sending cannot change the order
    const orderNo = newOrderNo();
    const sum = totals(items);
    const place = placeText(fd);
    const payload = {
      _subject: `🛒 ახალი შეკვეთა ${orderNo} — ${fd.get("name")} (${items.reduce((s, i) => s + i.qty, 0)} პოსტერი)`,
      "შეკვეთის №": orderNo,
      "სახელი": fd.get("name"),
      "ტელეფონი": fd.get("phone"),
      "ელ-ფოსტა": fd.get("email"),
      "დასახლება": place,
      "მისამართი": fd.get("address"),
      "მიწოდება": fd.get("delivery"),
      "შეკვეთა": orderText(items),
      "პოსტერები": `${sum.subtotal} ${SHOP.currency}`,
      "საკურიერო": `${sum.shipping} ${SHOP.currency} (${sum.area.label})`,
      "ჯამი": `${sum.total} ${SHOP.currency}`,
      "კომენტარი": fd.get("comment") || "—",
    };
    payload.email = fd.get("email"); // lets the shop hit "Reply" to answer the customer

    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.classList.add("loading");
    statusEl.className = "form-status"; statusEl.textContent = "იგზავნება…";
    try {
      const { _subject, ...fields } = payload;
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: SHOP.web3formsKey, subject: _subject, from_name: "livlivi", ...fields }),
        signal: AbortSignal.timeout?.(30000), // never leave the customer on an endless spinner
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || res.status);
      // snapshot the order so the customer can see it later on "ჩემი შეკვეთები"
      Orders.add({
        no: orderNo,
        date: new Date().toISOString(),
        items: items.map(it => ({ id: it.id, title: byId(it.id)[2], size: it.size, frame: it.frame, qty: it.qty, price: priceOf(it.size, it.frame) })),
        subtotal: sum.subtotal,
        shipping: sum.shipping,
        area: sum.area.label,
        total: sum.total,
        name: fd.get("name"), phone: fd.get("phone"), email: fd.get("email"),
        city: place, address: fd.get("address"), delivery: fd.get("delivery"),
        comment: fd.get("comment") || "",
      });
      Cart.write([]);
      cartRoot.classList.add("is-done");
      document.getElementById("done-name").textContent = fd.get("name");
      document.getElementById("done-no").textContent = orderNo;
      scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      // fallback: open the customer's mail app with the order pre-filled
      const body = Object.entries(payload).filter(([k]) => !k.startsWith("_")).map(([k, v]) => `${k}: ${v}`).join("\n");
      const mailto = `mailto:${SHOP.email}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
      statusEl.className = "form-status is-error";
      statusEl.innerHTML = `ვერ გაიგზავნა. სცადეთ თავიდან, <a href="${mailto}">გამოგვიგზავნეთ მეილით</a> ან დაგვირეკეთ: <a href="tel:+995591919071">591 91 90 71</a>`;
    } finally {
      btn.disabled = false; btn.classList.remove("loading");
    }
  });

  // keep the list right when the cart changed in another tab or the page came back via "Back"
  const refresh = () => { if (!cartRoot.classList.contains("is-done")) render(); };
  addEventListener("storage", e => e.key === Cart.key && refresh());
  addEventListener("pageshow", e => e.persisted && refresh());

  render();
}

/* ---------------- my orders page ---------------- */
const ordersRoot = document.getElementById("orders");
if (ordersRoot) {
  const orders = Orders.read();
  ordersRoot.classList.toggle("is-empty", orders.length === 0);
  document.getElementById("orders-list").innerHTML = orders.map((o, k) => `
    <details class="order reveal"${k === 0 ? " open" : ""}>
      <summary>
        <div class="order__thumbs">${o.items.slice(0, 3).map(it => `<img src="${src(it.id, it.frame)}" alt="">`).join("")}</div>
        <div class="order__head">
          <strong>${esc(o.no)}</strong>
          <span>${fmtDate(o.date)}</span>
        </div>
        <span class="order__badge">გაგზავნილია</span>
        <span class="order__total">${o.total} ${SHOP.currency}</span>
        <span class="order__chev" aria-hidden="true"></span>
      </summary>
      <div class="order__body">
        <ul class="order__items">
          ${o.items.map(it => `
            <li>
              <img src="${src(it.id, it.frame)}" alt="">
              <div><b>${esc(it.title)}</b><small>${code(it.id)} · ${esc(it.size)}${it.frame ? ` · ${esc(frameLabel(it.frame))}` : ""}</small></div>
              <span>× ${it.qty}</span>
              <strong>${it.price * it.qty} ${SHOP.currency}</strong>
            </li>`).join("")}
        </ul>
        ${o.shipping != null ? `
        <div class="cart-sum"><span>საკურიერო · ${esc(o.area)}</span><span>${o.shipping} ${SHOP.currency}</span></div>
        <div class="cart-sum cart-sum--total"><span>ჯამი</span><strong>${o.total} ${SHOP.currency}</strong></div>` : ""}
        <dl class="order__info">
          <div><dt>სახელი</dt><dd>${esc(o.name)}</dd></div>
          <div><dt>ტელეფონი</dt><dd>${esc(o.phone)}</dd></div>
          <div><dt>ელ-ფოსტა</dt><dd>${esc(o.email)}</dd></div>
          <div><dt>მისამართი</dt><dd>${esc(o.city)}, ${esc(o.address)}</dd></div>
          <div><dt>მიღება</dt><dd>${esc(o.delivery)}</dd></div>
          ${o.comment ? `<div><dt>კომენტარი</dt><dd>${esc(o.comment)}</dd></div>` : ""}
        </dl>
        <div class="order__actions">
          <button type="button" class="btn btn--dark" data-reorder="${k}">ხელახლა შეკვეთა</button>
          <a class="btn btn--ghost" href="tel:+995591919071">კითხვა შეკვეთაზე</a>
        </div>
      </div>
    </details>`).join("");
  observeReveal(ordersRoot);
  // name, phone and address stay in this browser, so shared devices need a way to erase them
  document.getElementById("orders-clear").addEventListener("click", () => {
    if (!confirm("წაიშალოს შეკვეთების ისტორია ამ მოწყობილობიდან? უკვე გაგზავნილი შეკვეთები არ გაუქმდება.")) return;
    try { localStorage.removeItem(Orders.key); } catch {}
    location.reload();
  });
  ordersRoot.addEventListener("click", e => {
    const b = e.target.closest("[data-reorder]");
    if (!b) return;
    orders[+b.dataset.reorder].items.forEach(it => byId(it.id) && Cart.add(it.id, it.size, it.qty, it.frame));
    location.href = "cart.html";
  });
}
