{
const root = document.body.dataset.root || "";
const T = {
  fr: {
    skip: "Aller au contenu", menu: "Menu", close: "Fermer", prev: "Précédent", next: "Suivant",
    "nav.design": "Design", "nav.illustration": "Illustration", "nav.editorial-cartoons": "Dessins de presse",
    "nav.photography": "Photographie", "nav.studio": "Atelier", "nav.exhibitions": "Expositions",
    "nav.shop": "Boutique", "nav.about": "À propos", "nav.contact": "Contact",
    "nav.archive": "Archives", "nav.journal": "Journal", "nav.press": "Presse", "nav.licensing": "Licences",
    "desc.design": "Identités, affiches, livres et imprimés.",
    "desc.illustration": "Dessins conceptuels et humour visuel.",
    "desc.editorial-cartoons": "Archive indépendante de dessins publiés.",
    "desc.photography": "Séries documentaires, de rue et portraits.",
    "desc.studio": "Derrière le travail : croquis, processus, encre sur papier.",
    "desc.exhibitions": "Expositions personnelles, collectives et internationales.",
    "desc.shop": "Tirages et œuvres originales.",
    "desc.about": "Biographie, CV, prix et publications.",
    "desc.contact": "Commandes et collaborations.",
    "desc.archive": "Toutes les œuvres dans un seul index.",
    "desc.journal": "Actualités, notes et articles.",
    "desc.press": "Publications, entretiens et revue de presse.",
    "desc.licensing": "Licences d’images éditoriales et commerciales.",
    role: "Graphiste · Illustrateur · Dessinateur de presse",
    published: "Publié dans", commissions: "Commandes et collaborations",
    grid: "Grille", indexv: "Index", all: "Tout", works: "œuvres", soon_n: "bientôt",
    "empty.t": "Les œuvres sont en cours d’ajout.",
    "empty.p": "Cette section présentera ses œuvres au fil de leur publication. Elle est organisée en :",
    soon: "Cette page sera complétée au fil de la validation des contenus.",
    "shop.note": "La boutique est en préparation. Tirages, éditions et originaux seront proposés ici dès que l’impression et le paiement seront configurés. D’ici là, écrivez-moi pour toute œuvre.",
    "form.note": "Un formulaire avec pièces jointes sera ajouté une fois le service choisi. En attendant, écrivez directement.",
    cv: "Curriculum vitae", based: "Basé à", bio: "Biographie", awards: "Prix", exh: "Expositions",
    rights: "Tous droits réservés.", nf: "Cette page n’existe pas."
  },
  fa: {
    skip: "رفتن به محتوا", menu: "منو", close: "بستن", prev: "قبلی", next: "بعدی",
    "nav.design": "طراحی گرافیک", "nav.illustration": "تصویرگری", "nav.editorial-cartoons": "کارتون مطبوعاتی",
    "nav.photography": "عکاسی", "nav.studio": "استودیو", "nav.exhibitions": "نمایشگاه‌ها",
    "nav.shop": "فروشگاه", "nav.about": "درباره", "nav.contact": "تماس",
    "nav.archive": "آرشیو", "nav.journal": "یادداشت‌ها", "nav.press": "رسانه", "nav.licensing": "مجوز استفاده",
    "desc.design": "هویت بصری، پوستر، کتاب و طراحی چاپی.",
    "desc.illustration": "طراحی مفهومی و طنز تصویری.",
    "desc.editorial-cartoons": "آرشیو مستقل کارتون‌های منتشرشده.",
    "desc.photography": "مجموعه‌های مستند، خیابانی و پرتره.",
    "desc.studio": "پشت صحنهٔ کار: اتود، فرایند، مرکب روی کاغذ.",
    "desc.exhibitions": "نمایشگاه‌های انفرادی، گروهی و بین‌المللی.",
    "desc.shop": "چاپ‌ها و آثار اصل.",
    "desc.about": "زندگی‌نامه، رزومه، جوایز و انتشارات.",
    "desc.contact": "سفارش و همکاری.",
    "desc.archive": "همهٔ آثار در یک فهرست.",
    "desc.journal": "خبرها، یادداشت‌ها و مقاله‌ها.",
    "desc.press": "آثار منتشرشده، گفت‌وگوها و بازتاب رسانه‌ای.",
    "desc.licensing": "مجوز استفادهٔ مطبوعاتی و تجاری از تصاویر.",
    role: "طراح گرافیک · تصویرگر · کارتونیست",
    published: "منتشرشده در", commissions: "سفارش و همکاری",
    grid: "شبکه", indexv: "فهرست", all: "همه", works: "اثر", soon_n: "به‌زودی",
    "empty.t": "آثار در حال افزوده شدن‌اند.",
    "empty.p": "این بخش آثارش را هم‌زمان با انتشار نشان می‌دهد. دسته‌بندی‌ها:",
    soon: "این صفحه پس از تأیید محتوا تکمیل می‌شود.",
    "shop.note": "فروشگاه در حال آماده‌سازی است. چاپ‌ها، نسخه‌های محدود و آثار اصل پس از راه‌اندازی چاپ و پرداخت اینجا عرضه می‌شوند. تا آن زمان برای خرید هر اثر پیام بدهید.",
    "form.note": "فرم تماس با امکان پیوست بعد از انتخاب سرویس اضافه می‌شود. فعلاً مستقیم ایمیل بزنید.",
    cv: "رزومه", based: "محل زندگی", bio: "زندگی‌نامه", awards: "جوایز", exh: "سابقهٔ نمایشگاه",
    rights: "همهٔ حقوق محفوظ است.", nf: "این صفحه وجود ندارد."
  }
};
const EN = {all: "All", works: "works", soon_n: "soon"};
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang = store.get("lang") || (navigator.language || "en").slice(0,2);
if (!["en","fr","fa"].includes(lang)) lang = "en";
const t = k => (T[lang] && T[lang][k]) || EN[k] || null;
const pick = v => (v && typeof v === "object") ? (v[lang] || v.en || v.fr || v.fa || "") : (v || "");
const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));

