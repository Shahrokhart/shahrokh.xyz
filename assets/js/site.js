{
const root = document.body.dataset.root || "";
const L = {all: "All", works: "works", soon_n: "soon"};
const t = k => L[k];
const pick = v => (v && typeof v === "object") ? (v.en || "") : (v || "");
const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));


let site = null, works = [], catOrder = {};

function render(){ fillSite(); renderCounts(); renderWorks(); renderHome(); }

function renderHome(){
  const all = live();
  document.querySelectorAll("[data-tile]").forEach(el => {
    if (el.querySelector("img")) return;
    const sec = all.filter(w => w.section === el.dataset.tile);
    const w = sec.find(x => x.featured) || sec[0];
    if (w) el.insertAdjacentHTML("beforeend", `<img src="${esc(root + (w.thumb || w.image))}" alt="${esc(pick(w.alt) || pick(w.title))}" loading="lazy" decoding="async">`);
  });
  const hero = document.getElementById("hero"); if (!hero) return;
  const feat = all.filter(w => w.featured);
  hero.hidden = feat.length === 0; if (!feat.length) return;
  const box = document.getElementById("slides"), cap = document.getElementById("hero-cap");
  box.innerHTML = feat.map(w => `<div class="slide"><img src="${esc(root + w.image)}" alt="${esc(pick(w.alt) || pick(w.title))}"></div>`).join("");
  const idx = () => Math.round(box.scrollLeft / box.clientWidth);
  const label = () => { const w = feat[idx()]; cap.textContent = w ? [pick(w.title), w.year].filter(Boolean).join(", ") : ""; };
  const go = d => { const n = (idx() + d + feat.length) % feat.length; box.scrollTo({left: n * box.clientWidth}); };
  hero.querySelector(".hero-prev").onclick = () => go(-1);
  hero.querySelector(".hero-next").onclick = () => go(1);
  box.onscroll = label; label();
  hero.querySelectorAll("button").forEach(b => b.hidden = feat.length < 2);
}

// filter panel
const ftab = document.querySelector(".ftab"), fpanel = document.getElementById("fpanel");
const setF = open => { if (!fpanel) return; fpanel.hidden = !open; ftab.setAttribute("aria-expanded", open); if (open) fpanel.querySelector(".fclose").focus(); };
ftab && ftab.addEventListener("click", () => setF(true));
fpanel && fpanel.querySelector(".fclose").addEventListener("click", () => setF(false));

