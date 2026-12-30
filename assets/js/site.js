(() => {
  "use strict";
  const D = window.FARAH, root = document.documentElement, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, phone = matchMedia("(max-width: 560px)"), ar = () => root.lang === "ar", L = (e, a) => (ar() ? a : e), tx = (p) => p[ar() ? 1 : 0];
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const link = (h, c, x) => { const a = el("a", c, x); a.href = h; if (h[0] === "h") { a.target = "_blank"; a.rel = "noopener"; } return a; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const wa = (m) => "https://wa.me/" + D.wa + "?text=" + encodeURIComponent(m), store = (k, v, s) => { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) {} };
  const byId = (i) => D.listings.find((l) => l.id === i), area = (i) => D.areas.find((a) => a.id === i), up = (i) => (i ? [i, ...up(area(i).in)] : []), within = (l, i) => up(l.area).includes(i), num = (n) => Math.round(n).toLocaleString("en-US"), iso = (s) => "\u2066" + s + "\u2069", usd = (n) => iso("$" + num(n));
  const sqm = (n) => num(n) + " " + L("sqm", "م²"), price = (l) => usd(l.price) + (l.deal !== "rent" ? "" : l.per === "year" ? L(" a year", " بالسنة") : L(" a month", " بالشهر")), cost = (l) => (l.per === "year" ? l.price / 12 : l.price);
  const n2 = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n < 11 ? n + " " + few : n + " " + many), homes = (n) => (ar() ? n2(n, "بيت واحد", "بيتين", "بيوت", "بيت") : n + (n === 1 ? " home" : " homes")), beds = (n) => (ar() ? n2(n, "غرفة نوم", "غرفتين نوم", "غرف نوم", "غرفة نوم") : n + (n === 1 ? " bedroom" : " bedrooms"));
  const pics = (l) => Array.from({ length: l.pics }, (_, i) => l.id + "-" + (i + 1)), src = (p, s) => "assets/img/" + p + (s ? "-s" : "") + ".webp";
  const img = (p, small, eager) => { const m = el("img"); m.src = src(p, small); m.alt = ""; m.loading = eager ? "eager" : "lazy"; return m; };
  const HELLO = () => L("Hello FAI Real Estate, I'd like to ask about your properties.", "مرحبا، بدي أسأل عن العقارات عندكم.");

  /* language */
  function staticText() {
    $$("[data-ar]").forEach((n) => { if (n._en == null) n._en = n.textContent; n.textContent = ar() ? n.dataset.ar : n._en; });
    const b = $("[data-lang]"); b.textContent = ar() ? "English" : "عربي"; b.lang = ar() ? "en" : "ar"; b.setAttribute("aria-label", ar() ? "Switch to English" : "التبديل إلى العربية");
    $$("[data-hello]").forEach((a) => (a.href = wa(HELLO()))); $("#priv").href = wa(L("Hello FAI Real Estate, I'm looking for: ", "مرحبا، عم دوّر على: "));
  }
  $("[data-lang]").addEventListener("click", () => { const y = scrollY; root.lang = ar() ? "en" : "ar"; root.dir = ar() ? "rtl" : "ltr"; store("farah-lang", root.lang); renderAll(); route(true); scrollTo({ top: y, behavior: "instant" }); });

  /* saved */
  let saved = new Set(); try { saved = new Set(JSON.parse(localStorage.getItem("farah-saved") || "[]").filter(byId)); } catch (e) {}
  // A home with pics: 0 shows a branded panel until its photos arrive.
  const cover = (l, small) => { if (l.pics) return img(l.id + "-1", small); const d = el("span", "nopic"); d.innerHTML = '<svg aria-hidden="true"><use href="#mark"/></svg>'; d.append(el("b", "", L("Photos on request", "الصور عند الطلب"))); return d; };
  const heart = (l) => { const b = el("button", "heart"); b.type = "button"; b.dataset.heart = l.id; b.innerHTML = $(".saved svg").outerHTML; return b; };
  function syncSaved() { $("#savedN").textContent = saved.size; $(".saved").classList.toggle("has", saved.size > 0); $$("[data-heart]").forEach((b) => { const on = saved.has(b.dataset.heart); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", L("Save: ", "احفظ: ") + tx(byId(b.dataset.heart).t)); }); }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-heart]"); if (!b) return; const i = b.dataset.heart; saved.has(i) ? saved.delete(i) : saved.add(i); store("farah-saved", JSON.stringify([...saved])); syncSaved(); if (view === "properties") results(); });

  /* cards */
  const deal = (l) => (l.deal === "rent" ? L("For rent", "للإيجار") : L("For sale", "للبيع"));
  function meta(l) { const p = el("p", "meta"); p.append(el("span", "deal", deal(l)), L(", ", "، ") + [tx(l.place), l.sqm && sqm(l.sqm), l.beds && beds(l.beds)].filter(Boolean).join(L(", ", "، "))); return p; }
  function card(l) { const c = el("article", "card"), a = link("#p/" + l.id), p = el("div", "pic"); p.append(cover(l, 1)); a.append(p, el("h3", "", tx(l.t)), el("p", "price", price(l)), meta(l)); c.append(a, heart(l)); return c; }

  /* home */
  const ICON = ["M6 40h36M10 40V22l14-11 14 11v18M20 40V28h8v12", "M25 24a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM25 24h17v7M35 24v5", "M8 26 24 10h14v14L22 40ZM32 16h.1", "M6 40h36M11 34V24M21 34V18M31 34v-9M41 34V12M10 16l11-7 10 7L42 6"];
  let slideT; function home() {
    const all = D.listings, buy = all.filter((l) => l.deal === "buy").length;
    const sl = $("#slides"), sw = D.slides.map((x) => { const k = x.lastIndexOf("-"); return [byId(x.slice(0, k)), x.slice(k + 1)]; }).filter(([l]) => l).map(([l, n], i) => { const a = link("#p/" + l.id, i ? "" : "on"), s = el("span"); s.append(el("strong", "", tx(l.t)), tx(l.place)); a.append(img(l.id + "-" + n, 0, 1), s); return a; }); sl.replaceChildren(...sw); clearInterval(slideT); let at = 0; if (!still && sw.length > 1) slideT = setInterval(() => { if (document.hidden) return; sw[at].classList.remove("on"); at = (at + 1) % sw.length; sw[at].classList.add("on"); }, 5500);
    const few = all.length < 4, lead = ((Math.min(all.length, 12) - 1) % 3) + 1, top3 = all.filter((l) => l.pics).slice(0, lead), places = D.areas.filter((r) => r.pic && all.some((l) => within(l, r.id))); $("#nums").hidden = few; $("#projects").hidden = !D.projects.length; $$('a[href="#projects"]').forEach((a) => (a.hidden = !D.projects.length)); $("#areas").hidden = places.length < 2; $("#homes .more").hidden = few; $("#homesH").textContent = all.length === 1 ? L("Our latest home", "أحدث بيت عنا") : L("Selected homes", "بيوت مختارة");
    $("#nums").replaceChildren(...[[buy, L("homes to buy", "بيوت للبيع")], [all.length - buy, L("homes and offices to rent", "بيوت ومكاتب للإيجار")], [D.projects.length, L("new projects", "مشاريع جديدة")], [D.areas.filter((r) => r.pic).length - 1, L("main areas, and beyond", "مناطق أساسية، وأبعد")]].filter(([n]) => n).map(([n, t]) => { const d = el("div"); d.append(el("strong", "", n), el("span", "", t)); return d; }));
    $("#serv").replaceChildren(...[["#buy", L("Buy a home", "اشترِ بيت"), L("Apartments, villas and houses, with the photos and facts you need first.", "شقق وفلل وبيوت، مع الصور والمعلومات اللي بدّك ياها."), L("See homes to buy", "شوف بيوت للبيع")], buy < all.length ? ["#rent", L("Rent a home", "استأجر بيت"), L("Homes and offices, with the photos, the rent and the terms up front.", "بيوت ومكاتب، مع الصور والإيجار والشروط من الأول."), L("See homes to rent", "شوف بيوت للإيجار")] : [wa(L("Hello FAI Real Estate, I'm looking for a home to rent. Area and budget: ", "مرحبا، عم دوّر على بيت للإيجار. المنطقة والميزانية: ")), L("Rent a home", "استأجر بيت"), L("Tell us the area and your budget, and we'll look for it.", "خبّرنا المنطقة والميزانية، ومندوّرلك."), L("Ask on WhatsApp", "اسأل عالواتساب")], ["#sell", L("Sell or rent out", "بيع أو أجّر"), L("Tell us what you own. We'll come back to you about the price and the next step.", "خبّرنا شو عندك، ومنرجعلك بالسعر والخطوة الجاية."), L("List your property", "اعرض عقارك")], ["#invest", L("Invest", "استثمر"), L("Work out what a home would earn before you commit to it.", "احسب شو بيرجّع البيت قبل ما تقرّر."), L("Work out the return", "احسب المردود")]].map(([h, t, s, c], i) => { const a = link(h); a.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${ICON[i]}"/></svg>`; a.append(el("h3", "", t), el("p", "", s), el("b", "", c)); return a; }));
    $("#lead").replaceChildren(...top3.map((l) => { const x = el("article", "feat"), a = link("#p/" + l.id), d = el("div"); d.append(el("i", "", price(l)), el("h3", "", tx(l.t)), el("p", "", [tx(l.place), l.sqm && sqm(l.sqm), l.beds && beds(l.beds)].filter(Boolean).join(L(", ", "، ")))); a.append(img(l.id + "-1"), d); x.append(a, heart(l)); return x; }));
    $("#latest").replaceChildren(...all.filter((l) => !top3.includes(l)).slice(0, 12 - top3.length).map(card));
    $("#projList").replaceChildren(...D.projects.map((p) => { const x = el("article", "pj"), b = el("button", "pj-p"), c = el("div"), list = pics(p); b.type = "button"; b.append(img(list[0]), el("span", "", list.length + L(" photos", " صور"))); b.setAttribute("aria-label", tx(p.n) + L(", photos", "، صور")); b.onclick = () => zoom(list, 0);
      const t = el("table", "units"); t.innerHTML = `<thead class="vh"><tr><th>${L("Type", "النوع")}</th><th>${L("Size", "المساحة")}</th><th>${L("Price", "السعر")}</th><th>${L("Left", "المتبقي")}</th></tr></thead><tbody>${p.u.map((u) => `<tr><td>${esc(tx(u[0]))}</td><td>${sqm(u[1])}</td><td>${usd(u[2])}</td><td>${u[3]} ${L("left", "متبقي")}</td></tr>`).join("")}</tbody>`;
      c.append(el("h3", "", tx(p.n)), el("p", "", tx(p.place) + ". " + tx(p.when) + "."), el("p", "", tx(p.s)), t, link(wa(L(`Hello FAI Real Estate, please send me the plans and prices of ${p.n[0]}.`, `مرحبا، ابعتولي مخططات وأسعار ${p.n[1]}.`)), "btn", L("Ask for the plans", "اطلب المخططات"))); x.append(b, c); return x; }));
    $("#areaList").replaceChildren(...places.map((r) => { const a = link("#in/" + r.id, "c4"), p = el("div", "pic"); p.append(img(r.pic, 1)); a.append(p, el("h3", "", tx(r.n)), el("span", "", homes(all.filter((x) => within(x, r.id)).length))); return a; }));
    $("#ways").replaceChildren(...[...D.team.map(([n, w]) => ["https://wa.me/" + n.replace(/\D/g, "") + "?text=" + encodeURIComponent(HELLO()), n, tx(w)]), ["https://instagram.com/" + D.instagram, "@" + D.instagram, L("Instagram", "إنستغرام")]].map(([u, n, w]) => { const li = el("li"), q = link(u), b = el("bdi", "", n); b.dir = "ltr"; q.append(b, " · " + w); li.append(q); return li; }));
  }

  /* search */
  const F = { deal: "", area: "", type: "", max: "", sort: "", q: "", saved: false }; let tab = "buy";
  const opts = (o, v) => o.map(([k, t]) => `<option value="${k}"${String(v) === String(k) ? " selected" : ""}>${esc(t)}</option>`).join("");
  const areaOpts = (v) => opts([["", L("All areas", "كل المناطق")]], v) + D.areas.filter((r) => !r.in).map((r) => {
    const kids = D.areas.filter((a) => a.in && up(a.id).includes(r.id)), name = (a) => (a.in === r.id ? "" : tx(area(a.in).n) + L(", ", "، ")) + tx(a.n);
    return kids.length ? `<optgroup label="${esc(tx(r.n))}">${opts([[r.id, L("All of ", "كل ") + tx(r.n)], ...kids.map((a) => [a.id, name(a)])], v)}</optgroup>` : opts([[r.id, tx(r.n)]], v);
  }).join("");
  const pick = (k, d, v) => (k === "area" ? areaOpts(v) : opts(O[k](d), v));
  const BUD = { buy: [500000, 1000000, 2000000, 3000000], rent: [1000, 1500, 3000, 5000, 7000] };
  const O = { deal: () => [["", L("Buy or rent", "شراء أو إيجار")], ["buy", L("Buy", "شراء")], ["rent", L("Rent", "إيجار")]], type: () => [["", L("All types", "كل الأنواع")], ...Object.entries(D.types).map(([k, t]) => [k, tx(t)])], max: (d) => [["", L("Any budget", "أي ميزانية")], ...(BUD[d] || []).map((b) => [b, L("Up to ", "لحد ") + usd(b) + (d === "rent" ? L(" a month", " بالشهر") : "")])], sort: () => [["", L("Newest first", "الأحدث أولًا")], ["low", L("Lowest price", "الأقل سعرًا")], ["high", L("Highest price", "الأعلى سعرًا")], ["big", L("Largest", "الأكبر مساحة")]] };
  const NAME = () => ({ deal: L("Buy or rent", "شراء أو إيجار"), area: L("Area", "المنطقة"), type: L("Property type", "نوع العقار"), max: L("Budget", "الميزانية"), sort: L("Sort", "الترتيب") });
  const hit = (l, f) => (!f.q || found(l, f.q)) && (f.saved ? saved.has(l.id) : (!f.deal || l.deal === f.deal) && (!f.area || within(l, f.area)) && (!f.type || l.type === f.type) && (!f.max || cost(l) <= +f.max));
  /* search by words: every place, price, detail and description, in English and Arabic, forgiving small typos */
  const SAME = { flat: "apartment", lift: "elevator", garage: "parking", ac: "conditioning" }, COUNT = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
  const SKIP = new Set("a an the in at on of for with and or to near by i want need looking home house property from is me my show all ب في مع من على عال او و بدي بيت بيوت عقار".split(" "));
  const plain = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640\u2066-\u2069\u200e\u200f]/g, "").replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/(\d)[,.](?=\d{3}(?!\d))/g, "$1").replace(/(\d+(?:\.\d+)?)\s*(million|مليون)|\b(\d{1,2}(?:\.\d+)?)m\b(?!2)/g, (_, a, b, c) => Math.round((a || c) * 1e6)).replace(/(\d+(?:\.\d+)?)\s*(?:k\b|الف)/g, (_, n) => Math.round(n * 1e3)).replace(/wi-?\s?fi/g, "wifi").replace(/un-?\s?furnished/g, "unfurnished").replace(/(غير|مش) مفروش/g, "غيرمفروش");
  const words = (s) => plain(s).match(/[a-z]+|[\u0621-\u064a]+|\d+(?:\.\d+)?/g) || [];
  const stem = (w) => (/^[a-z]{4,}s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : /[\u0621-\u064a]{3,}ه$/.test(w) ? w.slice(0, -1) : w), bare = (w) => w.replace(/^(وال|بال|عال|ال|لل)(?=.{3})/, "").replace(/^[وبل](?=.{4})/, "");
  const parks = (l) => { const p = l.f.find((x) => x[0][0] === "Parking"); return p ? +(p[1][0].match(/\d+/) || [1])[0] : 0; };
  const TWIN = [["maid", "helper"], ["مسبح", "مسابح"], ["موقف", "مواقف", "موقفين", "كاراج"], ["صالون", "صالونات", "صالونين"], ["بلكون", "شرفه"], ["جنينه", "حديقه"], ["patio", "باسيو"]];
  const bag = new Map(D.listings.map((l) => {
    const no = l.f.filter((x) => x[1][0] === "No").map((x) => x[0][0]), txt = [l.t, l.place, l.s, D.types[l.type], ...up(l.area).map((i) => area(i).n), ...l.f.filter((x) => x[1][0] !== "No").flat()].flat();
    txt.push(l.price, l.sqm || "", l.deal === "rent" ? "rent rental lease monthly إيجار للإيجار استئجار أجار شهري" : "sale buy sell purchase بيع للبيع شراء", l.beds ? beds(l.beds) + " bedroom غرفة نوم" : "", no.includes("Furnished") ? "unfurnished غير مفروشة" : "");
    return [l.id, new Set(words(txt.join(" ")).flatMap((w) => [w, stem(w), bare(w), ...(TWIN.find((g) => g.includes(w) || g.includes(bare(w))) || [])]))];
  }));
  const typo = (a, b) => { let r = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] !== b[j - 1])); r = n; } return r[b.length]; };
  const asks = (q) => {
    const t = []; let s = " " + plain(q).replace(/[a-z]+/g, (w) => COUNT[w] || w) + " "; const take = (re, f) => (s = s.replace(re, (...m) => { t.push(f(+m[1])); return " "; }));
    take(/(?:under|below|less than|up to|max|maximum|تحت|اقل من|لحد|لغايه)\s*\$?\s*(\d+)\s*\$?/g, (n) => (l) => cost(l) <= n); take(/(?:over|above|more than|at least|min|minimum|فوق|اكتر من|اكثر من)\s*\$?\s*(\d+)\s*\$?/g, (n) => (l) => cost(l) >= n);
    take(/(\d+)\s*(?:-\s*)?(?:bed ?rooms?|beds?|br|غرف نوم|غرفه نوم|غرف|غرفه)(?![a-z\u0621-\u064a])/g, (n) => (l) => l.beds === n); take(/(\d+)\s*(?:bath ?rooms?|baths?|حمامات|حمام)(?![a-z\u0621-\u064a])/g, (n) => (l) => l.baths === n);
    take(/(\d+)\s*(?:parking ?(?:spaces?|spots?|lots?)?|car ?parks?|cars?|مواقف|موقف)(?![a-z\u0621-\u064a])/g, (n) => (l) => parks(l) === n); take(/(\d+)\s*(?:sqm|sq ?m|m2|m²|meters?|metres?|m|متر|م)(?![a-z\u0621-\u064a])/g, (n) => (l) => l.sqm && Math.abs(l.sqm - n) <= n * .1);
    for (const w of words(s)) {
      if (SKIP.has(w) || SKIP.has(stem(w))) continue; const k = stem(SAME[w] || w), ks = [k, stem(bare(w))], has = (l) => { const b = bag.get(l.id); return /^\d/.test(k) ? b.has(k) : [...b].some((x) => ks.some((y) => x.startsWith(y))); };
      if (D.listings.some(has) || /^\d/.test(k) || k.length < 4) { t.push(has); continue; }
      const far = k.length > 6 ? 2 : 1; t.push((l) => [...bag.get(l.id)].some((x) => x.length > 3 && typo(k, x) <= far));
    }
    return t;
  };
  let asked = ["", []]; const found = (l, q) => { if (asked[0] !== q) asked = [q, asks(q)]; return asked[1].every((f) => f(l)); };
  const qHome = $("#qHome"), qAll = $("#qAll"), hint = () => { [qHome, qAll].forEach((f) => { f.q.placeholder = phone.matches ? L("Area, price, jacuzzi...", "منطقة، سعر، جاكوزي، دوبلكس...") : L("Search anything: an area, a price, jacuzzi, sea view, duplex...", "ابحث عن أي شي: منطقة، سعر، جاكوزي، إطلالة بحر، دوبلكس..."); f.q.setAttribute("aria-label", L("Search homes", "ابحث بالبيوت")); }); };
  qHome.addEventListener("submit", (e) => { e.preventDefault(); const q = qHome.q.value.trim(); clear(); qHome.q.value = ""; qHome.q.blur(); go(q ? "find/" + encodeURIComponent(q) : "properties"); });
  qAll.addEventListener("submit", (e) => { e.preventDefault(); qAll.q.blur(); });
  qAll.addEventListener("input", () => { F.q = qAll.q.value; const q = F.q.trim(); history.replaceState(null, "", q ? "#find/" + encodeURIComponent(q) : "#properties"); results(); });
  const find = $("#find");
  function findUI() {
    const old = Object.fromEntries(new FormData(find)); tab = old.goal || tab;
    find.innerHTML = `<label>${L("I'd like to", "بدّي")}<select name="goal">${opts([["buy", L("Buy a home", "اشتري بيت")], ["rent", L("Rent a home", "استأجر بيت")], ["sell", L("Sell or rent out", "بيع أو أجّر")]], tab)}</select></label>` + ["area", "max"].map((k) => `<label>${NAME()[k]}<select name="${k}">${pick(k, tab, old[k] || "")}</select></label>`).join("") + '<button class="btn" type="submit"></button>'; findN();
  }
  const cur = () => { const v = Object.fromEntries(new FormData(find)); return { deal: v.goal, area: v.area, type: "", max: v.max }; };
  function findN() { const n = D.listings.filter((l) => hit(l, cur())).length; $(".btn", find).textContent = tab === "sell" ? L("Tell us", "خبّرنا") : n ? L("Show ", "شوف ") + homes(n) : L("Nothing yet, ask us", "ما في شي بعد، اسألنا"); }
  find.addEventListener("change", (e) => { if (e.target.name === "goal") { tab = e.target.value; find.elements.max.value = ""; findUI(); find.elements.goal.focus(); } else findN(); }); find.addEventListener("submit", (e) => { e.preventDefault(); if (tab === "sell") return go("sell"); Object.assign(F, cur(), { q: "", saved: false }); go("properties"); });
  function results() {
    hint(); if (qAll.q.value !== F.q) qAll.q.value = F.q; const q = F.q.trim();
    $("#propsH").textContent = F.saved ? L("Your saved homes", "بيوتك المحفوظة") : (F.deal === "rent" ? L("Homes to rent", "بيوت للإيجار") : F.deal === "buy" ? L("Homes to buy", "بيوت للبيع") : L("All homes", "كل البيوت")) + (F.area ? L(" in ", " ب") + tx(area(F.area).n) : "") + (q ? L(": ", ": ") + q : "");
    const r = D.listings.filter((l) => hit(l, F)); if (F.sort) r.sort({ low: (a, b) => cost(a) - cost(b), high: (a, b) => cost(b) - cost(a), big: (a, b) => (b.sqm || 0) - (a.sqm || 0) }[F.sort]); $("#count").textContent = r.length ? homes(r.length) : "";
    const box = $("#filters"); box.innerHTML = ["deal", "area", "type", "max", "sort"].filter((k) => k !== "max" || F.deal).map((k) => `<select data-f="${k}" aria-label="${NAME()[k]}">${pick(k, F.deal, F[k])}</select>`).join(""); const sv = el("button", "", L("Saved", "المحفوظة") + " (" + saved.size + ")"); sv.type = "button"; sv.setAttribute("aria-pressed", F.saved); sv.onclick = () => { F.saved = !F.saved; results(); }; box.append(sv);
    $$("select", box).forEach((s) => (s.onchange = () => { const k = s.dataset.f; F[k] = s.value; if (k === "deal") F.max = ""; if (k !== "sort") F.saved = false; results(); $(`[data-f=${k}]`).focus(); }));
    const g = $("#results"); g.replaceChildren(...r.map(card)); if (!r.length) { const e = el("div", "empty"), b = F.saved ? link("#properties", "btn", L("See all homes", "شوف كل البيوت")) : link(wa(q ? L("Hello FAI Real Estate, I'm looking for: ", "مرحبا، عم دوّر على: ") + q : L("Hello FAI Real Estate, I'm looking for a home.", "مرحبا، عم دوّر على بيت.")), "btn", L("Tell us on WhatsApp", "خبّرنا عالواتساب")); if (F.saved) b.onclick = () => clear(); const more = link("#properties", "more", L("See all homes", "شوف كل البيوت")); more.onclick = () => clear(); e.append(el("p", "", F.saved && !q ? L("Tap the heart on a home to keep it here.", "اضغط القلب على أي بيت ليبقى هون.") : L("Nothing matches yet. Tell us what you want and we'll look for it.", "ما في شي مطابق بعد. خبّرنا شو بدّك ومندوّرلك عليه.")), b); if (!F.saved) e.append(more); g.append(e); } syncSaved();
  }
  const clear = (o) => Object.assign(F, { deal: "", area: "", type: "", max: "", q: "", saved: false }, o);

  /* one home */
  function listing(l) {
    const s = el("section", "band"), w = el("div", "wrap"), h = el("div", "p-head"), hl = el("div"), list = pics(l); hl.append(el("h1", "", tx(l.t)), el("p", "p-place", tx(l.place))); h.append(hl, heart(l)); w.append(link("#" + l.deal, "more", l.deal === "rent" ? L("Homes to rent", "بيوت للإيجار") : L("Homes to buy", "بيوت للبيع")), h);
    const askMsg = l.pics ? L(`Hello FAI Real Estate, I'd like to know more about: ${l.t[0]}, ${l.place[0]}.`, `مرحبا، بدي أعرف أكتر عن: ${l.t[1]}، ${l.place[1]}.`) : L(`Hello FAI Real Estate, can you send me photos of: ${l.t[0]}, ${l.place[0]}?`, `مرحبا، فيكن تبعتولي صور: ${l.t[1]}، ${l.place[1]}؟`); const g = l.pics ? el("div", "gal n" + Math.min(5, l.pics)) : link(wa(askMsg), "noph"); if (!l.pics) g.append(cover(l)); list.forEach((p, i) => { const b = el("button"); b.type = "button"; b.setAttribute("aria-label", L("Photo ", "صورة ") + (i + 1)); b.append(img(p, i, i < 3)); if (i === 4 && l.pics > 5) b.append(el("span", "", "+" + (l.pics - 5))); b.onclick = () => zoom(list, i); g.append(b); }); w.append(g);
    const two = el("div", "p-two"), t = el("div"), act = el("div", "acts"), vb = el("button", "btn", L("Book a viewing", "احجز زيارة")); vb.type = "button"; vb.onclick = () => visit(l); act.append(vb, link(wa(askMsg), "btn line", l.pics ? L("Ask on WhatsApp", "اسأل عالواتساب") : L("Ask for photos on WhatsApp", "اطلب الصور عالواتساب"))); t.append(el("p", "p-s", tx(l.s)), act); if (l.deal === "buy") { const c = link("#invest", "more", L("What would it earn as a rental?", "شو بيرجّع إذا تأجّر؟")); c.onclick = () => { calcV.p = l.price; calc(); }; t.append(c); }
    const f = el("div", "facts"), dl = el("dl"), row = (a, b) => { const d = el("div"); d.append(el("dt", "", a), el("dd", "", b)); dl.append(d); }; f.append(el("p", "", deal(l)), el("p", "f-price", price(l)), dl); row(L("Type", "النوع"), tx(D.types[l.type])); if (l.sqm) row(L("Size", "المساحة"), sqm(l.sqm)); if (l.beds) row(L("Bedrooms", "غرف النوم"), l.beds); if (l.baths) row(L("Bathrooms", "الحمّامات"), l.baths); l.f.forEach(([a, b]) => row(tx(a), tx(b))); if (l.deal === "buy") row(L("Price per sqm", "سعر المتر"), usd(l.price / l.sqm)); two.append(t, f); w.append(two);
    const near = (x) => up(l.area).filter((i) => within(x, i)).length, sim = D.listings.filter((x) => x !== l).sort((a, b) => (b.deal === l.deal) - (a.deal === l.deal) || near(b) - near(a) || Math.abs(cost(a) - cost(l)) - Math.abs(cost(b) - cost(l))).slice(0, 3), sg = el("div", "grid"); sg.append(...sim.map(card)); if (sim.length) w.append(el("h2", "p-sim", L("You may also like", "ممكن يعجبك كمان")), sg); s.append(w); $("#view-listing").replaceChildren(s); syncSaved();
  }
  function zoom(list, i) {
    const d = el("dialog", "lb"), im = el("img"), bar = el("div", "lb-bar"), n = el("span"), to = (k) => { i = (k + list.length) % list.length; im.src = src(list[i]); n.textContent = i + 1 + " / " + list.length; }, mk = (t, l, f) => { const b = el("button", "", t); b.type = "button"; b.setAttribute("aria-label", l); b.onclick = f; return b; }; im.alt = "";
    bar.append(mk(L("‹", "›"), L("Previous photo", "الصورة السابقة"), () => to(i - 1)), n, mk(L("›", "‹"), L("Next photo", "الصورة التالية"), () => to(i + 1)), mk(L("Close", "إغلاق"), L("Close", "إغلاق"), () => d.close())); d.append(im, bar); document.body.append(d); to(i); d.showModal(); d.onclose = () => d.remove(); d.onkeydown = (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) to(i + (ar() ? -k : k)); };
    let x0 = null; d.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true }); d.addEventListener("touchend", (e) => { const m = e.changedTouches[0].clientX - x0; if (Math.abs(m) > 45) to(i + (m < 0 ? 1 : -1) * (ar() ? -1 : 1)); });
  }

  /* return calculator */
  const calcV = { p: (D.listings.find((l) => l.deal === "buy") || {}).price || 0, r: 0, c: 0 };
  function calc() {
    const f = $("#calc"); f.innerHTML = `<div class="three"><label>${L("Price, $", "السعر، $")}<input name="p" inputmode="numeric" dir="ltr"></label><label>${L("Rent a month, $", "الإيجار بالشهر، $")}<input name="r" inputmode="numeric" dir="ltr"></label><label>${L("Costs a year, $", "المصاريف بالسنة، $")}<input name="c" inputmode="numeric" dir="ltr"></label></div>`; Object.keys(calcV).forEach((k) => (f.elements[k].value = num(calcV[k])));
    const out = () => { const { p, r, c } = calcV, net = r * 12 - c, o = $("#calcOut"); if (!(p > 0 && r > 0)) { o.replaceChildren(el("p", "small", L("Add the price and the monthly rent to see the return.", "حط السعر والإيجار الشهري لتشوف المردود."))); return; } o.replaceChildren(...[[L("Net return a year", "المردود الصافي بالسنة"), iso(((net / p) * 100).toFixed(1) + "%")], [L("Left after costs, a year", "الباقي بعد المصاريف بالسنة"), iso((net < 0 ? "-$" : "$") + num(Math.abs(net)))], [L("Years to earn the price back", "سنين لترجّع حقها"), net > 0 ? (p / net).toFixed(1) : L("Never", "ما بترجع")]].map(([a, b]) => { const d = el("div"); d.append(el("span", "", a), el("b", "", b)); return d; }), el("p", "small", L("A simple estimate from your own numbers. It leaves out taxes, empty months and price changes.", "تقدير بسيط من أرقامك. ما بيحسب الضرايب ولا الأشهر الفاضية ولا تغيّر الأسعار."))); };
    f.oninput = (e) => { const i = e.target, v = +i.value.replace(/\D/g, ""); calcV[i.name] = v; i.value = v ? num(v) : ""; out(); }; f.onsubmit = (e) => e.preventDefault(); out();
  }

  /* forms */
  const chips = (nm, list, on) => `<div class="chips">${list.map((t, i) => `<label><input type="radio" name="${nm}" value="${esc(t)}"${i === on ? " checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
  const person = () => `<div class="two"><label>${L("Your name", "اسمك")}<input name="who" autocomplete="name"></label><label>${L("Phone number", "رقم الهاتف")}<input name="tel" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><p class="err" role="alert" hidden></p>`;
  function send(f, build) {
    f.onsubmit = (e) => { e.preventDefault(); const x = f.elements, bad = [["who", L("your name", "اسمك"), !x.who.value.trim()], ["tel", L("your phone number", "رقم هاتفك"), x.tel.value.replace(/\D/g, "").length < 7]].filter(([k, , no]) => (x[k].setAttribute("aria-invalid", no), no)), er = $(".err", f); er.hidden = !bad.length; if (bad.length) { er.textContent = L("Please add ", "بعد ناقص ") + bad.map((b) => b[1]).join(L(" and ", " و")) + "."; x[bad[0][0]].focus(); return; }
      open(wa(build(x).filter((r) => !Array.isArray(r) || r[1]).map((r) => (Array.isArray(r) ? r[0] + ": " + r[1] : r)).join("\n")), "_blank", "noopener"); };
  }
  const GO = () => `<button class="btn" type="submit">${L("Open the message in WhatsApp", "افتح الرسالة عالواتساب")}</button>`;
  function ownForm() {
    const f = $("#own"), keep = Object.fromEntries(new FormData(f)); f.innerHTML = `<fieldset><legend>${L("What would you like to do?", "شو بدّك تعمل؟")}</legend>${chips("aim", [L("Sell", "بيع"), L("Rent out", "تأجير"), L("Not sure yet", "بعدني محتار")], 0)}</fieldset><fieldset><legend>${L("What is it?", "شو العقار؟")}</legend>${chips("kind", Object.values(D.types).map(tx), 1)}</fieldset><div class="two"><label>${L("Area", "المنطقة")}<input name="where"></label><label>${L("Size in sqm", "المساحة بالمتر")}<input name="size" inputmode="numeric"></label></div>${person()}${GO()}`;
    ["where", "size", "who", "tel"].forEach((k) => (f.elements[k].value = keep[k] || "")); send(f, (x) => [L("Hello FAI Real Estate, I own a property and I'd like your help.", "مرحبا، عندي عقار وبدي مساعدتكم."), "", [L("I want to", "بدي"), x.aim.value], [L("Property", "العقار"), x.kind.value], [L("Area", "المنطقة"), x.where.value.trim()], [L("Size", "المساحة"), x.size.value.trim() && x.size.value.trim() + " " + L("sqm", "م²")], [L("Name", "الاسم"), x.who.value.trim()], [L("Phone", "الهاتف"), x.tel.value.trim()]]);
  }
  const sheet = $("#sheet");
  function visit(l) {
    const f = $("#visit"); f.innerHTML = `<div class="sh-h"><h2>${L("Book a viewing", "احجز زيارة")}</h2><button type="button" class="x" aria-label="${L("Close", "إغلاق")}">×</button></div><p>${esc(tx(l.t))}</p><fieldset><legend>${L("How would you like to see it?", "كيف بتحب تشوفه؟")}</legend>${chips("how", [L("In person", "زيارة"), L("Video call", "مكالمة فيديو")], 0)}</fieldset><fieldset><legend>${L("When suits you?", "إيمتى بيناسبك؟")}</legend>${chips("when", [L("Morning", "الصبح"), L("Afternoon", "بعد الضهر"), L("Weekend", "آخر الأسبوع")], 1)}</fieldset>${person()}${GO()}`;
    send(f, (x) => [L("Hello FAI Real Estate, I'd like to book a viewing.", "مرحبا، بدي احجز زيارة."), "", [L("Property", "العقار"), tx(l.t) + L(", ", "، ") + tx(l.place)], [L("Price", "السعر"), price(l).replace(/[\u2066\u2069]/g, "")], [L("How", "كيف"), x.how.value], [L("When", "إيمتى"), x.when.value], [L("Name", "الاسم"), x.who.value.trim()], [L("Phone", "الهاتف"), x.tel.value.trim()]]); $(".x", f).onclick = () => sheet.close(); sheet.showModal();
  }
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  /* pages */
  const nav = $("#nav"), burger = $(".burger"), shut = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }; let view = "home";
  const go = (h) => { if (location.hash === "#" + h) route(); else location.hash = h; };
  const show = (v) => { view = v; ["home", "properties", "listing"].forEach((n) => ($("#view-" + n).hidden = n !== v)); fab(); };
  function route(keep) {
    shut(); if (sheet.open) sheet.close(); let h = decodeURIComponent(location.hash.slice(1)); const top = () => keep || scrollTo({ top: 0, behavior: "instant" }), to = (i) => keep || requestAnimationFrame(() => $("#" + i).scrollIntoView({ behavior: still ? "auto" : "smooth" }));
    if (!keep) { if (h === "buy" || h === "rent") clear({ deal: h }); if (h.startsWith("in/") && area(h.slice(3))) clear({ area: h.slice(3) }); if (h === "saved") clear({ saved: true }); if (h === "search") clear(); if (h === "properties") F.q = ""; if (h.startsWith("find/")) F.q = h.slice(5); }
    const type = h === "search"; if (/^(buy|rent|saved|search|in\/.*|find\/[^]*)$/.test(h)) h = "properties"; const l = h.startsWith("p/") && byId(h.slice(2)); document.title = (l ? tx(l.t) + " | " : "") + L("FAI Real Estate | Luxury homes in Lebanon", "FAI Real Estate | عقارات فخمة بلبنان");
    if (l) { listing(l); show("listing"); return top(); } if (h === "properties") { show("properties"); results(); top(); if (type && !keep) qAll.q.focus({ preventScroll: true }); return; }
    if (h === "contact") return to("contact"); if (["sell", "invest", "projects", "areas", "homes"].includes(h)) { show("home"); return to(h); } show("home"); top();
  }
  addEventListener("hashchange", () => route()); document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href") === location.hash && !e.defaultPrevented) { e.preventDefault(); route(); } });
  burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open"))); addEventListener("keydown", (e) => { if (e.key === "Escape") shut(); });
  const fab = () => $(".fab").classList.toggle("off", (view === "home" && scrollY < innerHeight * .7) || (view === "listing" && phone.matches) || $("#contact").getBoundingClientRect().top < innerHeight * .8); addEventListener("scroll", fab, { passive: true });

  /* intro: the logo rises, the roofline draws, the name settles, the panel lifts */
  function intro() { const b = $("#intro"); if (!root.classList.contains("intro-on")) return b.remove(); store("farah-intro", 1, true); let over = false; const end = () => { if (over) return; over = true; root.classList.remove("intro-on"); b.remove(); }; b.addEventListener("animationend", (e) => { if (e.animationName === "lift") end(); }); b.addEventListener("click", () => b.classList.add("go")); setTimeout(end, 4600); }

  function renderAll() { staticText(); hint(); home(); findUI(); ownForm(); calc(); if (view === "properties") results(); syncSaved(); }
  if (!location.hash && "scrollRestoration" in history) history.scrollRestoration = "manual"; renderAll(); route(); intro(); fab();
})();