const original = new Map();
document.querySelectorAll("[data-i18n]").forEach(el => original.set(el, el.textContent));

let site = null, works = [];

function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = (lang !== "en" && t(el.dataset.i18n)) || original.get(el); });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  fillSite(); renderCounts(); renderWorks();
}

function fillSite(){
  if (!site) return;
  document.querySelectorAll("[data-site]").forEach(el => {
    const k = el.dataset.site;
    if (k === "email") { if (site.email) { el.textContent = site.email; el.href = "mailto:" + site.email; } else el.hidden = true; }
    else if (k === "published_in") el.innerHTML = (site.published_in || []).map(x => `<li>${esc(x)}</li>`).join("");
    else if (k === "published_in_inline") el.textContent = (site.published_in || []).join(", ");
    else el.textContent = pick(site[k]);
  });
  document.querySelectorAll("[data-show-if]").forEach(el => { const v = site[el.dataset.showIf]; el.hidden = !(v && v.length); });
}

const live = () => works.filter(w => w.approved !== false && w.image);

function renderCounts(){
  document.querySelectorAll("[data-count]").forEach(el => {
    const n = live().filter(w => w.section === el.dataset.count).length;
    el.textContent = n ? `${n} ${t("works")}` : t("soon_n");
  });
}

let mode = "grid", cat = null, shown = [];
function renderWorks(){
  const box = document.getElementById("works"); if (!box) return;
  const sec = box.dataset.section;
  const list = live().filter(w => sec === "*" || w.section === sec).sort((a,b) => (b.year||0) - (a.year||0));
  const empty = document.getElementById("empty"), bar = document.querySelector(".toolbar");
  if (empty) empty.hidden = list.length > 0;
  if (bar) bar.hidden = list.length === 0;
  if (!list.length) { box.innerHTML = ""; return; }
  const cats = [...new Set(list.map(w => w.category).filter(Boolean))];
  const chips = document.querySelector(".chips");
  if (chips) chips.innerHTML = [null, ...cats].map(c => `<button type="button" data-cat="${esc(c ?? "")}" aria-pressed="${c === cat}">${esc(c ?? t("all"))}</button>`).join("");
  shown = list.filter(w => !cat || w.category === cat);
  box.innerHTML = mode === "grid"
    ? `<div class="grid">${shown.map((w,i) => `<figure><button type="button" data-i="${i}" aria-label="${esc(pick(w.title))}"><img src="${esc(root + w.image)}" ${w.width ? `width="${+w.width}" height="${+w.height}"` : ""} alt="${esc(pick(w.alt) || pick(w.title))}" loading="lazy" decoding="async"></button><figcaption><strong>${esc(pick(w.title))}</strong><span>${esc(w.year ?? "")}</span></figcaption></figure>`).join("")}</div>`
    : `<ol class="list">${shown.map((w,i) => `<li><a href="#" data-i="${i}">${esc(pick(w.title))}</a><span>${esc(w.category || "")}</span><span>${esc(w.year ?? "")}</span></li>`).join("")}</ol>`;
}