function fillSite(){
  if (!site) return;
  document.querySelectorAll("[data-site]").forEach(el => {
    const k = el.dataset.site;
    if (k === "email") { if (site.email) { el.textContent = site.email; el.href = "mailto:" + site.email; } else el.hidden = true; }
    else if (k === "published_in") el.innerHTML = (site.published_in || []).map(x => `<li>${esc(x)}</li>`).join("");
    else if (k === "portrait") { if (site.portrait) el.src = root + site.portrait; else el.closest("figure").hidden = true; }
    else if (k === "social") el.innerHTML = (site.social || []).filter(x => x.url).map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.platform)}<span> — ${esc(x.category)}</span></a></li>`).join("");
    else if (k === "published_in_inline") el.textContent = (site.published_in || []).join(", ");
    else el.textContent = pick(site[k]);
  });
  document.querySelectorAll("[data-show-if]").forEach(el => { const v = site[el.dataset.showIf]; el.hidden = !(v && v.length); });
}

const titleOf = w => pick(w.title) || "Untitled";
const live = (arc) => works.filter(w => w.approved !== false && (arc || !w.archived) && (w.image || w.video || w.youtube));

function renderCounts(){
  document.querySelectorAll("[data-count]").forEach(el => {
    const n = live().filter(w => w.section === el.dataset.count || (w.also || []).includes(el.dataset.count)).length;
    el.textContent = n ? `${n} ${t("works")}` : t("soon_n");
  });
}

let mode = "grid", cat = null, shown = [], catNotes = {};
function renderWorks(){
  const box = document.getElementById("works"); if (!box) return;
  const sec = box.dataset.section;
  const list = live(sec === "*").filter(w => sec === "*" || w.section === sec || (w.also || []).includes(sec)).sort((a,b) => (b.year||0) - (a.year||0));
  const empty = document.getElementById("empty"), bar = document.querySelector(".toolbar");
  if (empty) empty.hidden = list.length > 0;
  if (bar) bar.hidden = list.length === 0;
  if (!list.length) { box.innerHTML = ""; return; }
  const cats = [...new Set(list.map(w => w.category).filter(Boolean))];
  const chips = document.querySelector(".chips");
  if (chips) chips.innerHTML = [null, ...cats].map(c => `<button type="button" data-cat="${esc(c ?? "")}" aria-pressed="${c === cat}">${esc(c ?? t("all"))}</button>`).join("");
  // group by category, and within each group put works of the same orientation side by side
  const order = (catOrder[sec] || []).concat(cats.filter(c => !(catOrder[sec] || []).includes(c)));
  const spread = sec === "exhibitions";
  const orient = w => (w.width && w.height && w.width > w.height * 1.1) ? 1 : 0;
  const groups = order.filter(c => !cat || c === cat).map(c => ({c, items: list.filter(w => w.category === c).sort((a,b) => ((a.rank ?? 99) - (b.rank ?? 99)) || (spread ? 0 : orient(a) - orient(b)))})).filter(g => g.items.length);
  const loose = list.filter(w => !w.category && !cat);
  if (loose.length) groups.push({c: "", items: loose});
  shown = groups.flatMap(g => g.items).filter(w => !w.video && !w.youtube);
  let i = 0;
  const ytId = u => { const m = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };
    const ytList = u => { const m = String(u || "").match(/[?&]list=([\w-]+)/); return m ? m[1] : null; };
    const ytSrc = u => ytId(u) ? `https://www.youtube-nocookie.com/embed/${ytId(u)}` : (ytList(u) ? `https://www.youtube-nocookie.com/embed/videoseries?list=${ytList(u)}` : null);
    const fig = w => { if (w.youtube && ytSrc(w.youtube)) return `<figure class="wide vid yt"><div class="yt-frame"><iframe src="${ytSrc(w.youtube)}" title="${esc(pick(w.title) || "Video")}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>${pick(w.title) ? `<figcaption><strong>${esc(pick(w.title))}</strong><span>${esc(w.year ?? "")}</span></figcaption>` : ""}</figure>`; if (w.video) return `<figure class="${orient(w) ? "wide" : "tall"} vid"><video src="${esc(root + w.video)}" ${w.thumb ? `poster="${esc(root + w.thumb)}"` : ""} controls playsinline preload="metadata"></video>${pick(w.title) ? `<figcaption><strong>${esc(pick(w.title))}</strong><span>${esc(w.year ?? "")}</span></figcaption>` : ""}</figure>`; const k = i++; return `<figure class="${orient(w) ? "wide" : "tall"}"><button type="button" data-i="${k}" aria-label="${esc(titleOf(w))}"><img src="${esc(root + (w.thumb || w.image))}" ${w.width ? `width="${+w.width}" height="${+w.height}"` : ""} alt="${esc(pick(w.alt) || pick(w.title))}" loading="lazy" decoding="async"></button>${(pick(w.title) || w.year) ? `<figcaption><strong>${esc(pick(w.title))}</strong><span>${esc(w.year ?? "")}</span></figcaption>` : ""}</figure>`; };
  if (sec === "shop") {
    if (bar) bar.hidden = true;
    const items = list.filter(w => w.image).sort((a,b) => (a.shop_rank ?? 99) - (b.shop_rank ?? 99));
    shown = items;
    box.innerHTML = `<div class="prints">${items.map((w,k) => `<article class="print"><button type="button" class="wall" data-i="${k}" aria-label="${esc(titleOf(w))}"><span class="frame${orient(w) ? " land" : ""}"><img src="${esc(root + (w.thumb || w.image))}" alt="${esc(pick(w.alt) || titleOf(w))}" loading="lazy" decoding="async"></span></button><div class="pinfo"><h2>${esc(titleOf(w))}</h2><p>Archival giclée print</p><a class="preq" href="${root}contact/?inquiry=${encodeURIComponent("Artwork Purchase")}&work=${encodeURIComponent(titleOf(w))}">Request this print →</a></div></article>`).join("")}</div>`;
    return;
  }
  box.innerHTML = mode === "grid"
    ? groups.map(g => `<section class="group">${g.c && groups.length > 1 ? `<h2 class="grp">${esc(g.c)} <span>${g.items.length}</span></h2>` : ""}${(catNotes[sec] || {})[g.c] ? `<p class="grp-note">${esc(catNotes[sec][g.c])}</p>` : ""}<div class="grid${spread ? " spread n" + Math.min(g.items.length, 4) + (g.items.length > 3 ? " r" + ((g.items.length - 3) % 3) : "") + ((g.items.length - 1) % 2 ? " m1" : "") : ""}">${g.items.map(fig).join("")}</div></section>`).join("")
    : `<ol class="list">${shown.map((w,k) => `<li><a href="#" data-i="${k}">${esc(titleOf(w))}</a><span>${esc(w.category || "")}</span><span>${esc(w.year ?? "")}</span></li>`).join("")}</ol>`;
}

document.addEventListener("click", e => {
  const c = e.target.closest("[data-cat]"); if (c) { cat = c.dataset.cat || null; renderWorks(); return; }
  const m = e.target.closest("[data-mode]"); if (m) { mode = m.dataset.mode; document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b === m)); renderWorks(); return; }
  const w = e.target.closest("#works [data-i]"); if (w) { e.preventDefault(); openLb(+w.dataset.i); }
});

// menu
const ov = document.getElementById("overlay"), burger = document.querySelector(".burger");
const setMenu = open => { if (!ov) return; open ? ov.setAttribute("data-open","") : ov.removeAttribute("data-open"); burger && burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; if (open) ov.querySelector(".close").focus(); };
burger && burger.addEventListener("click", () => setMenu(true));
ov && ov.querySelector(".close").addEventListener("click", () => setMenu(false));

// lightbox
const lb = document.getElementById("lb"); let cur = 0, lastFocus = null;
function showLb(){ const w = shown[cur]; if (!w) return;
  const img = document.getElementById("lb-img"); img.src = root + w.image; img.alt = pick(w.alt) || pick(w.title);
  document.getElementById("lb-title").textContent = pick(w.title);
  document.getElementById("lb-meta").textContent = [w.category, w.technique, w.year].filter(Boolean).join(" · "); const ld=document.getElementById("lb-desc"); if (ld) ld.textContent = pick(w.description);
  document.getElementById("lb-count").textContent = `${cur + 1} / ${shown.length}`; }
function openLb(i){ cur = i; lastFocus = document.activeElement; lb.setAttribute("data-open",""); document.body.style.overflow = "hidden"; showLb(); document.getElementById("lb-close").focus(); }
function closeLb(){ lb.removeAttribute("data-open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
const step = d => { cur = (cur + d + shown.length) % shown.length; showLb(); };
if (lb) {
  document.getElementById("lb-close").addEventListener("click", closeLb);
  document.getElementById("lb-prev").addEventListener("click", () => step(-1));
  document.getElementById("lb-next").addEventListener("click", () => step(1));
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
}
document.addEventListener("keydown", e => {
  if (lb && lb.hasAttribute("data-open")) { if (e.key === "Escape") closeLb(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); return; }
  if (e.key === "Escape" && ov && ov.hasAttribute("data-open")) setMenu(false);
  if (e.key === "Escape" && fpanel && !fpanel.hidden) setF(false);
});

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

Promise.all([
  fetch(root + "content/site.json").then(r => r.json()).catch(() => null),
  fetch(root + "content/works.json").then(r => r.json()).catch(() => ({items: []}))
]).then(([s, w]) => { site = s; works = (w && w.items) || []; catOrder = (w && w.category_order) || {}; catNotes = (w && w.category_notes) || {}; render(); });
// visit statistics: count each artwork opened and each outbound click
document.addEventListener("click", e => {
  const gc = window.goatcounter; if (!gc || !gc.count) return;
  const w = e.target.closest("#works [data-i]"); if (w && typeof shown !== "undefined" && shown[+w.dataset.i]) { const x = shown[+w.dataset.i]; gc.count({path: "view/" + x.section + "/" + x.id, title: titleOf(x), event: true}); }
  const a = e.target.closest("a[href^='http']"); if (a && !a.href.startsWith(location.origin)) gc.count({path: "out/" + a.hostname, title: a.textContent.trim().slice(0, 60), event: true});
});
}
// language: English by default, French for French browsers or on request
(() => {
  let lang = "en";
  try { lang = localStorage.getItem("lang") || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en"); } catch (e) {}
  const btn = document.querySelector(".lang");
  if (btn) { btn.textContent = lang === "fr" ? "EN" : "FR"; btn.addEventListener("click", () => { try { localStorage.setItem("lang", lang === "fr" ? "en" : "fr"); } catch (e) {} location.reload(); }); }
  if (lang !== "fr" || !window.FR) return;
  document.documentElement.lang = "fr";
  const FR = window.FR;
  const tr = node => {
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) {
      if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue;
      const k = n.nodeValue.replace(/\s+/g, " ").trim();
      if (k && FR[k]) n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), FR[k]);
    }
    (node.querySelectorAll ? node.querySelectorAll("[aria-label],[placeholder],[title]") : []).forEach(el => ["aria-label","placeholder","title"].forEach(a => { const v = el.getAttribute(a); if (v && FR[v.trim()]) el.setAttribute(a, FR[v.trim()]); }));
  };
  const t0 = document.title.trim(); if (FR[t0]) document.title = FR[t0];
  tr(document.body);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(x => { if (x.nodeType === 1) tr(x); else if (x.nodeType === 3 && x.parentNode) tr(x.parentNode); }))).observe(document.body, {childList: true, subtree: true});
})();
// contact form: thank-you note after sending
(() => { const s = document.getElementById("sent"); if (s && /[?&]sent=1/.test(location.search)) { s.hidden = false; s.scrollIntoView({block: "center"}); } })();
// contact form: prefill from a shop link
(() => { const f = document.getElementById("cform"); if (!f) return; const q = new URLSearchParams(location.search); const inq = q.get("inquiry"), work = q.get("work"); if (inq) { const sel = f.querySelector("select[name=inquiry]"); sel.value = inq; } if (work) { const t = f.querySelector("textarea[name=message]"); if (!t.value) t.value = document.documentElement.lang === "fr" ? `Je souhaiterais un tirage de « ${work} ». Format et encadrement envisagés : ` : `I would like a print of "${work}". Size and framing I have in mind: `; } })();