document.addEventListener("click", e => {
  const l = e.target.closest("[data-lang]"); if (l) { lang = l.dataset.lang; store.set("lang", lang); applyLang(); return; }
  const c = e.target.closest("[data-cat]"); if (c) { cat = c.dataset.cat || null; renderWorks(); return; }
  const m = e.target.closest("[data-mode]"); if (m) { mode = m.dataset.mode; document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b === m)); renderWorks(); return; }
  const w = e.target.closest("#works [data-i]"); if (w) { e.preventDefault(); openLb(+w.dataset.i); }
});

// mobile menu
const ov = document.getElementById("overlay"), burger = document.querySelector(".burger");
const setMenu = open => { if (!ov) return; open ? ov.setAttribute("data-open","") : ov.removeAttribute("data-open"); burger && burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; if (open) ov.querySelector(".close").focus(); };
burger && burger.addEventListener("click", () => setMenu(true));
ov && ov.querySelector(".close").addEventListener("click", () => setMenu(false));

// lightbox
const lb = document.getElementById("lb"); let cur = 0, lastFocus = null;
function showLb(){ const w = shown[cur]; if (!w) return;
  const img = document.getElementById("lb-img"); img.src = root + w.image; img.alt = pick(w.alt) || pick(w.title);
  document.getElementById("lb-title").textContent = pick(w.title);
  document.getElementById("lb-meta").textContent = [w.category, w.technique, w.year].filter(Boolean).join(" · ");
  document.getElementById("lb-count").textContent = `${cur + 1} / ${shown.length}`; }
function openLb(i){ cur = i; lastFocus = document.activeElement; lb.setAttribute("data-open",""); document.body.style.overflow = "hidden"; showLb(); document.getElementById("lb-close").focus(); }
function closeLb(){ lb.removeAttribute("data-open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
const step = d => { cur = (cur + d + shown.length) % shown.length; showLb(); };
if (lb) {
  document.getElementById("lb-close").addEventListener("click", closeLb);
  document.getElementById("lb-prev").addEventListener("click", () => step(lang === "fa" ? 1 : -1));
  document.getElementById("lb-next").addEventListener("click", () => step(lang === "fa" ? -1 : 1));
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
}
document.addEventListener("keydown", e => {
  if (lb && lb.hasAttribute("data-open")) { if (e.key === "Escape") closeLb(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); return; }
  if (e.key === "Escape" && ov && ov.hasAttribute("data-open")) setMenu(false);
});

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

Promise.all([
  fetch(root + "content/site.json").then(r => r.json()).catch(() => null),
  fetch(root + "content/works.json").then(r => r.json()).catch(() => ({items: []}))
]).then(([s, w]) => { site = s; works = (w && w.items) || []; applyLang(); });
applyLang();
}
