// Сайт BrawlLegends. Контент — в data.js, здесь только логика и разметка.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const view = $("#view");
const BL = window.BL;
const SITE = BL.site;

/* =====================  Иконки  ===================== */
const I = {
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  swords: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 17.5 21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2"/>',
  sword: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  fish: '<path d="M3 12c3-5 9-6 13-3l5-3-1 6 1 6-5-3c-4 3-10 2-13-3z"/><circle cx="8" cy="11" r="1"/>',
  gift: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/>',
  gem: '<path d="M6 3h12l3 6-9 12L3 9zM3 9h18M9 3l3 18M15 3l-3 18"/>',
  skull: '<path d="M12 3a8 8 0 0 0-8 8c0 3 2 5 3 6v3h10v-3c1-1 3-3 3-6a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/>',
  safe: '<rect x="3" y="4" width="18" height="15" rx="2"/><circle cx="12" cy="11.5" r="3.5"/><path d="M12 8v1M12 14v1M5 19v2M19 19v2"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
  download: '<path d="M12 3v12M6 10l6 6 6-6M4 20h16"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  warn: '<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6M20 4v14h-6"/>',
  tree: '<path d="M12 21v-6M12 15l-6-5M12 15l6-5M6 10V6M18 10V6M12 15V9"/><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="7" r="2"/>',
  key: '<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M17 5l3 3M14 8l2 2"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9 9.5h4.5a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H15"/>',
  gravi: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-20 12 12)"/>',
  drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  column: '<path d="M4 6h16M5 6l1-3h12l1 3M7 6v12M12 6v12M17 6v12M4 21h16M5 18h14"/>',
  rune: '<path d="M8 3v18M8 7l8-4M8 12l8 4"/>',
  ankh: '<circle cx="12" cy="6.5" r="3.5"/><path d="M12 10v11M6 13h12"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 12h18M10 12v3h4v-3M8 7V5h8v2"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2h18v-2a2 2 0 0 0 0-4 2 2 0 0 0 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};
/* Все иконки — текстуры из ресурспака сервера. TX_V меняем при замене картинок, чтобы браузер взял новые. */
const TX_V = 3;
const txUrl = (n) => `tx/${n}.png?v=${TX_V}`;
const tx = (n, cls = "", alt = "") => n === "logo_big" || n === "logo_small"
  ? `<img class="tx vec ${cls}" src="logo.svg" alt="${alt}" loading="lazy" draggable="false">`
  : `<img class="tx ${cls}" src="${txUrl(n)}" alt="${alt}" loading="lazy" draggable="false">`;
/* Плашки привилегий и ролей — те же картинки, что в чате и табе сервера. */
const tagImg = (file, name, cls = "") => `<img class="stag ${cls}" src="${txUrl(file)}" alt="${esc(name)}" data-tip="${esc(name)}" draggable="false">`;
const RANK_TAGS = ["rare", "superrare", "epic", "mythic", "legendary", "chromatic", "ulegendary", "aid"];
const rtag = (r, cls = "") => RANK_TAGS.includes(r.id) ? tagImg("rk_" + r.id, r.name, cls) : `<span class="rtag ${cls}" style="--rc:${r.color}">${esc(r.name)}</span>`;
/* Привилегия и VIP рядом с ником: только вид, прав не даёт. */
const rankTags = (a, empty = false) => { const r = a?.rank && BL.ranks.find((x) => x.id === a.rank); return (r ? tagImg("rk_" + r.id, r.name) : empty && !a?.role && !a?.vip ? tagImg("rl_player", "Бравлер") : "") + (a?.vip ? tagImg("rk_vip", "VIP") : ""); };
/* Значки по смыслу берём с сервера; стрелки, крестики и «скопировать» остаются простыми линиями. */
const IC_TX = { shield: "arm_10", bolt: "ic_powerpoint", crown: "ic_m_pin_crown", safe: "ic_mode_hh", case: "ic_m_pin_case", user: "g_basics", gem: "ic_mode_gg", sparkle: "ic_s_stardrop", warn: "g_quests", info: "g_mystery", coin: "goldcoin", route: "g_pin", tree: "g_pin", book: "ic_u_guide", sword: "ic_m_pin_sword", swords: "ic_mode_vb", star: "ic_mode_bo", heart: "ic_v_heart", check: "check", key: "box_small", target: "ic_mode_hz", gift: "ic_s_stardrop" };
const ic = (n, cls = "") => IC_TX[n] ? `<img class="i ${cls}" src="${txUrl(IC_TX[n])}" alt="" draggable="false">` : `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ""}</svg>`;

/* =====================  Утилиты  ===================== */
let token = load("token");
let me = null;
let serversCache = null;
const ROLES = { owner: "Создатель", tadmin: "Тех. админ", curator: "Куратор", admin: "Админ", stbuilder: "Ст. билдер", builder: "Билдер", stmoder: "Ст. модератор", moder: "Модератор", sthelper: "Ст. хелпер", helper: "Хелпер" };
const ROLE_ICON = { owner: "♛", tadmin: "⚙", curator: "◆", admin: "★", stbuilder: "⚒", builder: "⚒", stmoder: "✦", moder: "✦", sthelper: "✚", helper: "✚" };
const roleBadge = (r, cls = "") => r && ROLES[r] ? tagImg("rl_" + r, ROLES[r], cls) : "";
const isStaffAdmin = () => me && ["owner", "tadmin", "curator", "admin"].includes(me.role);

function load(k) { try { return localStorage.getItem(k); } catch { return null; } }
function save(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }
function loadJson(k, d) { try { return JSON.parse(load(k)) ?? d; } catch { return d; } }
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function toast(t, icon = "check") {
  const el = $("#toast"); el.innerHTML = `${ic(icon)}<span>${esc(t)}</span>`; el.hidden = false;
  el.classList.remove("in"); void el.offsetWidth; el.classList.add("in");
  clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 2600);
}
function head(uuid, size = 26) { return `https://mc-heads.net/avatar/${uuid}/${size}`; }
function mcStrip(s) { return String(s || "").replace(/§(#[0-9a-f]{6}|[0-9a-fk-or])/gi, ""); }
const roman = (n) => ["", "I", "II", "III", "IV", "V"][n] || n;
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; };

async function copyText(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg || "Скопировано: " + text, "copy"); }
  catch { toast(text, "info"); }
}
function copyIp(ev) {
  copyText(SITE.ip, "IP скопирован: " + SITE.ip);
  if (ev) burst(ev.clientX, ev.clientY);
}
window.copyIp = copyIp;

// Пиксельные искры при копировании IP
function burst(x, y) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#ffc93c", "#2f8bff", "#ff4d5e", "#4cd964", "#a259ff", "#fff"];
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("i"); p.className = "spark";
    const a = (Math.PI * 2 * i) / 16 + Math.random() * 0.4, d = 40 + Math.random() * 50;
    p.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
    document.body.appendChild(p); setTimeout(() => p.remove(), 700);
  }
}

// На GitHub Pages API живёт на отдельном сервере (SITE.api), на самом хабе — по относительному адресу.
const API = /github\.io$/.test(location.hostname) && SITE.api ? SITE.api.replace(/\/$/, "") : "";
async function api(path, { method = "GET", body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const r = await fetch(`${API}/api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  let data = null;
  try { data = await r.json(); } catch {}
  if (!r.ok) {
    if (r.status === 401 && token && !path.startsWith("/auth/")) { token = null; me = null; save("token", null); renderNav(); }
    throw new Error(data?.error || `Ошибка ${r.status}`);
  }
  return data;
}
async function servers() {
  if (serversCache && Date.now() - serversCache.t < 15000) return serversCache.v;
  try { const v = await api("/servers"); serversCache = { t: Date.now(), v }; return v; } catch { return []; }
}

/* =====================  Модель дерева  ===================== */
// Узлы: trunk (1–4), hub (5), city (6+), god. У каждого узла: id, type, tier, parents.
const TREE = (() => {
  const nodes = {}; const edges = [];
  const add = (n) => (nodes[n.id] = n);
  BL.trunk.forEach((t, i) => {
    add({ ...t, type: "trunk", id: "t" + t.tier });
    if (i) edges.push(["t" + (t.tier - 1), "t" + t.tier, "main"]);
  });
  BL.hubs.forEach((h) => {
    add({ ...h, type: "hub", tier: 5, id: h.id });
    edges.push(["t4", h.id, "main"]);
    h.branches.forEach((b) => {
      let prev = h.id;
      b.cities.forEach((c, i) => {
        const id = `${b.id}${i}`;
        add({ ...c, type: "city", id, tier: 6 + i, level: i + 1, hub: h, branch: b });
        edges.push([prev, id, "main"]); prev = id;
      });
      const n = b.cities.length;
      [["weak", 6 + n], ["strong", 7 + n]].forEach(([side, tier]) => {
        const gid = b[side]; const g = BL.gods[gid];
        add({ ...g, type: "god", id: gid, side, tier, hub: h, branch: b, prot: side === "weak" ? 35 : 40,
          rival: b[side === "weak" ? "strong" : "weak"] });
        edges.push([prev, gid, side]);
      });
    });
  });
  const parent = {}; edges.forEach(([a, b]) => (parent[b] = a));
  const pathTo = (id) => { const p = []; while (id) { p.unshift(id); id = parent[id]; } return p; };
  const children = (id) => edges.filter((e) => e[0] === id).map((e) => e[1]);
  return { nodes, edges, parent, pathTo, children };
})();
const godIds = Object.keys(BL.gods);
const cityCount = BL.trunk.length + BL.hubs.length + BL.hubs.reduce((s, h) => s + h.branches.reduce((a, b) => a + b.cities.length, 0), 0);
const setCount = (() => {
  let n = BL.trunk.reduce((s, t) => s + t.sets.length, 0) + BL.hubs.length * 2;
  BL.hubs.forEach((h) => h.branches.forEach((b) => b.cities.forEach((c) => (n += c.sets.filter(Boolean).length))));
  return n + godIds.length;
})();

// клавиши: ЛКМ/ПКМ рисуем текстурами мыши из ресурспака
function kbdHtml(x) { return x === "ЛКМ" ? `<kbd class="mouse">${tx("lmb")}ЛКМ</kbd>` : x === "ПКМ" ? `<kbd class="mouse">${tx("rmb")}ПКМ</kbd>` : `<kbd>${esc(x)}</kbd>`; }
function stars(s) { return `<span class="stars" aria-label="редкость">${[...String(s)].map((c) => c === "⯪" ? `<i class="half">★</i>` : `<i>${esc(c)}</i>`).join("")}</span>`; }
function prot(v, word = true) { return `<span class="prot" data-tip="Защита — уровень зачарования брони">${word ? "Защита " : ""}${esc(v)}</span>`; }
function panIcon(p) { const P = BL.pantheons[p]; return `<span class="pan" style="--pc:${P.color}" data-tip="${esc(P.name)}">${ic(P.icon)}</span>`; }
function godEmblem(id, size = "", plain = false) {
  const g = BL.gods[id]; const P = BL.pantheons[g.pan]; const n = TREE.nodes[id];
  const icon = !plain && window.BL_GOD_ITEMS?.[id]?.chest?.icon;
  if (icon) return `<span class="gslot ${size} ${n.side}" style="--pc:${P.color}" data-tipgod="${id}">${tx(icon, "gslot-i", g.name)}<i class="gslot-p">${ic(P.icon)}</i></span>`;
  return `<span class="emblem ${size} ${n.side}" style="--pc:${P.color}"><b>${esc(g.name[0])}</b>${ic(P.icon)}</span>`;
}
function setName(s) { return s ? esc(s) : `<span class="soon" data-tip="Сет ещё в работе">скоро</span>`; }

/* =====================  Детали узла (боковая панель)  ===================== */
function nodeDetail(id) {
  const n = TREE.nodes[id]; if (!n) return "";
  const path = TREE.pathTo(id).map((p) => TREE.nodes[p]);
  const crumbs = `<div class="crumbs">${path.map((p) => `<button data-node="${p.id}" class="${p.id === id ? "cur" : ""}">${esc(p.short || p.name)}</button>`).join('<span>›</span>')}</div>`;
  const next = TREE.children(id).map((c) => TREE.nodes[c]);
  const nextHtml = next.length ? `<div class="dl-h">Следующая ступень</div><div class="next">${next.map((c) =>
    `<button data-node="${c.id}" class="nx ${c.side || ""}">${c.type === "god" ? godEmblem(c.id, "xs") : `<i style="background:${(c.color || c.hub?.color || "#2f8bff")}"></i>`}<span>${esc(c.short || c.name)}</span>${ic("arrow")}</button>`).join("")}</div>` : "";

  let body = "";
  if (n.type === "trunk" || n.type === "hub") {
    body = `
      <div class="d-pic" style="background-image:url(media/${n.img}.jpg)"><span class="tier">Ступень ${n.tier}</span></div>
      <p>${esc(n.text)}</p>
      <div class="stats3"><div>${prot(n.prot, false)}<small>защита</small></div><div>${stars(n.stars)}<small>редкость</small></div><div><b>${n.sets.length}</b><small>${plural(n.sets.length, "сет", "сета", "сетов")}</small></div></div>
      <div class="dl-h">Сеты по порядку</div>
      <ol class="setlist">${n.sets.map((s, i) => `<li><span class="sw" style="--c:${n.color}"></span>${esc(s)} ${s.startsWith("Броня") ? "" : "броня"}${n.swords?.[i] ? `<em>${ic("sword")} меч ${n.swords[i]} урона</em>` : ""}</li>`).join("")}</ol>
      ${n.farm ? `<div class="callout">${ic("info")}<span>${esc(n.farm)}</span></div>` : ""}
      ${n.type === "hub" ? `<div class="dl-h">Ветки хаба</div>${n.branches.map((b) => `<div class="mini-branch"><b>${esc(b.name)}</b><span>${b.cities.map((c) => esc(c.short || c.name)).join(" → ")} → <i class="y">${esc(BL.gods[b.weak].name)}</i> / <i class="r">${esc(BL.gods[b.strong].name)}</i></span></div>`).join("")}` : ""}`;
  } else if (n.type === "city") {
    const wg = BL.gods[n.branch.weak], sg = BL.gods[n.branch.strong];
    body = `
      <div class="d-pic hubpic${n.img ? "" : " drawn"}" style="background-image:${cityBg(n, n.hub.color)};--hc:${n.hub.color}">${n.img ? "" : `<span class="d-soon">скриншот скоро</span>`}<span class="tier">Ступень ${n.tier}</span><span class="d-city">${esc(n.name)}</span></div>
      <p>${esc(n.text)}</p>
      <div class="stats3"><div><b>${roman(n.level)}</b><small>уровень эффекта</small></div><div><b>${n.tier}</b><small>ступень</small></div><div><b>${n.branch.cities.length}</b><small>${plural(n.branch.cities.length, "город", "города", "городов")} в ветке</small></div></div>
      <div class="dl-h">Два сета города</div>
      <div class="twosets">
        <div class="ts y"><span class="lbl">Левый сет → ${esc(wg.name)}</span><b>${setName(n.sets[0])}</b>${n.weapons?.[0] ? `<em>${ic("sword")}${esc(n.weapons[0])}</em>` : ""}</div>
        <div class="ts r"><span class="lbl">Правый сет → ${esc(sg.name)}</span><b>${setName(n.sets[1])}</b>${n.weapons?.[1] ? `<em>${ic("sword")}${esc(n.weapons[1])}</em>` : ""}</div>
      </div>
      <div class="callout">${ic("info")}<span>${esc(n.branch.name)}: эффект на этой ступени — уровень ${roman(n.level)}. Каждый следующий город ветки — тот же эффект, но сильнее.</span></div>`;
  } else {
    const P = BL.pantheons[n.pan];
    body = `
      <div class="god-hero${P.img ? " has-img" : ""}" style="--pc:${P.color}${P.img ? `;--pimg:url(media/${P.img}_thumb.jpg)` : ""}">${godEmblem(id, "xl")}<div><div class="pname">${esc(P.name)}</div><div class="gside ${n.side}">${n.side === "weak" ? "Жёлтый путь" : "Красный путь · сильнейший"}</div></div></div>
      <p>${esc(n.text)}</p>
      <div class="stats3"><div>${prot(n.prot, false)}<small>защита</small></div><div>${n.stars ? stars(n.stars) : `<b>${n.tier}</b>`}<small>${n.stars ? "редкость" : "ступень"}</small></div><div><b>IV</b><small>уровень эффекта</small></div></div>
      <div class="dl-h">Способности</div>
      <div class="abil"><div><span class="ab-ic">${tx(godItems(id)?.chest?.icon || "arm_10")}</span><div><b>${esc(n.armor)}</b><small>эффект брони</small></div></div>
        <div><span class="ab-ic">${ic("sword")}</span><div><b>${esc(n.sword)}</b><small>эффект меча${n.weapon ? " · " + esc(n.weapon) : ""}</small></div></div>
        <div><span class="ab-ic">${ic("bolt")}</span><div><b>Ульта</b><small><kbd>Shift</kbd> + ${kbdHtml("ПКМ")} мечом бога${n.throwable ? " · ПКМ — метнуть" : ""}</small></div></div></div>
      ${godSetHtml(id)}`;
  }
  const isGoal = load("goal") === id;
  return `<div class="dr-top">${crumbs}<button class="x" data-close aria-label="Закрыть">${ic("close")}</button></div>
    <h2 class="st dr-title">${esc(n.name)}</h2>
    ${body}
    ${nextHtml}
    ${n.type === "god" ? `<button class="btn ${isGoal ? "ghost" : ""} wide" data-goal="${id}">${ic("route")}${isGoal ? "Это моя цель ✓" : "Сделать целью — показать маршрут"}</button>` : ""}`;
}

function openDrawer(id) {
  const d = $("#drawer"); d.innerHTML = nodeDetail(id); d.dataset.cur = id;
  document.body.classList.add("drawer-open"); d.scrollTop = 0;
  $$(".tnode").forEach((el) => el.classList.toggle("sel", el.dataset.node === id));
}
function closeDrawer() { document.body.classList.remove("drawer-open"); $$(".tnode.sel").forEach((e) => e.classList.remove("sel")); }
document.addEventListener("click", (e) => {
  const nb = e.target.closest("[data-node]"); if (nb && !e.target.closest(".tree-scroll.dragging")) { openDrawer(nb.dataset.node); return; }
  if (e.target.closest("[data-close]") || e.target.id === "scrim") closeDrawer();
  const gb = e.target.closest("[data-goal]");
  if (gb) { setGoal(gb.dataset.goal); openDrawer(gb.dataset.goal); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

function setGoal(id) {
  save("goal", id); save("done", JSON.stringify({}));
  toast(`Цель: ${BL.gods[id].name}. Маршрут — на странице «Ветки»`, "route");
  if (location.hash.startsWith("#/tree")) pages.tree();
}

/* =====================  Шапка  ===================== */
async function logout() { try { await api("/auth/logout", { method: "POST" }); } catch {} token = null; me = null; save("token", null); renderNav(); go("#/"); }
const closeUme = () => { $(".ume.open")?.classList.remove("open"); $(".ume .chip-user")?.setAttribute("aria-expanded", "false"); };
document.addEventListener("click", (e) => { if (!e.target.closest(".ume") || e.target.closest(".ume-m a")) closeUme(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeUme(); });
function renderNav() {
  const right = $("#navRight");
  if (me) {
    const av = me.minecraft ? `<img src="${head(me.minecraft.uuid, 30)}" alt="">` : `<img src="logo.png" alt="">`;
    right.innerHTML = `<div class="ume"><button type="button" class="chip-user" aria-haspopup="true" aria-expanded="false">${av}<span>${esc(me.login)}</span><i class="chip-tags">${roleBadge(me.role)}${rankTags(me, true)}</i><svg class="ume-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="ume-m"><a href="#/cabinet">${tx("g_basics")}Кабинет</a>${isStaffAdmin() ? `<a href="#/admin">${tx("ic_m_pin_crown")}Админка</a>` : ""}<button type="button" data-logout>Выйти</button></div></div>`;
    const box = $(".ume", right), btn = $(".chip-user", box);
    btn.onclick = () => btn.setAttribute("aria-expanded", box.classList.toggle("open"));
    $("[data-logout]", box).onclick = logout;
  } else {
    right.innerHTML = `<a class="btn ghost sm" href="#/login">Войти</a><a class="btn sm" href="#/register">Регистрация</a>`;
  }
}

/* =====================  Полоса объявления (Админка → Сайт)  ===================== */
function siteBar(b) {
  $(".sitebar")?.remove();
  if (!b?.on || !b.text || (b.until && b.until * 1000 < Date.now()) || load("barHide") === String(b.id)) return;
  const el = document.createElement("div"); el.className = "sitebar " + (["event", "warn"].includes(b.kind) ? b.kind : "");
  el.innerHTML = `<span>${esc(b.text)}</span>${/^https?:\/\//.test(b.url || "") ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">Подробнее</a>` : ""}<button type="button" aria-label="Скрыть">×</button>`;
  $("button", el).onclick = () => { save("barHide", b.id); el.remove(); };
  document.querySelector("main").before(el);
}
api("/site").then((v) => siteBar(v.banner)).catch(() => {});

/* =====================  Соцсети  ===================== */
const SOCIAL_ICONS = {
  discord: '<path d="M8.5 7.2A13 13 0 0 1 12 6.7c1.2 0 2.4.2 3.5.5l.4-.8a15 15 0 0 1 3.6 1.1C21.3 10.1 22 13 21.8 16a14 14 0 0 1-4.3 2.2l-.9-1.5c.8-.3 1.5-.6 2.1-1-.2-.1-.4-.3-.5-.4a9.7 9.7 0 0 1-8.4 0l-.5.4c.7.4 1.4.7 2.1 1l-.9 1.5A14 14 0 0 1 6.2 16C6 13 6.7 10.1 8.5 7.6"/><circle cx="9.8" cy="12.6" r="1.3"/><circle cx="14.2" cy="12.6" r="1.3"/>',
  telegram: '<path d="M21 4.5 2.8 11.4c-.8.3-.8 1.4 0 1.7l4.6 1.6 1.8 5.4c.2.7 1.1.9 1.6.4l2.6-2.5 4.6 3.4c.6.4 1.4.1 1.6-.6L22.2 5.7c.2-.8-.5-1.5-1.2-1.2z"/><path d="m7.4 14.7 10.3-7.2-7.9 8.8"/>',
  tiktok: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46M14 4c.4 2.3 2 3.9 4.5 4.2"/>',
  youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10.5 9.5v5l4.3-2.5z"/>',
};
const SOCIAL_NAMES = { discord: "Discord", telegram: "Telegram", tiktok: "TikTok", youtube: "YouTube" };
function socialsHtml() {
  const s = SITE.socials || {};
  return Object.keys(SOCIAL_ICONS).filter((k) => s[k]).map((k) => `<a class="soc soc-${k}" href="${esc(s[k])}" target="_blank" rel="noopener" data-tip="${SOCIAL_NAMES[k]}" aria-label="${SOCIAL_NAMES[k]}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${SOCIAL_ICONS[k]}</svg></a>`).join("");
}
function renderSocials() {
  const h = socialsHtml();
  ["#navSocial", "#footSocial"].forEach((sel) => { const el = $(sel); if (el) { el.innerHTML = h; el.hidden = !h; } });
}

/* =====================  Общие блоки  ===================== */
function ipCard(s) {
  const st = s?.status || {};
  const on = st.online;
  const max = SITE.maxPlayers || st.max || 0;
  const pct = on && max ? Math.min(100, Math.round(((st.players ?? 0) / max) * 100)) : 0;
  return `<div class="card ipcard pop">
    ${tx("logo_small", "ip-logo", "BrawlLegends")}<div class="lbl">IP сервера</div>
    <button class="ip" onclick="copyIp(event)" data-tip="Нажми, чтобы скопировать">${esc(SITE.ip)}</button>
    <button class="btn blue wide" onclick="copyIp(event)">${ic("copy")}Скопировать IP</button>
    <div class="online"><span class="dot ${on ? "on" : s ? "off" : ""}"></span>${on ? `Онлайн: <b>${st.players ?? 0} / ${max || "?"}</b>` : s ? "Сервер сейчас выключен" : "Проверяем…"}</div>
    ${on ? `<div class="bar" data-tip="${st.players ?? 0} / ${max || "?"}"><i style="width:${pct}%"></i></div>` : `<div class="bar off"><i></i></div>`}
  </div>`;
}

function featCard(f, i = 0) {
  return `<a class="card feat pop lift" href="${f.href || "#/guide"}" style="--d:${i * 40}ms"><div class="ico ${f.tx ? "has-tx" : ""}" style="--c:${f.color}">${f.tx ? tx(f.tx) : ic(f.icon)}</div><div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p><span class="more">Подробнее ${ic("arrow")}</span></div></a>`;
}

const modeIc = (m) => tx("ic_mode_" + m.tx, "mode-tx");
const CAT_TX = { team: "ic_mode_gg", ball: "ic_mode_bb", sd: "ic_mode_shd" };
const FAQ_TX = ["ic_m_gamepad", "ic_u_guide", "arm_10", "titul", "ic_powerpoint", "ic_mode_nk", "ic_v_heart", "g_pin", "ic_m_pin_case", "ic_v_radio", "ic_m_mystery"];
const tagName = { update: "Обновление", event: "Событие", fix: "Исправление" };
async function newsList() { try { return await api("/news"); } catch { return []; } }
function newsCard(n, i) {
  return `<article class="card news-item pop lift" style="--d:${i * 50}ms"><div class="date"><span class="tag ${esc(n.tag)}">${esc(tagName[n.tag] || n.tag)}</span>${esc(n.date)}</div><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`;
}
const skeleton = (k = 3) => Array.from({ length: k }, () => `<div class="card sk"><i></i><i></i><i></i></div>`).join("");

function sectionHead(title, sub, action = "", icon = "") {
  return `<div class="section-h"><div><h2 class="st">${icon ? tx(icon, "sh-tx") : ""}${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ""}</div>${action}</div>`;
}
const HERO_TX = { admin: "ic_m_pin_crown", tree: "g_pin", crown: "arm_10", book: "g_quests", swords: "trophy", star: "ic_s_donate", donate: "ic_s_donate", guide: "ic_u_guide", gift: "s_stardrop", info: "ic_u_quests", sparkle: "g_mystery", map: "g_pin" };
function pageHero(kicker, title, text, icon, color = "#ffc93c") {
  const t = HERO_TX[icon];
  return `<section class="phero" style="--pc:${color}"><div class="phero-coins">${tx("goldcoin")}${tx("starcoin")}${tx("gravicoin")}${tx("stardrop")}</div><div class="wrap phero-in">
    <div class="ph-ico ${t ? "has-tx" : ""}">${t ? tx(t) : ic(icon)}</div>
    <div><div class="kicker">${kicker}</div><h1 class="st">${title}</h1><p>${text}</p></div>
  </div><div class="zig"></div></section>`;
}

function countUp(root = document) {
  $$("[data-count]", root).forEach((el) => {
    const to = +el.dataset.count; const t0 = performance.now(); const dur = 900;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* =====================  Дерево (разметка + линии)  ===================== */
const COL = 196, NODE_W = 164, ROW = 46, PAD_T = 54, PAD_L = 18;
function treeLayout() {
  // строки: 16 путей (8 веток × 2)
  const pos = {};
  let row = 0;
  BL.hubs.forEach((h) => {
    const hubRow0 = row;
    h.branches.forEach((b) => {
      const r0 = row;
      b.cities.forEach((c, i) => (pos[`${b.id}${i}`] = { tier: 6 + i, y: r0 + 1, h: 2 }));
      pos[b.weak] = { tier: 6 + b.cities.length, y: r0 + 0.5, h: 1 };
      pos[b.strong] = { tier: 7 + b.cities.length, y: r0 + 1.5, h: 1 };
      row += 2;
    });
    pos[h.id] = { tier: 5, y: (hubRow0 + row) / 2, h: 2.4 };
  });
  BL.trunk.forEach((t) => (pos["t" + t.tier] = { tier: t.tier, y: row / 2, h: 2.4 }));
  return { pos, rows: row };
}

function treeHtml() {
  const { pos, rows } = treeLayout();
  const W = PAD_L * 2 + COL * 10, H = PAD_T + rows * ROW + 20;
  const x = (t) => PAD_L + (t - 1) * COL;
  const y = (p) => PAD_T + p.y * ROW;
  const nodes = Object.entries(pos).map(([id, p]) => {
    const n = TREE.nodes[id];
    const top = y(p) - (p.h * ROW) / 2 + 4, hh = p.h * ROW - 8;
    const color = n.color || n.hub?.color || BL.pantheons[n.pan]?.color;
    let inner = "";
    if (n.type === "god") inner = `${godEmblem(id, "xs")}<span class="tn-name">${esc(n.name)}</span><span class="tn-meta">Защита ${n.prot}</span>`;
    else if (n.type === "city") inner = `${n.img ? `<span class="tn-shot" style="background-image:url(media/${n.img}_thumb.jpg)"></span>` : ""}<span class="tn-name">${esc(n.short || n.name)}</span><span class="tn-sets"><i class="y">${setName(n.sets[0])}</i><i class="r">${setName(n.sets[1])}</i></span><span class="lvl">${roman(n.level)}</span>`;
    else inner = `<span class="tn-img" style="background-image:url(media/${n.img}_thumb.jpg)"></span><span class="tn-name">${esc(n.name)}</span><span class="tn-meta">Защита ${esc(n.prot)} ${stars(n.stars)}</span>`;
    return `<button class="tnode tn-${n.type} ${n.side || ""}" data-node="${id}" data-hub="${n.hub?.id || (n.type === "hub" ? n.id : "")}" style="left:${x(p.tier)}px;top:${top}px;height:${hh}px;--c:${color}">${inner}</button>`;
  }).join("");
  const lines = TREE.edges.map(([a, b, kind]) => {
    const pa = pos[a], pb = pos[b];
    const x1 = x(pa.tier) + NODE_W, y1 = y(pa), x2 = x(pb.tier), y2 = y(pb);
    const mx = (x1 + x2) / 2;
    const hub = TREE.nodes[b].hub?.id || (TREE.nodes[b].type === "hub" ? b : "");
    return `<path class="edge ${kind}" data-a="${a}" data-b="${b}" data-hub="${hub}" d="M${x1} ${y1} C${mx} ${y1} ${x2 - 30} ${y2} ${x2} ${y2}"/>`;
  }).join("");
  const ruler = Array.from({ length: 10 }, (_, i) => `<div class="tr-col" style="left:${x(i + 1)}px;width:${NODE_W}px"><b>${i + 1}</b><span>${["Ствол", "Ствол", "Ствол", "Ствол", "Хаб", "Город I", "Город II", "Город III", "Бог / город", "Бог"][i]}</span></div>`).join("");
  return `<div class="tree" style="width:${W}px;height:${H}px">${ruler}<svg class="tree-svg" width="${W}" height="${H}">${lines}</svg>${nodes}</div>`;
}

function hiPath(id, on) {
  const path = new Set(on ? TREE.pathTo(id) : []);
  $$(".tnode").forEach((el) => el.classList.toggle("hp", path.has(el.dataset.node)));
  $$(".edge").forEach((el) => el.classList.toggle("hp", path.has(el.dataset.a) && path.has(el.dataset.b)));
  $(".tree")?.classList.toggle("hovering", on);
}

function enableDragScroll(el) {
  let down = false, sx = 0, sy = 0, sl = 0, st = 0, moved = false;
  el.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sy = e.clientY; sl = el.scrollLeft; st = el.scrollTop; });
  window.addEventListener("pointermove", (e) => {
    if (!down) return; const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) { moved = true; el.classList.add("dragging"); }
    el.scrollLeft = sl - dx; el.scrollTop = st - dy;
  });
  window.addEventListener("pointerup", () => { down = false; setTimeout(() => el.classList.remove("dragging"), 0); });
}

function routePanel() {
  const goal = load("goal");
  if (!goal || !TREE.nodes[goal]) return `<div class="card route empty pop">${ic("route")}<div><b>Мой путь</b><p class="muted">Выбери бога в дереве и нажми «Сделать целью» — здесь появится маршрут, и ты сможешь отмечать собранные сеты.</p></div></div>`;
  const g = TREE.nodes[goal]; const done = loadJson("done", {});
  const steps = [];
  TREE.pathTo(goal).forEach((id) => {
    const n = TREE.nodes[id];
    if (n.type === "trunk" || n.type === "hub") n.sets.forEach((s) => steps.push({ k: `${id}:${s}`, t: s.startsWith("Броня") ? s : s + " броня", where: n.name, tier: n.tier }));
    else if (n.type === "city") { const s = n.sets[g.side === "weak" ? 0 : 1]; steps.push({ k: `${id}`, t: s || "сет скоро", where: n.name, tier: n.tier, soon: !s }); }
    else steps.push({ k: id, t: `Сет бога ${n.name}`, where: "Вершина пути", tier: n.tier, god: true });
  });
  const got = steps.filter((s) => done[s.k]).length; const pct = Math.round((got / steps.length) * 100);
  return `<div class="card route pop">
    <div class="route-h">${godEmblem(goal, "sm")}<div><small class="muted">Моя цель</small><h3>${esc(g.name)}</h3></div>
      <div class="ring" style="--p:${pct}"><span>${pct}%</span></div></div>
    <div class="bar thin"><i style="width:${pct}%"></i></div>
    <ol class="steps-list">${steps.map((s) => `<li class="${done[s.k] ? "done" : ""} ${s.god ? "god" : ""}"><label><input type="checkbox" data-step="${esc(s.k)}" ${done[s.k] ? "checked" : ""}><span class="cb"></span><span class="st-t">${esc(s.t)}<small>${esc(s.where)} · ступень ${s.tier}</small></span></label></li>`).join("")}</ol>
    <div class="route-f"><span class="muted tiny">Сохраняется в этом браузере</span><button class="btn ghost sm" id="resetGoal">Сбросить</button></div>
  </div>`;
}

/* =====================  Страницы  ===================== */
const pages = {
  async home() {
    const firstGods = ["zeus", "hades", "odin", "sekhmet", "poseidon", "anubis", "thor", "hephaestus"];
    view.innerHTML = `
    <section class="hero">
      <div class="hero-bg" style="background-image:url(media/hero.jpg)"></div>
      <div class="clouds"><i></i><i></i><i></i><i></i></div>
      <div class="hero-coins">${["goldcoin", "starcoin", "gravicoin", "stardrop", "goldcoin", "starcoin"].map((n, i) => tx(n, "fc fc" + i)).join("")}</div>
      <div class="wrap hero-in">
        <div>
          <h1 class="hero-h1"><span class="st hero-hi">Добро пожаловать на</span>${tx("logo_big", "hero-logo wobble", "BrawlLegends")}</h1>
          <p class="lead">Сервер в стиле Brawl Stars: проходи города Бравл Тауна, собирай броню по ступеням, выбирай ветку и дойди до своего бога.</p>
          <div class="hero-btns">
            <a class="btn big shine" href="${SITE.launcher}">${ic("download")}Скачать лаунчер</a>
            <a class="btn big blue" href="#/tree">${ic("tree")}Дерево веток</a>
          </div>
        </div>
        <div id="ipBox">${ipCard(null)}</div>
      </div>
      <div class="zig"></div>
    </section>



    <section class="section"><div class="wrap">
      ${sectionHead("Что тебя ждёт", "Всё, что уже работает на сервере", "", "ic_s_stardrop")}
      <div class="grid g3">${[
        { title: "Дерево веток", color: "#2f8bff", icon: "tree", tx: "g_pin", href: "#/tree", text: `${cityCount} городов: ствол из 4 ступеней, 4 хаба и 8 веток, каждая делится на два пути.` },
        { title: "16 богов", color: "#ffc93c", icon: "crown", tx: "titul", href: "#/gods", text: "Олимп, Египет, Асгард и Подземное царство. Защита до 40 и ульта на Shift + ПКМ." },
        { title: "Режимы Brawl Stars", color: "#ff4d5e", icon: "swords", tx: "ic_mode_gg", href: "#/modes", text: `Захват кристаллов, Броулбол, Нокаут и ещё ${BL.modes.filter((m) => m.cmd).length - 3} режима с кубками — /game.` },
        { title: "Эффекты веток", color: "#a259ff", icon: "bolt", tx: "ic_powerpoint", href: "#/guide?armor", text: "Уровни I–IV: каждый город ветки усиливает её способность, бог даёт ульту." },
        { title: "Лошади", color: "#4cd964", icon: "route", tx: "ic_horse_royal", href: "#/guide?road", text: "От обычной лошади за 100 голдкоинов до редких скакунов со своими способностями на F." },
        { title: "Подарки и кейсы", color: "#ff5ec7", icon: "gift", tx: "s_stardrop", href: "#/rewards", text: "Подарок каждый день, ежедневный кейс, кейс с титулами и боевой пропуск." },
      ].map(featCard).join("")}</div>
    </div></section>

    <section class="section band"><div class="wrap">
      ${sectionHead("Путь бравлера", "От песков Бравл Тауна до своего бога", `<a class="btn sm blue" href="#/tree">Открыть дерево ${ic("arrow")}</a>`, "ic_m_pin_crown")}
      <div class="journey">
        ${BL.trunk.map((t, i) => `<button class="jstep pop" data-node="t${t.tier}" style="--c:${t.color};--d:${i * 60}ms"><span class="jn">${t.tier}</span><span class="jimg" style="background-image:url(media/${t.img}_thumb.jpg)"></span><b>${esc(t.name)}</b><small>${prot(t.prot)}</small></button><span class="jarr">${ic("arrow")}</span>`).join("")}
        <div class="jhubs pop">${BL.hubs.map((h) => `<button data-node="${h.id}" style="--c:${h.color}"><span class="jimg" style="background-image:url(media/${h.img}_thumb.jpg)"></span>${esc(h.name)}</button>`).join("")}</div>
        <span class="jarr">${ic("arrow")}</span>
        <a class="jgods pop" href="#/gods">${godIds.slice(0, 16).map((g) => godEmblem(g, "xs")).join("")}<b>16 богов</b></a>
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead("Боги", "Вершины веток. Жёлтый путь — бог послабее, красный — сильнейший", `<a class="btn sm blue" href="#/gods">Все боги ${ic("arrow")}</a>`, "titul")}
      <div class="godstrip">${firstGods.map((g, i) => godCard(g, i)).join("")}</div>
    </div></section>


    <section class="section" style="padding-top:0"><div class="wrap">
      ${sectionHead("Новости", "", `<a class="btn sm blue" href="#/news">Все новости ${ic("arrow")}</a>`, "ic_u_quests")}
      <div class="grid g3" id="homeNews">${skeleton(3)}</div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      <div class="cta card">
        <div class="cta-art">${tx("trophy")}</div>
        <div><h2 class="st">Готов к бою?</h2><p>Скачай лаунчер — он сам поставит Minecraft ${esc(SITE.version)}, моды на FPS и ресурспак, а потом зайдёт на сервер в одну кнопку.</p></div>
        <div class="cta-b"><a class="btn big shine" href="${SITE.launcher}">${ic("download")}Скачать</a><a class="btn blue" href="#/guide">${ic("book")}Гайд новичка</a></div>
      </div>
    </div></section>`;
    countUp(view);
    const news = await newsList();
    const hn = $("#homeNews"); if (hn) hn.innerHTML = news.length ? news.slice(0, 3).map(newsCard).join("") : `<div class="card empty-st">${ic("info")}Новостей пока нет.</div>`;
    const list = await servers();
    const box = $("#ipBox"); if (box) box.innerHTML = ipCard(list[0] || { status: { online: false } });
  },

  tree() {
    const q = location.hash.split("?")[1];
    view.innerHTML = `${pageHero("Ступени 1–10", "Дерево веток", `Ствол из четырёх городов → один из 4 хабов → ветка → жёлтый или красный путь → бог. Наведи на узел — подсветится путь, нажми — откроются детали.`, "tree", "#2f8bff")}
    <section class="section"><div class="wrap-wide">
      <div class="tree-tools">
        <div class="seg" id="hubFilter"><button class="on" data-h="">Все</button>${BL.hubs.map((h) => `<button data-h="${h.id}" style="--c:${h.color}"><i></i>${esc(h.name)}</button>`).join("")}</div>
        <div class="legend"><span><i class="lgl y"></i>путь к слабому богу</span><span><i class="lgl r"></i>путь к сильнейшему</span><span class="muted">${ic("arrow")} тяни мышкой, чтобы листать</span></div>
      </div>
      <div class="tree-layout">
        <div class="card tree-card"><div class="tree-scroll" id="treeScroll">${treeHtml()}</div><div class="fade-r"></div></div>
        <aside id="routeBox">${routePanel()}</aside>
      </div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap">
      ${sectionHead("Как растёт броня", "Защита полного сета на каждой ступени", "", "arm_10")}
      ${protChart()}
    </div></section>`;
    const sc = $("#treeScroll"); enableDragScroll(sc);
    $$(".tnode").forEach((el) => { el.addEventListener("mouseenter", () => hiPath(el.dataset.node, true)); el.addEventListener("mouseleave", () => hiPath(null, false)); });
    $("#hubFilter").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("#hubFilter button").forEach((x) => x.classList.toggle("on", x === b));
      const h = b.dataset.h; $(".tree").classList.toggle("filtered", !!h);
      $$(".tnode,.edge").forEach((el) => el.classList.toggle("dim", !!h && el.dataset.hub !== h && !(el.classList.contains("tn-trunk") || el.dataset.a?.startsWith("t") && el.dataset.b?.startsWith("t"))));
      if (h) { const n = $(`.tnode[data-node="${h}"]`); sc.scrollTo({ top: n.offsetTop - 120, left: n.offsetLeft - 200, behavior: "smooth" }); }
    });
    bindRoute();
    const goal = load("goal");
    if (goal) { const path = new Set(TREE.pathTo(goal)); $$(".tnode").forEach((el) => el.classList.toggle("goal", path.has(el.dataset.node))); $$(".edge").forEach((el) => el.classList.toggle("goal", path.has(el.dataset.a) && path.has(el.dataset.b))); }
    if (q && TREE.nodes[q]) setTimeout(() => { openDrawer(q); const n = $(`.tnode[data-node="${q}"]`); n && sc.scrollTo({ left: n.offsetLeft - 300, top: n.offsetTop - 150, behavior: "smooth" }); }, 50);
    // стартовая прокрутка к центру по вертикали
    else sc.scrollTop = (sc.scrollHeight - sc.clientHeight) / 2;
  },

  gods() {
    view.innerHTML = `${pageHero("Вершины веток", "Боги", "Шестнадцать богов из четырёх пантеонов. В каждой паре один бог сильнее: у жёлтого пути Защита 35, у красного — 40.", "crown", "#ffc93c")}
    <section class="section"><div class="wrap">
      <div class="tree-tools"><div class="seg" id="panF"><button class="on" data-p="">Все</button>${Object.entries(BL.pantheons).map(([k, p]) => `<button data-p="${k}" style="--c:${p.color}"><i></i>${esc(p.name)}</button>`).join("")}</div>
      <div class="seg" id="sideF"><button class="on" data-s="">Оба пути</button><button data-s="weak" style="--c:#ffc93c"><i></i>Жёлтый</button><button data-s="strong" style="--c:#ff4d5e"><i></i>Красный</button></div></div>
      <div class="godgrid" id="godGrid">${godIds.map((g, i) => godCard(g, i)).join("")}</div>
    </div></section>`;
    const apply = () => {
      const p = $("#panF .on").dataset.p, s = $("#sideF .on").dataset.s;
      $$("#godGrid .gcard").forEach((c) => (c.hidden = (p && c.dataset.pan !== p) || (s && c.dataset.side !== s)));
    };
    ["#panF", "#sideF"].forEach((sel) => $(sel).addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$(sel + " button").forEach((x) => x.classList.toggle("on", x === b)); apply(); }));
  },

  cities() {
    const cityTile = (c, hub, lvl, bid, i) => `<button class="card ctile pop lift" data-node="${bid}${i}" style="--c:${hub.color}"><span class="ct-pic${c.img ? "" : " drawn"}" style="background-image:${cityBg(c, hub.color, true)}"></span>
      <span class="ct-top"><span class="ct-lvl">${roman(lvl)}</span><span class="tier-pill">ступень ${5 + lvl}</span></span>
      <b>${esc(c.name)}</b><small>${esc(c.text)}</small>
      <span class="ct-sets"><i class="y">${setName(c.sets[0])}</i><i class="r">${setName(c.sets[1])}</i></span></button>`;
    view.innerHTML = `${pageHero(`${cityCount} городов`, "Города", "Каждый город — свой стиль, свои дома и свой способ фарма. Здесь все города по порядку прохождения.", "map", "#4cd964")}
    <section class="section"><div class="wrap">
      ${sectionHead("Ствол", "Ступени 1–4 проходят все")}
      <div class="grid g4">${BL.trunk.map((c, i) => `<button class="card city pop lift" data-node="t${c.tier}" style="--d:${i * 50}ms"><div class="pic" style="background-image:url(media/${c.img}_thumb.jpg)"><span class="tier">Ступень ${c.tier}</span><span class="pic-prot">${prot(c.prot)}</span></div><div class="body"><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p><div class="chips">${c.sets.map((s) => `<span class="chip b">${esc(s)}</span>`).join("")}</div></div></button>`).join("")}</div>
      ${BL.hubs.map((h) => `
      <div class="hub-block" style="--c:${h.color}">
        <button class="hub-banner" data-node="${h.id}" style="background-image:url(media/${h.img}.jpg)"><span class="hb-in"><span class="tier">Ступень 5 · хаб</span><b class="st">${esc(h.name)}</b><small>${esc(h.text)}</small><span class="chips">${h.sets.map((s) => `<span class="chip b">${esc(s)}</span>`).join("")}<span class="chip">Защита ${esc(h.prot)}</span></span></span></button>
        ${h.branches.map((b) => `<div class="branch-row"><div class="br-name">${esc(b.name)}</div><div class="br-cities">${b.cities.map((c, i) => cityTile(c, h, i + 1, b.id, i)).join(`<span class="br-arr">${ic("arrow")}</span>`)}<span class="br-arr">${ic("arrow")}</span><div class="br-gods"><button data-node="${b.weak}" class="y">${godEmblem(b.weak, "xs")}${esc(BL.gods[b.weak].name)}</button><button data-node="${b.strong}" class="r">${godEmblem(b.strong, "xs")}${esc(BL.gods[b.strong].name)}</button></div></div></div>`).join("")}
      </div>`).join("")}
    </div></section>`;
  },

  // Гайд сверен с сервером 22.12.2026: BrawlTownIntro, BrawlTutor, меню /guide, /gps, /shop, квесты, режимы.
  guide() {
    const OLD = { branch: "armor", effects: "armor", money: "earn", fish: "earn", gifts: "earn", map: "road", rules: "tips" };
    let q = location.hash.split("?")[1]; q = OLD[q] || q;
    const ch = [
      ["start", "Как зайти", "ic_m_gamepad"], ["first", "Первые шаги", "ic_m_train"], ["earn", "Как заработать", "ic_u_coins"],
      ["armor", "Броня и боги", "arm_10"], ["road", "Дорога и карта", "g_pin"], ["gear", "Снаряжение", "ic_powerpoint"],
      ["modes", "Режимы, клубы, дуэли", "ic_mode_gg"], ["tips", "Полезное", "ic_u_guide"],
    ];
    const cmd = (c) => `<kbd class="cmd">${esc(c)}</kbd>`;
    const head = (id) => { const i = ch.findIndex((c) => c[0] === id); return `<section class="gch card" id="g-${id}"><div class="gch-h"><span class="gn">${i + 1}</span>${tx(ch[i][2], "gch-tx")}<h2>${ch[i][1]}</h2></div>`; };
    const tile = (t, b, s) => `<div class="gt">${tx(t)}<div><b>${b}</b><small>${s}</small></div></div>`;
    view.innerHTML = `${pageHero("Для новичков", "Гайд", "Как зайти, что делать в первый час и как дойти до своего бога.", "guide", "#a259ff")}
    <section class="section"><div class="wrap guide">
      <aside class="toc"><div class="card toc-card"><div class="toc-h">Оглавление</div><ol>${ch.map(([id, t, icn]) => `<li><a href="#/guide?${id}" data-toc="${id}">${tx(icn, "toc-tx")}${t}</a></li>`).join("")}</ol><div class="toc-prog"><i id="tocProg"></i></div></div></aside>
      <article class="gdoc">
        ${head("start")}
          <div class="g-two">
            <div class="g-way main"><b>Наш лаунчер</b><p>Сам ставит игру, моды на FPS и ресурспак. Создай аккаунт на сайте или в лаунчере и нажми «Играть».</p><a class="btn sm" href="${SITE.launcher}">${ic("download")}Скачать</a></div>
            <div class="g-way"><b>Свой лаунчер</b><p>Java Edition 1.20.4–1.21.11, адрес сервера:</p><button class="ip" onclick="copyIp(event)" data-tip="Нажми, чтобы скопировать">${esc(SITE.ip)}</button></div>
          </div>
          <ol class="gsteps">
            <li><b>Проверка.</b> При входе сервер может проверить, что ты не бот. Не двигайся пару секунд, а если выкинет, зайди ещё раз.</li>
            <li><b>Пароль.</b> В первый раз: ${cmd("/reg пароль пароль")}, потом ${cmd("/login пароль")}.</li>
            <li><b>Ресурспак.</b> Обязательно прими его, иначе не увидишь броню, иконки и меню.</li>
          </ol>
        </section>

        ${head("first")}
          <p>Сначала ты приедешь в Бравл Таун на поезде, а дальше помощник покажет, куда идти. Вот весь путь:</p>
          <div class="g-path">${[
            ["ic_m_train", "Станция", "Иди к поезду, он отвезёт тебя в Бравл Таун"],
            ["ic_horse_novice", "Лошадь", "Тебе дадут 100 голдкоинов, купи первую лошадь у Берри"],
            ["ic_m_pin_case", "Набор", "Напиши /kits и забери стартовый набор. Он обновляется каждые 6 часов"],
            ["ic_m_pin_mine", "Шахта", "Добудь 48 гемов и 16 кристаллов"],
            ["ic_m_bank", "Банк", "Шелли обменяет ресурсы на голдкоины"],
            ["ic_s_pickaxe", "Кирка", "Старая сломается, новую продаёт Динамайк"],
            ["arm_1", "Броня", "Накопи ещё и купи первую броню у Булла"],
            ["arm_2", "Адский город", "Собери сет Бравл Тауна и отправляйся дальше"],
          ].map(([t, b, s], i) => `<div class="gp"><span class="gp-n">${i + 1}</span><span class="gp-ic">${tx(t)}</span><div><b>${b}</b><small>${esc(s)}</small></div></div>`).join("")}</div>
          <div class="callout advice">${ic("sparkle")}<span><b>Не беги обратно пешком.</b> ${cmd("/spawn")} сразу вернёт тебя в центр города.</span></div>
        </section>

        ${head("earn")}
          <div class="g-tiles">
            ${tile("ic_m_pin_mine", "Шахта", "Копай гемы и кристаллы, меняй их в банке у Шелли")}
            ${tile("ic_u_quests", "Квесты", `Бравлеры в 12 городах платят от 800 до 7000 голдкоинов за задание. Список: ${cmd("/quests")}. За раз можно взять одно`)}
            ${tile("rod", "Рыбалка", "Клюнуло: кликай ЛКМ и держи крючок в зоне рыбы. На «РЫВОК!» не кликай, леска лопнет")}
            ${tile("ic_mode_bb", "Режимы", "Очки за победы и голы. Трое лучших за день получают 1000, 600 и 300 голдкоинов и старкоины")}
            ${tile("s_stardrop", "Подарок дня", `${cmd("/подарки")} каждый день, на 7-й день Мегаящик. Пропуск серию не сбрасывает`)}
            ${tile("ic_casino_chip", "Рулетка", `Раз в сутки бесплатно на этом сайте, в разделе <a href="#/rewards?wheel">Награды</a>`)}
          </div>
          <div class="g-cur">${BL.economy.map((e) => `<div>${tx({ gold: "goldcoin", gravi: "gravicoin", star: "starcoin" }[e.id])}<b>${esc(e.name)}</b><small>${esc(e.text)}</small></div>`).join("")}</div>
        </section>

        ${head("armor")}
          <p>Ты идёшь от города к городу, и в каждом броня и мечи сильнее. На 5-й ступени выбираешь хаб, а его ветка ведёт к богу.</p>
          <div class="ttable g-tt"><div class="tt-h"><span>Ступень</span><span>Город</span><span>Сеты</span><span>Защита</span></div>
            ${BL.trunk.map((t) => `<div><span class="tierbox">${t.tier}</span><span>${esc(t.name)}</span><span>${t.sets.map(esc).join(", ")}</span><span>${prot(t.prot)}</span></div>`).join("")}
            <div><span class="tierbox">5</span><span>Хаб на выбор</span><span>${BL.hubs.map((h) => esc(h.name)).join(", ")}</span><span>${prot("9–10")}</span></div>
            <div><span class="tierbox">6–8</span><span>Города ветки</span><span>По два сета в каждом городе</span><span>${prot("растёт")}</span></div>
            <div><span class="tierbox g">♛</span><span>Боги</span><span>Один сет и одно оружие</span><span>${prot("35 / 40")}</span></div>
          </div>
          <div class="ysplit"><div class="ys y"><b>Левый сет: жёлтый путь</b><span>Ведёт к богу послабее, Защита 35. Путь короче.</span></div><div class="ys r"><b>Правый сет: красный путь</b><span>Ведёт к сильнейшему богу ветки, Защита 40.</span></div></div>
          <p>С 6-й ступени броня даёт эффект ветки. Он растёт от I до III, а у сета бога уже IV. Меч бога умеет ульту: <kbd>Shift</kbd> + ${kbdHtml("ПКМ")}.</p>
          <div class="g-btns"><a class="btn blue sm" href="#/tree">${ic("tree")}Дерево веток</a><a class="btn sm" href="#/gods">${ic("crown")}Все боги</a></div>
        </section>

        ${head("road")}
          <div class="g-tiles">
            ${tile("g_pin", "/gps", "Выбери город или место, стрелка под мини-картой поведёт туда")}
            ${tile("ic_m_museum", "Shift + F", `Большая карта с поиском и твоими метками. Ещё открывается через ${cmd("/bigmap")}`)}
            ${tile("ic_m_pin_star", "/spawn", "Сразу в центр Бравл Тауна")}
            ${tile("ic_horse_fast", "Лошадь", "Покупается в Загоне Лошадей. F — её способность. Корми её яблоками, морковью или сеном")}
          </div>
        </section>

        ${head("gear")}
          <p>${cmd("/gear")} — слоты снаряжения. Вещи в них работают, даже когда их нет в руке.</p>
          <div class="g-tiles t3">
            ${tile("ic_s_hyper", "Гиперзаряд", "Мощная способность, запуск на F")}
            ${tile("ic_s_passives", "Пассивка", "Работает сама, пока лежит в слоте")}
            ${tile("ic_s_gadgets", "Гаджет", "Держи в руке и жми ПКМ")}
          </div>
          <p>Всё это продаётся за старкоины в ${cmd("/shop")}.</p>
          <a class="btn blue sm" href="#/donate?shop">${ic("bolt")}Что есть в магазине</a>
        </section>

        ${head("modes")}
          <div class="g-modes">${BL.modes.filter((m) => m.cmd).map((m) => `<a href="#/modes" style="--c:${m.color}">${modeIc(m)}<b>${esc(m.name)}</b></a>`).join("")}</div>
          <p>Заходи через ${cmd("/game")}. За победы дают кубки, а за кубки награды в ${cmd("/путь-славы")}.</p>
          <div class="callout warn">${ic("warn")}<span>Вышел посреди матча: бан на режимы на <b>15 минут</b>.</span></div>
          <div class="g-tiles">
            ${tile("ic_clubcoin", "Клуб", `До 10 игроков: ${cmd("/club create Имя Тег")}. Захватывайте точки в Битве клубов, награды по воскресеньям в 18:00 МСК`)}
            ${tile("ic_m_pin_sword", "Дуэль", `${cmd("/duel ник")}. Выбираешь арену, набор вещей и ставку`)}
          </div>
        </section>

        ${head("tips")}
          <div class="g-cmds">${[["/menu", "главное меню"], ["/bp", "BrawlPass: задания и награды"], ["/titles", "титулы"], ["/cosmetics", "косметика"], ["/trade ник", "обмен с игроком"], ["/ah", "аукцион"], ["/houses", "купить участок под дом"], ["/backpack", "рюкзак"], ["/pay ник сумма", "отправить деньги"], ["/promo код", "промокод"], ["/pack", "лёгкий ресурспак для слабого ПК"], ["/report ник", "жалоба на игрока"]].map(([c, d]) => `<button type="button" class="gc" data-c="${esc(c.split(" ")[0])}"><code>${esc(c)}</code><span>${d}</span></button>`).join("")}</div>
          <div class="g-tiles">
            ${tile("ic_mode_nk", "В бою", "10 секунд после удара нельзя телепортироваться и писать команды. Выйдешь, и вместо тебя останется NPC")}
            ${tile("clock", "АФК", "5 минут без движения — режим АФК, 10 минут — кик. С VIP не кикает")}
          </div>
        </section>
      </article>
    </div></section>`;
    $$(".gc").forEach((b) => (b.onclick = () => copyText(b.dataset.c, "Скопировано: " + b.dataset.c)));
    // оглавление: прокрутка и подсветка
    $$("[data-toc]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); pages._tocLock = "g-" + a.dataset.toc; pages._spy?.(); $("#g-" + a.dataset.toc).scrollIntoView({ behavior: "smooth", block: "start" }); history.replaceState(null, "", a.getAttribute("href")); }));
    const secs = $$(".gch");
    // ручная прокрутка снимает «закрепление» пункта, выбранного кликом
    ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, () => { pages._tocLock = null; }, { passive: true }));
    const spy = () => {
      const lim = Math.max(240, innerHeight * 0.35), de = document.documentElement;
      let cur = secs[0].id; secs.forEach((s) => { if (s.getBoundingClientRect().top < lim) cur = s.id; });
      if (de.scrollTop + de.clientHeight >= de.scrollHeight - 4) cur = secs[secs.length - 1].id;
      if (pages._tocLock && $("#" + pages._tocLock)) cur = pages._tocLock;
      $$("[data-toc]").forEach((a) => a.classList.toggle("on", "g-" + a.dataset.toc === cur));
      const i = secs.findIndex((s) => s.id === cur); const p = $("#tocProg"); if (p) p.style.height = `${((i + 1) / secs.length) * 100}%`;
    };
    pages._spy = spy; spy();
    if (q && $("#g-" + q)) setTimeout(() => $("#g-" + q).scrollIntoView({ block: "start" }), 30);
  },


  modes() {
    const live = BL.modes.filter((m) => m.cmd), soon = BL.modes.filter((m) => !m.cmd);
    view.innerHTML = `${pageHero("Мини-игры", "Режимы Brawl", "Режимы Brawl Stars прямо на сервере. Заходи через меню режимов и зарабатывай кубки.", "swords", "#ff4d5e")}
    <section class="section"><div class="wrap">
      <div class="md-bar"><div class="seg md-seg" role="tablist"><button type="button" class="on" data-mc="">Все</button>${BL.modeCats.filter((c) => live.some((m) => m.cat === c.id)).map((c) => `<button type="button" data-mc="${c.id}">${esc(c.name)}</button>`).join("")}</div>
        <p class="md-warn">${ic("warn")}<span>Выйдешь посреди матча — бан на режимы на <b>15 минут</b></span></p></div>
      <div class="md-grid">${live.map((m, i) => `<article class="md pop" data-cat="${m.cat}" style="--c:${m.tile};--d:${i * 45}ms">
        <div class="md-art">${tx("ic_mode_" + m.tx, "md-bg")}${tx("ic_mode_" + m.tx, "md-ic")}<span class="md-pl">${esc(m.players)}</span></div>
        <div class="md-b"><h3>${esc(m.name)}</h3><p>${esc(m.text)}</p><p class="md-tip"><b>Совет:</b> ${esc(m.tip)}</p>
          <button class="md-join" data-copy="/${m.cmd} join" data-tip="Нажми, чтобы скопировать"><code>/${m.cmd} join</code>${ic("copy")}</button></div></article>`).join("")}</div>
      <h2 class="md-h st">Скоро на сервере</h2>
      <div class="md-soon">${soon.map((m, i) => `<div class="mds pop" style="--c:${m.tile};--d:${i * 45}ms" data-tip="${esc(m.text)}">${tx("ic_mode_" + m.tx)}<b>${esc(m.name)}</b><small>${esc(m.players)}</small></div>`).join("")}</div>
      <div class="md-cup pop">${tx("trophy")}<div><h3 class="st">Кубки и Путь к славе</h3><p>За победы дают кубки, а за кубки открываются награды.</p></div>
        <div class="md-cmds">${[["/trophy", "мои кубки"], ["/путь-славы", "награды"], ["/team", "собрать команду"], ["/режим leave", "выйти из очереди"]].map(([c, d]) => `<button data-copy="${c}"><code>${c}</code><small>${d}</small></button>`).join("")}</div></div>
    </div></section>`;
    $$("[data-copy]", view).forEach((b) => (b.onclick = () => copyText(b.dataset.copy, "Скопировано: " + b.dataset.copy)));
    $$(".md-seg button").forEach((b) => (b.onclick = () => { $$(".md-seg button").forEach((x) => x.classList.toggle("on", x === b)); $$(".md").forEach((c) => (c.hidden = b.dataset.mc && c.dataset.cat !== b.dataset.mc)); }));
  },

  // Старые ссылки (#/ranks стоит и в меню /donate на сервере) ведут в «Донат».
  ranks() { location.replace("#/donate"); },

  donate() {
    const all = BL.ranks, q = location.hash.split("?")[1];
    const VIP_TX = ["ic_m_pin_crown", "ic_v_radio", "clock", "ic_u_quests", "ic_v_horse_chat", "ic_m_gamepad"];
    const rub = (c) => Math.ceil(c / COINS.per_rub);
    const jump = [["ranks", "Привилегии", "ic_s_stardrop", `от ${all[0].price}₽`], ["vip", "VIP", "ic_m_pin_crown", `от ${BL.vip.week}₽`], ["coins", "Старкоины", "starcoin", "1₽ = 2"], ["cases", "Кейсы", "box_mega", `от ${Math.min(...BL.cases.map((c) => c.price))}₽`], ["shop", "Магазин", "ic_s_hyper", "за старкоины"]];
    const item = (c, [t, n, who, text, cd, own]) => { const p = own || c.price; return `<div class="si" style="--c:${c.color}"><span class="si-ic">${tx(t)}</span><div class="si-b"><b>${esc(n)}</b>${who ? `<em>${esc(who)}</em>` : ""}<small>${esc(text)}</small></div><div class="si-f"><span class="si-p">${tx("starcoin")}${p}</span><span class="si-r">≈ ${rub(p)}₽</span>${cd ? `<span class="si-cd" data-tip="Перезарядка">${tx("clock")}${cd} с</span>` : ""}</div></div>`; };
    view.innerHTML = `<section class="don-hero"><div class="don-float" aria-hidden="true">${["ic_h_perl", "ic_p_berserk", "ic_g_leon", "ic_s_stardrop", "ic_b_hyper", "box_mega", "box_ultra", "ic_g_spike"].map((t) => tx(t)).join("")}</div>
      <div class="wrap don-in"><div class="don-t"><span class="kicker">Поддержать сервер</span><h1 class="st">Донат</h1><p>Привилегии, VIP и старкоины. Покупка приходит на твой ник сама, даже если ты не в игре.</p></div>
      <nav class="don-nav">${jump.map(([id, n, t, s]) => `<button type="button" data-jump="${id}">${tx(t)}<b>${n}</b><small>${s}</small></button>`).join("")}</nav></div></section>

    <section class="section" id="d-ranks"><div class="wrap">
      ${sectionHead("Привилегии", "Каждая следующая включает всё из предыдущих. Можно взять навсегда или на 30 дней", "", "ic_s_stardrop")}
      <div class="rank-ladder don-ranks">${all.filter((r) => !r.off).map((r, i) => `<div class="card rank pop lift rk-${r.id} ${r.top ? "top" : ""}" style="--rc:${r.color};--d:${i * 40}ms">
        <div class="rk-head"><span class="rk-star">${tx("star_" + r.id)}</span>${rtag(r, "rk-tagbig")}<div class="rk-price"><b>${r.price}</b>₽</div></div>
        <div class="rk-store"><span data-tip="Строк в рюкзаке /backpack">${ic("case")}${r.backpack}</span>${r.ender ? `<span data-tip="Рядов в эндер-сундуке /ec">${ic("safe")}${r.ender}</span>` : ""}<span data-tip="Новых возможностей">${ic("bolt")}${r.perks.length}</span></div>
        <ul>${r.perks.map(([c, d]) => `<li><code>${esc(c)}</code><span>${esc(d)}</span></li>`).join("")}${i ? `<li class="inh">+ всё из «${esc(all[i - 1].name)}»</li>` : ""}</ul>
        <div class="rk-buy"><button class="btn buy-btn ${r.top ? "red" : ""}" data-buy="${r.id}"><small>Навсегда</small>${r.price}₽</button>${r.temp ? `<button class="btn blue buy-btn" data-buy="${r.id}-30d"><small>30 дней</small>${r.temp}₽</button>` : ""}</div></div>`).join("")}</div>
    </div></section>

    <section class="section" id="d-vip"><div class="wrap">
      ${sectionHead("VIP-подписка", "Работает вместе с любой привилегией. В игре: <kbd class='cmd'>/vip</kbd>", "", "ic_m_pin_crown")}
      <div class="card don-vip pop"><div class="dv-perks">${BL.vip.perks.map((t, i) => `<div class="dv-p"><span>${tx(VIP_TX[i % VIP_TX.length])}</span>${esc(t)}</div>`).join("")}</div>
        <div class="dv-buy"><button class="dv-plan" data-buy="vip7"><small>7 дней</small><b>${BL.vip.week}₽</b><span>Купить</span></button><button class="dv-plan best" data-buy="vip30"><i>Выгоднее</i><small>30 дней</small><b>${BL.vip.month}₽</b><span>Купить</span></button></div></div>
      <p class="don-note">Повторная покупка продлевает срок.</p>
    </div></section>

    <section class="section" id="d-cases"><div class="wrap">
      ${sectionHead("Кейсы", "Ключ приходит на твой ник, а открываешь кейс на сервере", "", "box_mega")}
      <div class="cs-grid">${BL.cases.filter((c) => !c.off).map(caseCard).join("")}</div>
    </div></section>

    <section class="section" id="d-coins"><div class="wrap">
      ${sectionHead("Старкоины", "Валюта магазина <kbd class='cmd'>/shop</kbd>. 1₽ = 2 старкоина", "", "starcoin")}
      <div class="card don-coins pop">
        <div class="dc-packs">${[50, 100, 250, 500, 1000].map((v, i) => `<button type="button" class="dc-pack ${v === 100 ? "on" : ""}" data-coins="${v}"><span class="dc-pile p${i}">${tx("starcoin").repeat(Math.min(5, i + 1))}</span><b>${v * 2}</b><small>${v}₽</small></button>`).join("")}</div>
        <div class="cc-row"><label class="cc-f"><span>Рубли</span><input id="ccRub" type="number" inputmode="numeric" min="50" max="10000" step="1" value="100"></label><span class="cc-eq">=</span><label class="cc-f"><span>Старкоины</span><input id="ccCoins" type="number" inputmode="numeric" min="100" max="20000" step="2" value="200"></label><button class="btn buy-btn" id="ccBuy">Купить за 100₽</button></div>
        <p class="hint" id="ccHint">От 50₽ до 10000₽ за одну покупку.</p></div>
    </div></section>

    <section class="section" id="d-shop"><div class="wrap">
      ${sectionHead("Магазин за старкоины", "Эти вещи покупаются в игре: <kbd class='cmd'>/shop</kbd>", "", "ic_s_hyper")}
      <div class="ds-tabs">${BL.shop.map((c, i) => `<button type="button" data-cat="${c.id}" class="${i ? "" : "on"}" style="--c:${c.color}">${tx(c.tx)}<b>${esc(c.name)}</b><small>${c.price ? `${c.items.length} шт. по ${c.price}` : `${c.items.length} шт.`}</small></button>`).join("")}</div>
      ${BL.shop.map((c, i) => `<div class="ds-pane" data-pane="${c.id}" ${i ? "hidden" : ""}><p class="ds-how">${tx(c.tx)}<span>${esc(c.how)}</span></p><div class="ds-grid">${c.items.map((x) => item(c, x)).join("")}</div></div>`).join("")}
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead("Как купить", "", "", "ic_m_bank")}
      <div class="don-steps">${[["ic_m_pin_shop", "Нажми «Купить»", "у привилегии, VIP или старкоинов"], ["ic_m_gamepad", "Впиши свой ник", "или ник друга, если это подарок"], ["ic_u_coins", "Выбери оплату", "покажем все способы, которые сейчас работают"], ["ic_s_stardrop", "Получи покупку", "она придёт сама, иногда нужно перезайти"]].map(([t, h, p], i) => `<div class="card dst pop"><span class="dst-n">${i + 1}</span>${tx(t)}<b>${h}</b><small>${p}</small></div>`).join("")}</div>
    </div></section>`;
    coinBox();
    $$(".cs").forEach((el) => { const c = BL.cases.find((x) => x.id === el.dataset.case); const set = (n) => { $$(".cs-q button", el).forEach((b) => b.classList.toggle("on", +b.dataset.n === n)); const b = $(".cs-buy", el); b.dataset.buy = n > 1 ? `${c.id}-x${n}` : c.id; b.textContent = `Купить за ${c.price * n}₽`; }; $$(".cs-q button", el).forEach((b) => (b.onclick = () => set(+b.dataset.n))); });
    livePrices("donate");
    const toSec = (id, smooth = true) => $("#d-" + id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    $$("[data-jump]").forEach((b) => (b.onclick = () => toSec(b.dataset.jump)));
    $$(".ds-tabs button").forEach((b) => (b.onclick = () => { $$(".ds-tabs button").forEach((x) => x.classList.toggle("on", x === b)); $$(".ds-pane").forEach((p) => (p.hidden = p.dataset.pane !== b.dataset.cat)); }));
    if (q) setTimeout(() => toSec(q, false), 30);
  },


  rewards() {
    const q = location.hash.split("?")[1];
    view.innerHTML = `${pageHero("Каждый день", "Награды", "Подарок дня на сервере и бесплатная рулетка раз в сутки.", "gift", "#ff5ec7")}
    <section class="section"><div class="wrap">
      ${sectionHead("Подарки дня", "<kbd class='cmd'>/подарки</kbd> · <kbd class='cmd'>/gifts</kbd> · <kbd class='cmd'>/daily</kbd>", "", "s_stardrop")}
      <div class="card gift-board pop"><div class="gift-row big">${BL.gifts.map((g, i) => giftCard(g, i)).join("")}</div>
        <div class="gift-rules"><span>${ic("check")}Один подарок в календарный день</span><span>${ic("check")}Пропуск не сжигает серию</span><span>${ic("check")}После 7-го дня — по кругу</span></div></div>
      <div id="wheel">${sectionHead("Рулетка", "Одно вращение каждые 24 часа, бесплатно", "", "box_small")}</div>
      <div class="reel-card pop" id="wheelBox"><p class="muted">Загружаем рулетку…</p></div>
    </div></section>`;
    if (q === "wheel") setTimeout(() => $("#wheel")?.scrollIntoView({ block: "start" }), 30);
    mountWheel($("#wheelBox"));
  },
  // Раздела «Команды» больше нет: старые ссылки ведут в гайд.
  commands() { location.replace("#/guide"); },

  faq() {
    view.innerHTML = `${pageHero("Вопросы", "FAQ", "Частые вопросы игроков. Не нашёл ответ — спроси в игре у стаффа.", "info", "#4cd964")}
    <section class="section"><div class="wrap narrow">
      <div class="acc">${BL.faq.map((f, i) => `<details class="card acc-i pop" style="--d:${i * 30}ms" ${i ? "" : "open"}><summary><span class="qn has-tx">${tx(FAQ_TX[i % FAQ_TX.length])}</span>${esc(f.q)}<span class="pm"></span></summary><p>${esc(f.a)}</p></details>`).join("")}</div>
    </div></section>`;
  },

  async news() {
    view.innerHTML = `${pageHero("Что нового", "Новости", "Обновления сервера, события и исправления.", "sparkle", "#ffc93c")}
    <section class="section"><div class="wrap narrow"><div class="timeline" id="nl">${skeleton(3)}</div></div></section>`;
    const list = await newsList();
    $("#nl").innerHTML = list.length ? list.map((n, i) => `<div class="tl-i"><span class="tl-dot ${esc(n.tag)}"></span>${newsCard(n, i)}</div>`).join("") : `<div class="card empty-st">${ic("info")}Новостей пока нет.</div>`;
  },

  start() { location.replace("#/guide?start"); },

  register() {
    if (me) return go("#/cabinet");
    view.innerHTML = `<section class="auth"><form class="card auth-card pop" id="f" novalidate>
      <img class="auth-logo" src="logo.png" alt="">
      <h1>Регистрация</h1><p class="muted" style="margin:0">Аккаунт для сайта и лаунчера.</p>
      <div class="field"><label for="login">Логин</label><input id="login" autocomplete="username" maxlength="16" required><span class="hint">3–16 символов: латиница, цифры, _</span></div>
      <div class="field"><label for="email">Почта</label><input id="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="pw">Пароль</label><div class="pw-wrap"><input id="pw" type="password" autocomplete="new-password" required><button type="button" class="eye" data-eye="pw" aria-label="Показать пароль">👁</button></div><div class="pw-meter"><i id="meter"></i></div><span class="hint" id="pwHint">Минимум 8 символов</span></div>
      <div class="field"><label for="pw2">Повтори пароль</label><input id="pw2" type="password" autocomplete="new-password" required></div>
      <label class="check"><input type="checkbox" id="agree"><span class="cb"></span><span>Я согласен с правилами сервера.</span></label>
      <div class="form-error" id="err" hidden></div>
      <button class="btn wide" style="margin-top:18px" id="sub">Создать аккаунт</button>
      <div class="form-foot">Уже есть аккаунт? <a href="#/login">Войти</a></div>
    </form></section>`;
    const pw = $("#pw");
    pw.addEventListener("input", () => {
      const v = pw.value; let score = 0;
      if (v.length >= 8) score++; if (v.length >= 12) score++; if (/[A-ZА-Я]/.test(v) && /[a-zа-я]/.test(v)) score++; if (/\d/.test(v)) score++; if (/[^\w]/.test(v)) score++;
      const colors = ["#ff4d5e", "#ff4d5e", "#ffc93c", "#ffc93c", "#4cd964", "#4cd964"];
      $("#meter").style.width = `${(score / 5) * 100}%`; $("#meter").style.background = colors[score];
      $("#pwHint").textContent = ["Минимум 8 символов", "Слабый", "Средний", "Хороший", "Надёжный", "Отличный"][score];
    });
    $("#f").addEventListener("submit", async (e) => {
      e.preventDefault();
      const err = $("#err"); err.hidden = true;
      const show = (m) => { err.textContent = m; err.hidden = false; $("#f").classList.remove("shake"); void $("#f").offsetWidth; $("#f").classList.add("shake"); };
      if ($("#pw").value !== $("#pw2").value) return show("Пароли не совпадают");
      if (!$("#agree").checked) return show("Подтверди согласие с правилами");
      $("#sub").disabled = true;
      try {
        const r = await api("/auth/register", { method: "POST", body: { login: $("#login").value, email: $("#email").value, password: $("#pw").value, client: "site" } });
        token = r.token; me = r.account; save("token", token); renderNav();
        toast("Аккаунт создан! Теперь скачай лаунчер.");
        go("#/cabinet");
      } catch (ex) { show(ex.message); } finally { $("#sub").disabled = false; }
    });
  },

  login() {
    if (me) return go("#/cabinet");
    view.innerHTML = `<section class="auth"><form class="card auth-card pop" id="f" novalidate>
      <img class="auth-logo" src="logo.png" alt="">
      <h1>Вход</h1><p class="muted" style="margin:0">Логин или почта и пароль от аккаунта BrawlLegends.</p>
      <div class="field"><label for="login">Логин или почта</label><input id="login" autocomplete="username" required></div>
      <div class="field"><label for="pw">Пароль</label><div class="pw-wrap"><input id="pw" type="password" autocomplete="current-password" required><button type="button" class="eye" data-eye="pw" aria-label="Показать пароль">👁</button></div></div>
      <div class="form-error" id="err" hidden></div>
      <button class="btn wide" style="margin-top:18px" id="sub">Войти</button>
      <div class="form-foot">Нет аккаунта? <a href="#/register">Зарегистрироваться</a></div>
    </form></section>`;
    $("#f").addEventListener("submit", async (e) => {
      e.preventDefault();
      const err = $("#err"); err.hidden = true; $("#sub").disabled = true;
      try {
        const r = await api("/auth/login", { method: "POST", body: { login: $("#login").value, password: $("#pw").value, client: "site" } });
        token = r.token; me = r.account; save("token", token); renderNav(); go("#/cabinet");
      } catch (ex) { err.textContent = ex.message; err.hidden = false; $("#f").classList.remove("shake"); void $("#f").offsetWidth; $("#f").classList.add("shake"); } finally { $("#sub").disabled = false; }
    });
  },

  async cabinet() {
    if (!token) return go("#/login");
    try { me = await api("/me"); } catch { return go("#/login"); }
    renderNav();
    const since = new Date(me.created_at * 1000).toLocaleDateString("ru-RU");
    const mc = me.minecraft;
    const goal = load("goal");
    view.innerHTML = `<section class="section"><div class="wrap"><div class="cab">
      <aside class="card profile pop">
        <div class="pf-bg"></div>
        <img class="skin" id="pfSkin" src="${mc ? `https://mc-heads.net/body/${mc.uuid}/120` : "logo.png"}" alt="">
        <h3 style="font-size:24px">${esc(me.login)}</h3><div class="pf-tags">${roleBadge(me.role)}${rankTags(me, true)}</div>
        <span class="pf-badge ok">${ic("user")}Ник в игре: ${esc(me.game_name || me.login)}</span>
        <div class="kv">
          <div><span>Почта</span><b>${esc(me.email)}</b></div>
          <div><span>С нами с</span><b>${since}</b></div>
          <div><span>Ник в игре</span><b>${esc(me.game_name || me.login)}</b></div>
        </div>
        ${isStaffAdmin() ? `<a class="btn blue wide" style="margin-top:18px" href="#/admin">Админка</a>` : ""}
        <a class="btn wide" style="margin-top:18px" href="${SITE.launcher}">${ic("download")}Скачать лаунчер</a>
        <button class="btn ghost wide" style="margin-top:10px" id="logout">Выйти</button>
      </aside>
      <div class="grid" style="align-content:start">
        <div class="card notice ok pop">${ic("check")}<div>Твой ник в игре — <b>${esc(me.game_name || me.login)}</b>. Скачай лаунчер, войди этим аккаунтом и жми «Играть».</div></div>
        <div class="grid">
          <div class="card pop"><h3 class="ch">${ic("route")}Мой путь</h3>${goal && BL.gods[goal] ? `<div class="mini-goal">${godEmblem(goal, "sm")}<div><b>${esc(BL.gods[goal].name)}</b><div class="muted tiny">${TREE.pathTo(goal).length} ступеней маршрута</div></div><a class="btn sm blue" href="#/tree">Открыть</a></div>` : `<p class="muted" style="margin:0">Цель не выбрана. <a href="#/tree">Выбрать бога</a></p>`}</div>
        </div>
        ${skinCardHtml()}
        <div class="card pop"><h3 class="ch">${tx("s_shop", "ch-tx")}Мои покупки</h3><div id="myOrders" class="orders"><div class="sk"><i></i><i></i></div></div></div>
        <form class="card pop" id="pwf" novalidate>
          <h3 class="ch">${ic("user")}Сменить пароль</h3>
          <div class="grid g2"><div class="field"><label for="old">Текущий пароль</label><input id="old" type="password" autocomplete="current-password"></div>
          <div class="field"><label for="npw">Новый пароль</label><input id="npw" type="password" autocomplete="new-password"></div></div>
          <div class="form-error" id="perr" hidden></div>
          <button class="btn blue" style="margin-top:14px" id="psub">Сохранить</button>
          <div class="hint" style="margin-top:8px">После смены пароля другие устройства и лаунчер выйдут из аккаунта.</div>
        </form>
      </div>
    </div></div></section>`;
    $("#logout").onclick = logout;
    $("#pwf").addEventListener("submit", async (e) => {
      e.preventDefault(); const err = $("#perr"); err.hidden = true; $("#psub").disabled = true;
      try {
        const r = await api("/auth/password", { method: "POST", body: { old_password: $("#old").value, new_password: $("#npw").value } });
        token = r.token; save("token", token); toast("Пароль изменён"); $("#old").value = $("#npw").value = "";
      } catch (ex) { err.textContent = ex.message; err.hidden = false; } finally { $("#psub").disabled = false; }
    });
    bindSkin();
    api("/me/orders").then((l) => { const b = $("#myOrders"); if (b) b.innerHTML = l.length ? l.map((p) => orderCard(p)).join("") : `<p class="muted" style="margin:0">Покупок пока нет. <a href="#/ranks">Привилегии</a></p>`; }).catch(() => { const b = $("#myOrders"); if (b) b.innerHTML = `<p class="muted" style="margin:0">Покупки появятся здесь.</p>`; });
  },

  async admin() {
    if (!token) return go("#/login");
    try { me = await api("/me"); } catch { return go("#/login"); }
    renderNav();
    if (!isStaffAdmin()) {
      view.innerHTML = `<section class="section"><div class="wrap narrow"><div class="card empty-st">${ic("crown")}Админка доступна только команде проекта.</div></div></section>`;
      return;
    }
    view.innerHTML = `${pageHero(ROLES[me.role], "Админка", "Игроки, заказы, цены, рулетка, новости и лаунчер в одном месте.", "admin", me.role === "owner" ? "#ff5d73" : "#ffc93c")}
    <section class="section"><div class="wrap" id="adm">${skeleton(3)}</div></section>`;
    let D;
    try { D = await api("/admin/overview"); } catch (ex) { $("#adm").innerHTML = `<div class="card empty-st">${ic("warn")}${esc(ex.message)}</div>`; return; }
    const owner = D.my_role === "owner";
    const RANK = { owner: 0, tadmin: 1, curator: 2, admin: 3, stbuilder: 4, builder: 5, stmoder: 6, moder: 7, sthelper: 8, helper: 9 };
    const myNicks = [me.login, me.game_name, me.minecraft?.name].filter(Boolean).map((x) => x.toLowerCase()), mainOwner = owner && myNicks.includes("kwaki4_");
    const canEdit = (x) => !myNicks.includes(x.nick.toLowerCase()) && (mainOwner || (x.role !== "owner" && (owner || (RANK[x.role] ?? 99) > (RANK[D.my_role] ?? 99))));
    const canGive = (k) => mainOwner || (k !== "owner" && (owner || RANK[k] > (RANK[D.my_role] ?? 99)));
    let news = (D.news || []).map((n) => ({ date: n.date || "", tag: n.tag || "update", title: n.title || "", text: n.text || "" }));
    const date = (t) => new Date(t * 1000).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const staffHtml = (list) => list.map((x) => `<div class="adm-staff-row"><b>${esc(x.nick)}</b>${roleBadge(x.role)}${canEdit(x) ? `<button class="btn ghost sm" data-unrole="${esc(x.nick)}">Снять</button>` : ""}</div>`).join("") || `<p class="muted">Пока никого.</p>`;
    const newsHtml = () => news.map((n, i) => `<div class="adm-news" data-i="${i}">
        <div class="adm-news-top"><input class="an-title" placeholder="Заголовок" value="${esc(n.title)}" maxlength="120">
          <select class="an-tag">${[["update", "Обновление"], ["event", "Событие"], ["fix", "Исправление"]].map(([v, t]) => `<option value="${v}"${n.tag === v ? " selected" : ""}>${t}</option>`).join("")}</select>
          <input class="an-date" placeholder="Дата (15 ноября)" value="${esc(n.date)}" maxlength="40"></div>
        <textarea class="an-text" rows="3" placeholder="Текст новости" maxlength="2000">${esc(n.text)}</textarea>
        <div class="adm-news-act"><button class="btn ghost sm" data-up="${i}" ${i === 0 ? "disabled" : ""}>↑</button><button class="btn ghost sm" data-down="${i}" ${i === news.length - 1 ? "disabled" : ""}>↓</button><button class="btn ghost sm danger" data-del="${i}">Удалить</button></div>
      </div>`).join("") || `<p class="muted">Новостей нет — добавь первую.</p>`;
    const TABS = [["home", "Обзор", "trophy"], ["players", "Игроки", "g_basics"], ["orders", "Заказы", "goldcoin"], ["shop", "Цены", "s_shop"], ["wheel", "Рулетка", "box_small"], ["promo", "Промокоды", "titul"], ["game", "Сервер", "ic_m_gamepad"], ["news", "Новости", "ic_u_quests"], ["site", "Сайт", "g_quests"], ["launcher", "Лаунчер", "ic_powerpoint"], ["staff", "Команда", "g_basics"], ["log", "Журнал", "ic_u_guide"]];
    const pane = (id, html) => `<div class="ap" data-ap="${id}" hidden>${html}</div>`;
    $("#adm").innerHTML = `<div class="adm-wrap"><nav class="adm-tabs" aria-label="Разделы админки">${TABS.map(([id, n, t]) => `<button type="button" data-at="${id}">${tx(t)}<span>${n}</span></button>`).join("")}</nav><div class="adm-main">
      ${pane("home", `<div id="stBox">${skeleton(2)}</div>`)}
      ${pane("players", `<div class="card"><h3 class="ch">${ic("user")}Аккаунты <small class="muted">${D.accounts.length}</small></h3>
        <div class="adm-row"><input id="accQ" placeholder="Поиск по логину, игровому нику или Minecraft" style="flex:1"><select id="accF"><option value="">Все</option><option value="rank">С привилегией</option><option value="staff">Команда</option><option value="new">Новые за 7 дней</option></select><button type="button" class="btn ghost sm" id="accCsv">Скачать список</button></div>
        <div class="adm-acc tall" id="accList"></div></div><div class="card" style="margin-top:16px"><h3 class="ch">${ic("warn")}Баны</h3><div class="adm-acc" id="banList"></div></div>`)}
      ${pane("orders", `<div class="card"><h3 class="ch">${tx("goldcoin", "ch-tx")}Заказы</h3><div class="adm-row"><input id="orQ" placeholder="Ник, номер заказа или товар" style="flex:1"><select id="orF"><option value="">Все</option><option value="paid">Ждут выдачи</option><option value="delivered">Выданы</option><option value="created">Не оплачены</option><option value="canceled">Отменены</option><option value="demo_paid">Тестовые</option></select><button type="button" class="btn ghost sm" id="orCsv">Скачать таблицу</button></div><div class="adm-acc tall" id="orList"></div></div>`)}
      ${pane("shop", `<div class="card"><h3 class="ch">${tx("s_shop", "ch-tx")}Цены в магазине</h3><p class="hint">Меняются на сайте сразу. Снятый с продажи товар исчезает со страницы, но оплаченные заказы всё равно выдаются.</p><div id="pcBox"></div></div>`)}
      ${pane("wheel", `<div class="card"><h3 class="ch">${tx("box_small", "ch-tx")}Призы рулетки</h3><div id="whBox"></div></div>`)}
      ${pane("promo", `<div class="card pop"><h3 class="ch">${ic("sparkle")}Промокоды <small class="muted">награды в игре и скидки в магазине</small></h3>
        <form id="prForm">
          <div class="adm-row"><input id="prCode" placeholder="КОД" maxlength="24" style="text-transform:uppercase">
            <select id="prKind"><option value="reward">Награда в игре</option><option value="discount">Скидка в магазине</option></select>
            <input id="prMax" type="number" min="0" placeholder="Лимит активаций (пусто — без лимита)">
            <input id="prDays" type="number" min="0" placeholder="Дней действует (пусто — всегда)"></div>
          <div id="prRewardBox">
            <input id="prReward" placeholder="Что получит игрок (увидит в чате), например: 1000 монет" maxlength="120" style="width:100%;margin-top:8px">
            <textarea id="prCmds" rows="3" placeholder="Команды консоли, по одной в строке. {nick} — ник игрока" style="width:100%;margin-top:8px"></textarea>
            <div class="adm-row" style="flex-wrap:wrap;gap:6px"><span class="muted tiny">Шаблоны:</span>
              <button type="button" class="btn ghost sm" data-tpl="eco give {nick} 1000">Монеты</button>
              <button type="button" class="btn ghost sm" data-tpl="points give {nick} 100">Поинты</button>
              <button type="button" class="btn ghost sm" data-tpl="minecraft:give {nick} diamond 16">Предмет</button>
              <button type="button" class="btn ghost sm" data-tpl="lp user {nick} parent addtemp sub 7d accumulate">VIP на 7 дней</button></div>
          </div>
          <div id="prDiscBox" hidden><div class="adm-row"><input id="prPct" type="number" min="1" max="90" placeholder="Скидка, %"><input id="prProd" placeholder="Товары: id через запятую (пусто — все)"></div></div>
          <div class="adm-row"><button class="btn blue">Сохранить промокод</button><button type="button" class="btn ghost" id="prReset">Очистить</button></div>
          <div class="form-error" id="prErr" hidden></div>
        </form>
        <div id="prList" class="adm-acc" style="margin-top:12px">${skeleton(1)}</div>
        <p class="hint">Награду игрок получает в игре командой <code>/promo КОД</code> (один раз на игрока). Скидку вводят при покупке в магазине сайта.</p>
      </div>`)}
      ${pane("game", `<div class="card"><h3 class="ch">${ic("sparkle")}Выдать игроку</h3><form id="gvForm"><div class="adm-row"><input id="gvNick" placeholder="Ник" maxlength="16"><select id="gvWhat"><option value="coins">Голдкоины</option><option value="stars">Старкоины</option><option value="vip">VIP, дней</option>${BL.cases.map((c) => `<option value="${c.id.slice(5)}">Ключ: ${esc(c.name)}</option>`).join("")}</select><input id="gvN" type="number" min="1" value="1" style="max-width:120px"><button class="btn blue">Выдать</button></div><div class="form-error" id="gvErr" hidden></div></form><p class="hint">За раз: до 100 000 голдкоинов, 10 000 старкоинов, 90 дней VIP или 20 ключей. Каждая выдача видна в журнале.</p></div>
        <div class="card" style="margin-top:16px"><h3 class="ch">${ic("warn")}Объявление в чат сервера</h3><form id="sayForm"><div class="adm-row"><input id="sayText" maxlength="200" placeholder="Например: через 10 минут начнётся ивент в Бравлеции" style="flex:1"><button class="btn blue">Отправить</button></div><div class="form-error" id="sayErr" hidden></div></form></div>`)}
      ${pane("news", `<div class="card pop"><h3 class="ch">${ic("sparkle")}Новости <small class="muted">сайт + лаунчер</small></h3>
          <div id="anList">${newsHtml()}</div>
          <div class="adm-row"><button class="btn ghost" id="anAdd">${ic("sparkle")}Добавить новость</button><button class="btn blue" id="anSave">Сохранить новости</button></div>
          <div class="form-error" id="anErr" hidden></div>
        </div>`)}
      ${pane("site", `<div class="card"><h3 class="ch">${ic("warn")}Полоса сверху сайта</h3><div id="sbBox"></div></div>`)}
      ${pane("launcher", `<div class="card pop"><h3 class="ch">${ic("bolt")}Лаунчер <small class="muted">тексты, объявление и свои окна — лаунчер подхватит при запуске</small></h3>
        <div id="lcBox">${skeleton(1)}</div>
      </div>`)}
      ${pane("staff", `<div class="card pop"><h3 class="ch">${ic("user")}Команда проекта</h3>
            <div id="stList">${staffHtml(D.staff)}</div>
            <form class="adm-row" id="stForm"><input id="stNick" placeholder="Ник игрока" maxlength="32"><select id="stRole">${["helper", "sthelper", "moder", "stmoder", "builder", "stbuilder", "admin", "curator", "tadmin", "owner"].filter(canGive).map((k) => `<option value="${k}">${ROLES[k]}</option>`).join("")}</select><button class="btn blue sm">Назначить</button></form><div class="form-error" id="stErr" hidden></div>
            ${owner ? "" : `<p class="hint">Роль того, кто не ниже тебя по званию, меняет только Создатель.</p>`}
          </div>`)}
      ${pane("log", `<div class="card"><h3 class="ch">${ic("book")}Журнал <small class="muted">кто и что менял</small></h3><input id="lgQ" placeholder="Поиск: ник, действие" style="width:100%;margin-bottom:10px"><div class="adm-acc tall" id="lgList"></div></div>`)}
    </div></div>`;
    const inp = (id, fn, ms = 250) => { let t; $(id).addEventListener("input", () => { clearTimeout(t); t = setTimeout(fn, ms); }); };
    const fail = (sel, ex) => { const e = $(sel); e.textContent = ex.message; e.hidden = false; };
    const csv = (name, rows) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + rows.map((x) => x.map((v) => `"${String(v ?? "").replace(/^[=+@-]/, "'$&").replace(/"/g, '""')}"`).join(";")).join("\r\n")], { type: "text/csv" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
    const prodName = (id) => (BL.ranks.find((x) => x.id === id) || vipItem(id) || coinItem(id) || caseItem(id) || tempItem(id))?.name || id;
    const STAT = { created: "не оплачен", paid: "ждёт выдачи", delivered: "выдан", canceled: "отменён", external: "EasyDonate", demo_paid: "тест" };
    const orderRow = (p) => `<div class="adm-acc-row"><div><b>${esc(p.nick)}</b> · ${esc(prodName(p.product))} · ${esc(p.amount)} ${p.currency === "RUB" ? "₽" : "€"} <span class="ost ${p.status}">${STAT[p.status] || p.status}</span><div class="muted tiny">${date(p.created_at)} · ${esc(p.provider)} · ${esc(p.id)}${p.error ? ` · ${esc(p.error)}` : ""}</div></div><span>${p.provider !== "demo" && ["created", "paid"].includes(p.status) ? `<button class="btn ghost sm" data-oa="retry" data-id="${esc(p.id)}">${p.status === "paid" ? "Выдать ещё раз" : "Проверить оплату"}</button> <button class="btn ghost sm${p.status === "created" ? " danger" : ""}" data-oa="${p.status === "paid" ? "delivered" : "cancel"}" data-id="${esc(p.id)}">${p.status === "paid" ? "Выдано вручную" : "Отменить"}</button>` : ""}</span></div>`;
    const none = (t) => `<p class="muted">${t}</p>`;
    const LOADERS = {
      async home() {
        const v = await api("/admin/stats"); const bars = (a, name) => { const m = Math.max(1, ...a); return `<div class="card"><h4 class="sb-h">${name} <b>${a.reduce((x, y) => x + y, 0)}</b> <small class="muted">за 14 дней</small></h4><div class="sb-bars">${a.map((n, k) => `<i style="--v:${n / m}" data-tip="${new Date((v.now - (13 - k) * 86400) * 1000).toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}: ${n}"></i>`).join("")}</div></div>`; };
        const money = Object.entries(v.money || {}).map(([c, m]) => `${Math.round(m.month).toLocaleString("ru-RU")} ${c === "RUB" ? "₽" : "€"}`).join(" + ") || "0 ₽";
        const srv = (await servers())[0]?.status || {};
        const card = (n, t, tab) => `<button type="button" class="card sb-c" ${tab ? `data-go="${tab}"` : "disabled"}><b>${n}</b><span>${t}</span></button>`;
        const warn = [v.waiting ? `<b>${v.waiting}</b> ${plural(v.waiting, "оплаченный заказ ждёт", "оплаченных заказа ждут", "оплаченных заказов ждут")} выдачи.` : "", v.demo_mode ? "Оплата в тестовом режиме: деньги не списываются." : "", v.delivery_ready ? "" : "Сайт не связан с сервером: выдача и объявления в игру не работают, пока на Render не задан ключ панели PANEL_API_KEY."].filter(Boolean);
        $("#stBox").innerHTML = `${warn.map((w) => `<div class="callout warn" style="margin-bottom:10px">${ic("warn")}<span>${w}</span></div>`).join("")}
          <div class="sb-g">${card(srv.online ? `${srv.players ?? 0}` : "—", srv.online ? "сейчас на сервере" : "сервер выключен")}${card(v.accounts, "аккаунтов", "players")}${card(v.sessions, "заходили недавно")}${card(money, "донат за 30 дней", "orders")}${card(v.orders, "покупок всего", "orders")}${card(v.spins, "вращений рулетки", "wheel")}${card(v.unclaimed, "призов не забрали", "wheel")}${card(v.bans, "записей в банах", "players")}</div>
          <div class="grid g2" style="margin-top:14px">${bars(v.reg_days, "Новые аккаунты")}${bars(v.spin_days, "Рулетка")}</div>`;
        $$("[data-go]").forEach((b) => (b.onclick = () => show(b.dataset.go)));
      },
      async players() {
        $("#accList").innerHTML = accRows();
        const l = await api("/admin/bans"); $("#banList").innerHTML = l.map((b) => `<div class="adm-acc-row"><div><b>${esc(b.key)}</b> <span class="muted tiny">${b.mail ? "почта" : "логин"} · ${date(b.at)}</span></div><button class="btn ghost sm" data-unban="${b.id}">Снять бан</button></div>`).join("") || none("Банов нет.");
      },
      async orders() { ORD = await api(`/admin/orders?status=${$("#orF").value}&q=${encodeURIComponent($("#orQ").value.trim())}`); $("#orList").innerHTML = ORD.map(orderRow).join("") || none("Заказов нет."); },
      async shop() { drawPrices(await api("/admin/prices")); },
      async wheel() { drawWheel(await api("/admin/wheel")); },
      async site() { drawSite((await api("/site")).banner || {}); },
      async log() { const l = await api(`/admin/log?q=${encodeURIComponent($("#lgQ").value.trim())}`); $("#lgList").innerHTML = l.map((x) => `<div class="adm-acc-row"><div><b>${esc(x.who)}</b> · ${esc(x.action)}<div class="muted tiny">${esc(x.detail)}</div></div><span class="muted tiny">${date(x.at)}</span></div>`).join("") || none("Записей пока нет."); },
    };
    let ORD = [];
    const run = async (id) => { try { await LOADERS[id]?.(); } catch (ex) { toast(ex.message, "warn"); } };
    const show = (id) => { if (!TABS.some((t) => t[0] === id)) id = "home"; $$(".adm-tabs button").forEach((b) => b.classList.toggle("on", b.dataset.at === id)); $$(".ap").forEach((p) => (p.hidden = p.dataset.ap !== id)); save("admTab", id); run(id); };
    $$(".adm-tabs button").forEach((b) => (b.onclick = () => show(b.dataset.at)));

    // ---------- цены ----------
    const drawPrices = (l) => {
      $("#pcBox").innerHTML = `<form id="pcForm"><div class="prt"><div class="prr prr-hd"><span>Товар</span><span>Рубли</span><span>Евро</span><span>Продаётся</span></div>${l.map((p) => `<div class="prr${p.changed ? " ch" : ""}" data-id="${esc(p.id)}"><span><b>${esc(p.name)}</b>${p.changed ? `<small>было ${p.base_rub}₽</small>` : ""}</span><input type="number" class="pr" step="1" min="1" value="${p.price_rub}" aria-label="Цена в рублях"><input type="number" class="pe" step="0.01" min="0.1" value="${p.price_eur ?? ""}" aria-label="Цена в евро"><input type="checkbox" class="po" ${p.off ? "" : "checked"} aria-label="Продаётся"></div>`).join("")}</div><div class="form-error" id="pcErr" hidden></div><div class="adm-row"><button class="btn blue">Сохранить цены</button><button type="button" class="btn ghost" id="pcReset">Вернуть исходные</button></div></form>`;
      const send = async (body) => { $("#pcErr").hidden = true; try { drawPrices(await api("/admin/prices", { method: "PUT", body })); shopCache = null; livePrices("-"); toast("Цены сохранены"); } catch (ex) { fail("#pcErr", ex); } };
      $("#pcForm").onsubmit = (e) => { e.preventDefault(); send(Object.fromEntries($$(".prr[data-id]").map((x) => [x.dataset.id, { price_rub: +$(".pr", x).value, price_eur: $(".pe", x).value ? +$(".pe", x).value : null, off: !$(".po", x).checked }]))); };
      $("#pcReset").onclick = () => confirm("Вернуть все цены как в настройках сайта?") && send({});
    };

    // ---------- рулетка ----------
    const drawWheel = (w) => {
      const c = w.cfg; let P = c.prize.map((p) => ({ ...p }));
      const read = () => { P = $$(".wh-r[data-i]").map((x) => ({ name: $(".wn", x).value.trim(), icon: $(".wi", x).value, weight: Math.max(0, Math.round(+$(".ww", x).value || 0)), commands: $(".wc", x).value.split("\n").map((t) => t.trim()).filter(Boolean) })); };
      const odds = () => { const sum = $$(".ww").reduce((a, x) => a + (+x.value || 0), 0) || 1; $$(".wh-r[data-i]").forEach((x) => ($(".wp", x).textContent = pct(($(".ww", x).value || 0) / sum * 100))); };
      const list = () => { $("#whList").innerHTML = P.map((p, i) => `<div class="wh-r" data-i="${i}"><input class="wn" maxlength="40" value="${esc(p.name)}" placeholder="Название"><select class="wi">${[["coin", "монета"], ["star", "старкоин"], ["drop", "стардроп"], ["key", "ящик"]].map(([k, n]) => `<option value="${k}"${k === p.icon ? " selected" : ""}>${n}</option>`).join("")}</select><input class="ww" type="number" min="0" value="${p.weight}" aria-label="Вес"><em class="wp"></em><textarea class="wc" rows="1" placeholder="eco give {nick} 100">${esc(p.commands.join("\n"))}</textarea><button type="button" class="btn ghost sm danger" data-wd="${i}" aria-label="Удалить приз">✕</button></div>`).join(""); odds(); };
      $("#whBox").innerHTML = `<div class="adm-row"><label class="wh-l"><input type="checkbox" id="whOn" ${c.enabled ? "checked" : ""}> рулетка включена</label><label class="wh-l">Крутить раз в <input id="whCd" type="number" min="1" max="720" value="${c.cooldown_hours}"> ч</label><label class="wh-l">Код живёт <input id="whDays" type="number" min="1" max="60" value="${c.code_days}"> дн.</label></div>
        <div class="wh-t"><div class="wh-r wh-hd"><span>Приз</span><span>Картинка</span><span>Вес</span><span>Шанс</span><span>Команды, {nick} — ник</span><span></span></div><div id="whList"></div></div><div class="form-error" id="whErr" hidden></div>
        <div class="adm-row"><button type="button" class="btn ghost" id="whAdd">Добавить приз</button><button type="button" class="btn blue" id="whSave">Сохранить рулетку</button>${w.custom ? `<button type="button" class="btn ghost" id="whReset">Вернуть исходную</button>` : ""}</div>
        <h4 style="margin:20px 0 8px">Последние вращения</h4><div class="adm-acc">${w.last.map((x) => `<div class="adm-acc-row"><div><b>${esc(x.nick)}</b> · ${esc(x.prize)}</div><span class="muted tiny">${x.redeemed ? "забрал" : x.expires_at * 1000 < Date.now() ? "сгорел" : "не забрал"} · ${date(x.at)}</span></div>`).join("") || none("Ещё никто не крутил.")}</div>`;
      list();
      $("#whList").oninput = (e) => e.target.classList.contains("ww") && odds();
      $("#whList").onclick = (e) => { const b = e.target.closest("[data-wd]"); if (b) { read(); P.splice(+b.dataset.wd, 1); list(); } };
      $("#whAdd").onclick = () => { read(); P.push({ name: "", icon: "coin", weight: 1, commands: [] }); list(); };
      const send = async (body) => { $("#whErr").hidden = true; try { drawWheel(await api("/admin/wheel", { method: "PUT", body })); toast("Рулетка сохранена"); } catch (ex) { fail("#whErr", ex); } };
      $("#whSave").onclick = () => { read(); send({ enabled: $("#whOn").checked, cooldown_hours: +$("#whCd").value, code_days: +$("#whDays").value, prize: P }); };
      const rs = $("#whReset"); if (rs) rs.onclick = () => confirm("Вернуть исходные призы и шансы?") && send(null);
    };

    // ---------- полоса на сайте ----------
    const drawSite = (b) => {
      $("#sbBox").innerHTML = `<form id="sbForm"><div class="adm-row"><label class="wh-l"><input type="checkbox" id="sbOn" ${b.on ? "checked" : ""}> показывать</label><select id="sbKind">${[["info", "Жёлтая"], ["event", "Фиолетовая, ивент"], ["warn", "Красная, важно"]].map(([k, n]) => `<option value="${k}"${k === b.kind ? " selected" : ""}>${n}</option>`).join("")}</select><label class="wh-l">Скрыть через <input id="sbH" type="number" min="0" max="2160" value="0"> ч <small class="muted">(0 — не скрывать)</small></label></div>
        <div class="adm-row"><input id="sbText" maxlength="200" placeholder="Текст" value="${esc(b.text || "")}" style="flex:1"><input id="sbUrl" maxlength="300" placeholder="Ссылка, если нужна" value="${esc(b.url || "")}"></div><div class="form-error" id="sbErr" hidden></div><div class="adm-row"><button class="btn blue">Сохранить</button></div>${b.until ? `<p class="hint">Сейчас показывается до ${date(b.until)}.</p>` : ""}</form>`;
      $("#sbForm").onsubmit = async (e) => { e.preventDefault(); $("#sbErr").hidden = true; try { const v = await api("/admin/site", { method: "PUT", body: { on: $("#sbOn").checked, text: $("#sbText").value, url: $("#sbUrl").value, kind: $("#sbKind").value, hours: +$("#sbH").value || 0 } }); drawSite(v.banner); siteBar(v.banner); toast("Сохранено"); } catch (ex) { fail("#sbErr", ex); } };
    };

    const accList = () => { const q = $("#accQ").value.trim().toLowerCase(), f = $("#accF").value, week = Date.now() / 1000 - 7 * 86400; return D.accounts.filter((a) => (!q || [a.login, a.game_name, a.minecraft].some((x) => x && x.toLowerCase().includes(q))) && (!f || (f === "rank" ? a.rank || a.vip : f === "staff" ? a.role : a.created_at > week))); };
    function accRows() { return accList().slice(0, 300).map((a) => `<div class="adm-acc-row acc" data-login="${esc(a.login)}"><button type="button" class="acc-h"><b>${esc(a.login)}</b>${roleBadge(a.role)}${rankTags(a)}<span class="muted tiny">${esc(a.game_name && a.game_name !== a.login ? "в игре: " + a.game_name + " · " : "")}с ${date(a.created_at)}</span></button></div>`).join("") || none("Никого не нашлось."); }
    const redrawAcc = () => { $("#accList").innerHTML = accRows(); };
    inp("#accQ", redrawAcc, 120); $("#accF").onchange = redrawAcc;
    $("#accCsv").onclick = () => csv("igroki.csv", [["Логин", "Ник в игре", "Minecraft", "Роль", "Привилегия", "VIP", "Создан"], ...accList().map((a) => [a.login, a.game_name, a.minecraft, ROLES[a.role] || "", BL.ranks.find((x) => x.id === a.rank)?.name || "", a.vip ? "да" : "", date(a.created_at)])]);
    const openPlayer = async (row) => {
      const login = row.dataset.login, had = $(".acc-d", row); if (had) return had.remove();
      $$(".acc-d").forEach((x) => x.remove());
      let v; try { v = await api("/admin/player/" + encodeURIComponent(login)); } catch (ex) { return toast(ex.message, "warn"); }
      const sm = (t, l) => `<div><h5>${t}</h5>${l.join("") || `<p class="muted tiny">Пусто</p>`}</div>`;
      row.insertAdjacentHTML("beforeend", `<div class="acc-d"><div class="adm-row"><label class="wh-l">Донат на сайте <select class="ar"><option value="">нет</option>${BL.ranks.map((x) => `<option value="${x.id}"${x.id === v.rank ? " selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label><label class="wh-l"><input type="checkbox" class="av" ${v.vip ? "checked" : ""}> VIP</label><button class="btn blue sm" data-act="rank">Сохранить донат</button><button class="btn ghost sm" data-act="respin">Дать вращение</button><button class="btn ghost sm" data-act="logout">Завершить входы</button>${v.role ? "" : `<button class="btn ghost sm danger" data-act="ban">Забанить</button>`}</div>
        <p class="hint">Показывает донат рядом с ником на сайте. На сервере донат этим не выдаётся. После покупки на сайте ставится сам.</p>
        <div class="acc-g">${sm("Покупки", v.orders.map((p) => `<p>${esc(prodName(p.product))} · ${esc(p.amount)} ${p.currency === "RUB" ? "₽" : "€"} <span class="ost ${p.status}">${STAT[p.status] || p.status}</span></p>`))}${sm("Рулетка", v.spins.map((x) => `<p>${esc(x.prize)} <small class="muted">${date(x.at)}${x.redeemed ? "" : ", не забрал"}</small></p>`))}${sm("Промокоды", v.promos.map((x) => `<p>${esc(x.code)} <small class="muted">${date(x.at)}</small></p>`))}${sm("Входы", v.sessions.map((x) => `<p>${x.client === "launcher" ? "лаунчер" : "сайт"} <small class="muted">${date(x.at)}</small></p>`))}</div></div>`);
    };
    $("#accList").onclick = async (e) => {
      const row = e.target.closest(".acc"); if (!row) return;
      if (e.target.closest(".acc-h")) return openPlayer(row);
      const b = e.target.closest("[data-act]"); if (!b) return; const login = row.dataset.login, url = "/admin/player/" + encodeURIComponent(login);
      try {
        if (b.dataset.act === "rank") { const v = await api("/admin/rank", { method: "POST", body: { login, rank: $(".ar", row).value, vip: $(".av", row).checked } }); Object.assign(D.accounts.find((x) => x.login === login), v); redrawAcc(); if (login === me.login) { Object.assign(me, v); renderNav(); } toast("Донат на сайте сохранён"); }
        if (b.dataset.act === "respin") { await api(url + "/respin", { method: "POST" }); toast(`${login} может крутить снова`); }
        if (b.dataset.act === "logout") { if (!confirm(`Завершить все входы ${login}? Ему придётся войти заново.`)) return; await api(url + "/logout", { method: "POST" }); toast("Все входы завершены"); }
        if (b.dataset.act === "ban") { if (!confirm(`Удалить аккаунт ${login} и запретить его логин и почту?`)) return; await api("/admin/ban", { method: "POST", body: { login } }); D.accounts = D.accounts.filter((x) => x.login !== login); toast(`Аккаунт ${login} удалён и забанен`); run("players"); }
      } catch (ex) { toast(ex.message, "warn"); }
    };
    $("#banList").onclick = async (e) => { const b = e.target.closest("[data-unban]"); if (!b || !confirm("Снять этот бан? Удалённый аккаунт не вернётся, но с этим логином или почтой снова можно будет зарегистрироваться.")) return; try { await api("/admin/bans/" + b.dataset.unban, { method: "DELETE" }); toast("Бан снят"); run("players"); } catch (ex) { toast(ex.message, "warn"); } };
    inp("#orQ", () => run("orders")); $("#orF").onchange = () => run("orders");
    $("#orCsv").onclick = () => csv("zakazy.csv", [["Дата", "Ник", "Товар", "Сумма", "Валюта", "Касса", "Статус", "Номер"], ...ORD.map((p) => [date(p.created_at), p.nick, prodName(p.product), p.amount, p.currency, p.provider, STAT[p.status] || p.status, p.id])]);
    $("#orList").onclick = async (e) => { const b = e.target.closest("[data-oa]"); if (!b) return; if (b.dataset.oa !== "retry" && !confirm(b.dataset.oa === "cancel" ? "Отменить этот заказ?" : "Отметить заказ выданным? Команда на сервер не отправится.")) return; b.disabled = true; try { const p = await api("/admin/orders/" + encodeURIComponent(b.dataset.id), { method: "POST", body: { action: b.dataset.oa } }); toast(`Заказ: ${STAT[p.status] || p.status}`); } catch (ex) { toast(ex.message, "warn"); } run("orders"); };
    $("#gvForm").onsubmit = async (e) => { e.preventDefault(); $("#gvErr").hidden = true; const nick = $("#gvNick").value.trim(), n = +$("#gvN").value, w = $("#gvWhat"); if (!confirm(`Выдать ${nick}: ${w.selectedOptions[0].textContent} — ${n}?`)) return; try { const v = await api("/admin/give", { method: "POST", body: { nick, what: w.value, amount: n } }); toast(`${nick}: ${v.text}`); } catch (ex) { fail("#gvErr", ex); } };
    $("#sayForm").onsubmit = async (e) => { e.preventDefault(); $("#sayErr").hidden = true; try { await api("/admin/say", { method: "POST", body: { text: $("#sayText").value } }); $("#sayText").value = ""; toast("Объявление отправлено"); } catch (ex) { fail("#sayErr", ex); } };
    inp("#lgQ", () => run("log"));
    const readNews = () => { $$("#anList .adm-news").forEach((el) => { const n = news[+el.dataset.i]; n.title = el.querySelector(".an-title").value; n.tag = el.querySelector(".an-tag").value; n.date = el.querySelector(".an-date").value; n.text = el.querySelector(".an-text").value; }); };
    const redraw = () => { $("#anList").innerHTML = newsHtml(); };
    $("#anAdd").onclick = () => { readNews(); news.unshift({ date: new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long" }), tag: "update", title: "", text: "" }); redraw(); $("#anList .an-title")?.focus(); };
    $("#anList").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return; readNews();
      if (b.dataset.del != null) news.splice(+b.dataset.del, 1);
      else if (b.dataset.up != null) { const i = +b.dataset.up; [news[i - 1], news[i]] = [news[i], news[i - 1]]; }
      else if (b.dataset.down != null) { const i = +b.dataset.down; [news[i + 1], news[i]] = [news[i], news[i + 1]]; }
      redraw();
    });
    $("#anSave").onclick = async () => {
      readNews(); const err = $("#anErr"); err.hidden = true; $("#anSave").disabled = true;
      try { const v = await api("/admin/news", { method: "PUT", body: news }); news = v; redraw(); toast("Новости сохранены — уже на сайте и в лаунчере"); }
      catch (ex) { err.textContent = ex.message; err.hidden = false; } finally { $("#anSave").disabled = false; }
    };
    const setRole = async (nick, role) => {
      const err = $("#stErr"); if (err) err.hidden = true;
      try { const list = await api("/admin/role", { method: "POST", body: { nick, role } }); $("#stList").innerHTML = staffHtml(list); toast(role ? `${nick}: ${ROLES[role]}` : `Роль снята: ${nick}`); }
      catch (ex) { if (err) { err.textContent = ex.message; err.hidden = false; } else toast(ex.message, "warn"); }
    };
    $("#stList").addEventListener("click", (e) => { const b = e.target.closest("[data-unrole]"); if (b) setRole(b.dataset.unrole, ""); });
    $("#stForm")?.addEventListener("submit", (e) => { e.preventDefault(); const n = $("#stNick").value.trim(); if (n) { setRole(n, $("#stRole").value); $("#stNick").value = ""; } });

    // ---------- промокоды ----------
    let promos = [];
    const prKindUi = () => { const rw = $("#prKind").value === "reward"; $("#prRewardBox").hidden = !rw; $("#prDiscBox").hidden = rw; };
    $("#prKind").onchange = prKindUi;
    const prRow = (p) => {
      const left = p.max_uses > 0 ? `${p.uses} / ${p.max_uses}` : `${p.uses}`;
      const exp = p.expires_at > 0 ? (p.expires_at * 1000 < Date.now() ? "истёк" : "до " + date(p.expires_at)) : "бессрочно";
      const what = p.kind === "discount" ? `скидка ${p.percent}%${p.products ? " на " + esc(p.products) : ""}` : esc(p.reward);
      return `<div class="adm-acc-row"><div><b>${esc(p.code)}</b> <span class="muted tiny">${p.kind === "discount" ? "магазин" : "игра"}</span>${p.active ? "" : ` <span class="muted tiny">(выключен)</span>`}
        <div class="muted tiny">${what} · активаций: ${left} · ${exp} · создал ${esc(p.created_by)}</div></div>
        <span><button class="btn ghost sm" data-pr-edit="${esc(p.code)}">Изменить</button> <button class="btn ghost sm" data-pr-toggle="${esc(p.code)}">${p.active ? "Выключить" : "Включить"}</button> <button class="btn ghost sm danger" data-pr-del="${esc(p.code)}">Удалить</button></span></div>`;
    };
    const prLoad = async () => {
      try { promos = await api("/admin/promos"); $("#prList").innerHTML = promos.map(prRow).join("") || `<p class="muted">Промокодов пока нет.</p>`; }
      catch (ex) { $("#prList").innerHTML = `<p class="muted">${esc(ex.message)}</p>`; }
    };
    const prBody = (p, over = {}) => ({ code: p.code, kind: p.kind, percent: p.percent, products: p.products, reward: p.reward, commands: p.commands, max_uses: p.max_uses, days: 0, keep_expiry: true, active: p.active, ...over });
    const prReset = () => { $("#prForm").reset(); $("#prErr").hidden = true; prKindUi(); };
    $("#prReset").onclick = prReset;
    $("#prForm").addEventListener("click", (e) => {
      const t = e.target.closest("[data-tpl]"); if (!t) return;
      const ta = $("#prCmds"); ta.value = (ta.value.trim() ? ta.value.trim() + "\n" : "") + t.dataset.tpl; ta.focus();
    });
    $("#prForm").addEventListener("submit", async (e) => {
      e.preventDefault(); const err = $("#prErr"); err.hidden = true;
      const code = $("#prCode").value.trim().toUpperCase();
      const exists = promos.some((p) => p.code === code);
      const daysRaw = $("#prDays").value.trim();
      const body = { code, kind: $("#prKind").value, percent: +$("#prPct").value || 0, products: $("#prProd").value.trim(), reward: $("#prReward").value.trim(), commands: $("#prCmds").value,
        max_uses: +$("#prMax").value || 0, days: +daysRaw || 0, keep_expiry: exists && daysRaw === "", active: true };
      if (exists && !confirm(`Промокод ${code} уже есть. Заменить его настройки?`)) return;
      try { await api("/admin/promos", { method: "POST", body }); toast(`Промокод ${code} сохранён`); prReset(); prLoad(); }
      catch (ex) { err.textContent = ex.message; err.hidden = false; }
    });
    $("#prList").addEventListener("click", async (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const code = b.dataset.prEdit || b.dataset.prToggle || b.dataset.prDel; const p = promos.find((x) => x.code === code); if (!p) return;
      try {
        if (b.dataset.prEdit) {
          $("#prCode").value = p.code; $("#prKind").value = p.kind; $("#prMax").value = p.max_uses || ""; $("#prDays").value = "";
          $("#prReward").value = p.reward; $("#prCmds").value = p.commands; $("#prPct").value = p.percent || ""; $("#prProd").value = p.products; prKindUi();
          $("#prForm").scrollIntoView({ behavior: "smooth", block: "center" }); return;
        }
        if (b.dataset.prToggle) { await api("/admin/promos", { method: "POST", body: prBody(p, { active: !p.active }) }); toast(p.active ? `${code} выключен` : `${code} включён`); }
        if (b.dataset.prDel) { if (!confirm(`Удалить промокод ${code}?`)) return; await api("/admin/promos/" + encodeURIComponent(code), { method: "DELETE" }); toast(`Промокод ${code} удалён`); }
        prLoad();
      } catch (ex) { toast(ex.message, "warn"); }
    });
    prLoad();

    // ---------- редактор лаунчера ----------
    const LC_TEXTS = [
      ["appTitle", "Название в заголовке окна", "BrawlLegends", 60],
      ["lead", "Описание под логотипом на главной", "", 400],
      ["playBtn", "Текст кнопки «Играть»", "Играть", 30],
      ["overviewTitle", "Заголовок блока «О сервере»", "О сервере", 60],
      ["about", "Текст «О сервере»", "", 1500],
      ["newsTitle", "Заголовок новостей", "Новости и обновления", 60],
      ["newsSub", "Подпись под заголовком новостей", "Последние изменения на сервере", 120],
      ["loginTitle", "Заголовок окна входа", "Вход в аккаунт", 60],
      ["loginSub", "Подпись в окне входа", "Логин или почта и пароль от аккаунта BrawlLegends", 200],
      ["footer", "Текст внизу (подвал)", "", 200],
    ];
    let LC = { texts: {}, announcement: { on: false, text: "", url: "" }, pages: [] };
    const lcPage = (p, i) => `<div class="adm-news lc-page" data-i="${i}">
        <div class="adm-news-top"><input class="lp-icon" placeholder="🙂" value="${esc(p.icon || "")}" maxlength="8" style="max-width:64px;text-align:center"><input class="lp-title" placeholder="Название окна (кнопка слева)" value="${esc(p.title || "")}" maxlength="40">
          <label class="muted tiny" style="display:flex;gap:6px;align-items:center"><input type="checkbox" class="lp-on" ${p.on !== false ? "checked" : ""}>показывать</label></div>
        <textarea class="lp-body" rows="5" placeholder="Текст окна. Пустая строка — новый абзац, «- » в начале — пункт списка, **жирный**." maxlength="20000">${esc(p.body || "")}</textarea>
        <input class="lp-url" placeholder="Кнопка-ссылка внизу окна (https://…), необязательно" value="${esc(p.url || "")}" maxlength="300" style="width:100%;margin-top:6px">
        <div class="adm-news-act"><button class="btn ghost sm" data-lup="${i}" ${i === 0 ? "disabled" : ""}>↑</button><button class="btn ghost sm" data-ldown="${i}" ${i === LC.pages.length - 1 ? "disabled" : ""}>↓</button><button class="btn ghost sm danger" data-ldel="${i}">Удалить</button></div>
      </div>`;
    const lcRead = () => {
      const texts = {}; $$("#lcBox [data-lt]").forEach((el) => { if (el.value.trim()) texts[el.dataset.lt] = el.value.trim(); });
      const pages = $$("#lcPages .lc-page").map((el) => ({ id: LC.pages[+el.dataset.i]?.id || "", icon: el.querySelector(".lp-icon").value.trim(), title: el.querySelector(".lp-title").value.trim(), body: el.querySelector(".lp-body").value, url: el.querySelector(".lp-url").value.trim(), on: el.querySelector(".lp-on").checked }));
      return { texts, announcement: { on: $("#lcAnOn").checked, text: $("#lcAnText").value.trim(), url: $("#lcAnUrl").value.trim() }, pages };
    };
    const lcRender = () => {
      $("#lcBox").innerHTML = `
        <h4 style="margin:4px 0 8px">Тексты <small class="muted">пусто — как по умолчанию</small></h4>
        <div class="grid g2" style="gap:10px">${LC_TEXTS.map(([k, label, def, max]) => `<label class="lc-field"><span class="muted tiny">${esc(label)}</span>${max > 200
          ? `<textarea data-lt="${k}" rows="3" maxlength="${max}" placeholder="${esc(def || "по умолчанию")}" style="width:100%">${esc(LC.texts[k] || "")}</textarea>`
          : `<input data-lt="${k}" maxlength="${max}" placeholder="${esc(def || "по умолчанию")}" value="${esc(LC.texts[k] || "")}" style="width:100%">`}</label>`).join("")}</div>
        <h4 style="margin:16px 0 8px">Объявление на главной</h4>
        <div class="adm-row"><label class="muted" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="lcAnOn" ${LC.announcement?.on ? "checked" : ""}>показывать</label>
          <input id="lcAnText" placeholder="Текст объявления (например: Сегодня в 18:00 ивент в Бравлеции!)" maxlength="300" value="${esc(LC.announcement?.text || "")}" style="flex:1">
          <input id="lcAnUrl" placeholder="Ссылка (необязательно)" maxlength="300" value="${esc(LC.announcement?.url || "")}"></div>
        <h4 style="margin:16px 0 8px">Свои окна <small class="muted">кнопки в левой панели лаунчера (правила, гайд, ивенты…)</small></h4>
        <div id="lcPages">${LC.pages.map(lcPage).join("") || `<p class="muted">Окон пока нет.</p>`}</div>
        <div class="adm-row"><button class="btn ghost" id="lcAdd">${ic("sparkle")}Добавить окно</button><button class="btn blue" id="lcSave">Сохранить лаунчер</button></div>
        <div class="form-error" id="lcErr" hidden></div>
        ${LC.updated_by ? `<p class="hint">Последнее изменение: ${esc(LC.updated_by)}${LC.updated_at ? ", " + date(LC.updated_at) : ""}</p>` : ""}`;
    };
    $("#lcBox").addEventListener("click", async (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.id === "lcAdd") { LC = { ...LC, ...lcRead() }; if (LC.pages.length >= 12) return toast("Максимум 12 окон", "warn"); LC.pages.push({ id: "p" + Date.now().toString(36), icon: "📜", title: "", body: "", url: "", on: true }); lcRender(); return; }
      const mv = (i, d) => { LC = { ...LC, ...lcRead() }; const j = i + d; if (j < 0 || j >= LC.pages.length) return; [LC.pages[i], LC.pages[j]] = [LC.pages[j], LC.pages[i]]; lcRender(); };
      if (b.dataset.lup) return mv(+b.dataset.lup, -1);
      if (b.dataset.ldown) return mv(+b.dataset.ldown, 1);
      if (b.dataset.ldel) { LC = { ...LC, ...lcRead() }; LC.pages.splice(+b.dataset.ldel, 1); lcRender(); return; }
      if (b.id === "lcSave") {
        const err = $("#lcErr"); err.hidden = true;
        try { LC = await api("/admin/launcher", { method: "PUT", body: lcRead() }); lcRender(); toast("Лаунчер сохранён — игроки увидят при следующем запуске"); }
        catch (ex) { err.textContent = ex.message; err.hidden = false; }
      }
    });
    show(load("admTab") || "home");
    try { const c = await api("/launcher/content"); LC = { texts: c.texts || {}, announcement: c.announcement || { on: false, text: "", url: "" }, pages: c.pages || [], updated_by: c.updated_by, updated_at: c.updated_at }; } catch {}
    lcRender();
  },

  notfound() {
    view.innerHTML = `<section class="auth"><div class="card nf pop">${tx("g_mystery", "nf-tx")}<div class="nf-n st">404</div><h2>Такой страницы нет</h2><p class="muted">Похоже, этот город ещё не построили.</p><a class="btn" href="#/">На главную</a></div></section>`;
  },
};


/* =====================  Скин в личном кабинете  ===================== */
let skinView = null;
const SKIN = { file: null, url: null, model: "classic", saved: null };

function loadScript(src) {
  return new Promise((ok, bad) => { if ([...document.scripts].some((s) => s.src === src)) return ok(); const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
}

function skinCardHtml() {
  return `<div class="card skin-card pop" id="skinCard">
    <div class="sk-head"><h3 class="ch">${ic("user")}Мой скин</h3><span class="sk-state" id="skState">Загружаем…</span></div>
    <div class="sk-body">
      <div class="sk-stage">
        <canvas id="skCanvas" width="260" height="320" aria-label="3D-превью скина"></canvas>
        <div class="sk-flat" id="skFlat" hidden></div>
        <div class="sk-ctrl">
          <button type="button" data-anim="walk" class="on" data-tip="Ходьба">${ic("route")}</button>
          <button type="button" data-anim="idle" data-tip="Стоять">${ic("user")}</button>
          <button type="button" data-anim="spin" data-tip="Вращать">${ic("sparkle")}</button>
        </div>
        <span class="sk-hint">тяни мышкой, чтобы повернуть</span>
      </div>
      <div class="sk-side">
        <label class="drop" id="skDrop">
          <input type="file" id="skFile" accept="image/png">
          <span class="drop-ic">${ic("download")}</span>
          <b>Перетащи PNG сюда</b><small>или нажми, чтобы выбрать файл · 64×64 или 64×32</small>
        </label>
        <div class="field"><label>Модель рук</label>
          <div class="seg light" id="skModel"><button type="button" data-m="classic" class="on">Classic · Стив</button><button type="button" data-m="slim">Slim · Алекс</button></div>
          <span class="hint" id="skAuto"></span></div>
        <div class="sk-faces" id="skFaces"></div>
        <div class="form-error" id="skErr" hidden></div>
        <div class="sk-btns">
          <button type="button" class="btn green" id="skSave" disabled>${ic("check")}Сохранить скин</button>
          <a class="btn blue sm" id="skDl" hidden download>${ic("download")}Скачать</a>
          <button type="button" class="btn ghost sm" id="skDel" hidden>Удалить</button>
        </div>
      </div>
    </div>
  </div>`;
}

function skinErr(m) { const e = $("#skErr"); if (!e) return; e.textContent = m || ""; e.hidden = !m; }

// Определение slim: у Алекс рука 3px, пиксель (54,20) прозрачный
function detectSlim(img) {
  if (img.height !== 64) return false;
  const c = document.createElement("canvas"); c.width = 64; c.height = 64; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
  return x.getImageData(54, 20, 1, 1).data[3] === 0 && x.getImageData(55, 31, 1, 1).data[3] === 0;
}

// Лица: голова и шлем крупно (пиксельно)
function drawFace(img, size = 64) {
  const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
  x.drawImage(img, 8, 8, 8, 8, 0, 0, size, size); x.drawImage(img, 40, 8, 8, 8, 0, 0, size, size);
  return c.toDataURL();
}

// Плоское превью (если 3D недоступно): перед и спина
function flatPreview(img) {
  const c = document.createElement("canvas"); const k = 6; c.width = 16 * k * 2 + 20; c.height = 32 * k; const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
  const slim = SKIN.model === "slim"; const aw = slim ? 3 : 4; const old = img.height === 32;
  const part = (sx, sy, w, h, dx, dy, flip) => { x.save(); if (flip) { x.translate(dx + w * k, dy); x.scale(-1, 1); x.drawImage(img, sx, sy, w, h, 0, 0, w * k, h * k); } else x.drawImage(img, sx, sy, w, h, dx, dy, w * k, h * k); x.restore(); };
  const fig = (ox, back) => {
    const o = back ? 1 : 0;
    part(back ? 24 : 8, 8, 8, 8, ox + 4 * k, 0); part(back ? 56 : 40, 8, 8, 8, ox + 4 * k, 0);
    part(back ? 32 : 20, 20, 8, 12, ox + 4 * k, 8 * k);
    part(back ? 52 : 44, 20, aw, 12, ox + (4 - aw) * k, 8 * k);
    if (old) part(back ? 52 : 44, 20, aw, 12, ox + 12 * k, 8 * k, true); else part(back ? 44 : 36, 52, aw, 12, ox + 12 * k, 8 * k);
    part(back ? 12 : 4, 20, 4, 12, ox + 4 * k, 20 * k);
    if (old) part(back ? 12 : 4, 20, 4, 12, ox + 8 * k, 20 * k, true); else part(back ? 28 : 20, 52, 4, 12, ox + 8 * k, 20 * k);
    return o;
  };
  fig(0, false); fig(16 * k + 20, true);
  return c.toDataURL();
}

async function show3d(url) {
  const cv = $("#skCanvas"); if (!cv) return;
  try {
    await loadScript("https://cdn.jsdelivr.net/npm/skinview3d@3.1.0/bundles/skinview3d.bundle.js");
    if (!skinView) {
      skinView = new skinview3d.SkinViewer({ canvas: cv, width: 260, height: 320 });
      skinView.zoom = 0.85; skinView.fov = 40;
      skinView.animation = new skinview3d.WalkingAnimation(); skinView.animation.speed = 0.7;
      skinView.controls.enableZoom = false;
    }
    if (url) await skinView.loadSkin(url, { model: SKIN.model === "slim" ? "slim" : "default" }); else skinView.loadSkin(null);
    cv.hidden = false; $("#skFlat").hidden = true; $(".sk-ctrl").hidden = false; $(".sk-hint").hidden = false;
  } catch {
    // нет интернета для 3D-библиотеки — показываем плоское превью
    cv.hidden = true; $(".sk-ctrl").hidden = true; $(".sk-hint").hidden = true;
    const fl = $("#skFlat"); fl.hidden = false;
    if (url) { const img = new Image(); img.onload = () => (fl.innerHTML = `<img src="${flatPreview(img)}" alt="Скин спереди и сзади">`); img.src = url; }
    else fl.innerHTML = `<div class="sk-empty">${ic("user")}<span>Скин не загружен</span></div>`;
  }
}

function setModelUi(m) { SKIN.model = m; $$("#skModel button").forEach((b) => b.classList.toggle("on", b.dataset.m === m)); }

function renderFaces(img) {
  $("#skFaces").innerHTML = `<img src="${drawFace(img, 56)}" alt="" data-tip="Голова со шлемом"><span><b>${img.width}×${img.height}</b><small>${img.height === 32 ? "старый формат" : "новый формат"} · ${SKIN.model === "slim" ? "Slim" : "Classic"}</small></span>`;
}

function skinState(t, cls = "") { const e = $("#skState"); if (e) { e.textContent = t; e.className = "sk-state " + cls; e.hidden = !t; } }

async function bindSkin() {
  const card = $("#skinCard"); if (!card) return;
  // текущий скин с сервера
  try {
    const info = await api("/me/skin"); SKIN.saved = info;
    if (info.has) {
      setModelUi(info.model); SKIN.url = API + info.url + "?t=" + info.updated;
      skinState("");
      const img = new Image(); img.onload = () => { renderFaces(img); const pf = $("#pfSkin"); if (pf && !me.minecraft) { pf.src = drawFace(img, 120); pf.classList.add("face"); } }; img.src = SKIN.url;
      $("#skDl").hidden = false; $("#skDl").href = API + info.url; $("#skDl").setAttribute("download", me.login + ".png"); $("#skDel").hidden = false;
    } else skinState("Не загружен");
  } catch (e) { skinState("Ошибка: " + e.message, "bad"); }
  show3d(SKIN.url);

  const pick = async (file) => {
    skinErr("");
    if (!file) return;
    if (!/png$/i.test(file.type) && !/\.png$/i.test(file.name)) return skinErr("Нужен PNG-файл скина");
    if (file.size > 64 * 1024) return skinErr("Файл больше 64 КБ — это точно скин?");
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (img.width !== 64 || (img.height !== 64 && img.height !== 32)) { skinErr(`Скин должен быть 64×64 или 64×32, а этот ${img.width}×${img.height}`); return; }
      SKIN.file = file; SKIN.url = url;
      const slim = detectSlim(img); setModelUi(slim ? "slim" : "classic");
      $("#skAuto").textContent = slim ? "Похоже на тонкие руки — выбрали Slim" : "Обычные руки — выбрали Classic";
      renderFaces(img); show3d(url);
      $("#skSave").disabled = false; skinState("Не сохранён", "warn");
      card.classList.add("dirty");
    };
    img.onerror = () => skinErr("Не получилось открыть картинку");
    img.src = url;
  };
  $("#skFile").onchange = (e) => pick(e.target.files[0]);
  const drop = $("#skDrop");
  ["dragenter", "dragover"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", (e) => pick(e.dataTransfer.files[0]));

  $("#skModel").onclick = async (e) => {
    const b = e.target.closest("button"); if (!b) return; setModelUi(b.dataset.m); show3d(SKIN.url);
    const img = new Image(); img.onload = () => renderFaces(img); if (SKIN.url) img.src = SKIN.url;
    if (!SKIN.file && SKIN.saved?.has) { try { SKIN.saved = await fetch(`${API}/api/me/skin/model?model=${SKIN.model}`, { method: "POST", headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()); toast("Модель рук сохранена"); } catch {} }
  };

  $(".sk-ctrl").onclick = (e) => {
    const b = e.target.closest("button"); if (!b || !skinView) return;
    $$(".sk-ctrl button").forEach((x) => x.classList.toggle("on", x === b));
    const a = b.dataset.anim;
    skinView.autoRotate = a === "spin"; skinView.autoRotateSpeed = 2;
    skinView.animation = a === "walk" ? Object.assign(new skinview3d.WalkingAnimation(), { speed: 0.7 }) : a === "idle" ? new skinview3d.IdleAnimation() : null;
  };

  $("#skSave").onclick = async () => {
    if (!SKIN.file) return; skinErr(""); $("#skSave").disabled = true; $("#skSave").classList.add("busy");
    try {
      const r = await fetch(`${API}/api/me/skin?model=${SKIN.model}`, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "image/png" }, body: SKIN.file });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || "Ошибка " + r.status);
      SKIN.saved = data; SKIN.file = null; card.classList.remove("dirty");
      skinState("Сохранён только что", "ok"); toast("Скин сохранён!", "check"); burst(innerWidth / 2, innerHeight / 2);
      $("#skDl").hidden = false; $("#skDl").href = data.url; $("#skDel").hidden = false;
      const img = new Image(); img.onload = () => { const pf = $("#pfSkin"); if (pf && !me.minecraft) { pf.src = drawFace(img, 120); pf.classList.add("face"); } }; img.src = data.url + "?t=" + Date.now();
    } catch (e) { skinErr(e.message); $("#skSave").disabled = false; }
    finally { $("#skSave").classList.remove("busy"); }
  };

  $("#skDel").onclick = async () => {
    if (!confirmInline($("#skDel"))) return;
    try { await api("/me/skin", { method: "DELETE" }); } catch (e) { return skinErr(e.message); }
    SKIN.saved = null; SKIN.url = null; SKIN.file = null; $("#skFaces").innerHTML = ""; $("#skDl").hidden = $("#skDel").hidden = true;
    skinState("Не загружен"); show3d(null); toast("Скин удалён", "info");
  };
}

// Удаление в два нажатия, без всплывающих окон браузера
function confirmInline(btn) {
  if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = "Удалить"; return true; }
  btn.dataset.armed = "1"; btn.textContent = "Точно удалить?"; setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = "Удалить"; } }, 3000);
  return false;
}



/* =====================  Покупка донатов  ===================== */
let shopCache = null;
async function shopInfo() { if (!shopCache) { try { shopCache = await api("/shop"); } catch { shopCache = { products: [], providers: [], external: [], delivery_ready: false, offline: true }; } } return shopCache; }

const PROV_TX = { easydonate: "goldcoin", yookassa: "goldcoin", freekassa: "gravicoin", stripe: "starcoin", paypal: "stardrop", demo: "s_shop" };
const vipItem = (id) => { const o = { vip7: ["VIP на 7 дней", BL.vip.week], vip30: ["VIP на 30 дней", BL.vip.month] }[id]; return o ? { id, name: o[0], price: o[1], color: "#ffc93c", vip: true, perks: BL.vip.perks.map((t) => ["VIP", t]) } : null; };
// Старкоины: 1 рубль = 2 старкоина. Точные числа приходят с хаба, цену заказа тоже считает он.
const COINS = { per_rub: 2, eur_per_rub: 0.011, min_rub: 50, max_rub: 10000 };
const coinsWord = (n) => `${n} ${plural(n, "старкоин", "старкоина", "старкоинов")}`;
const coinItem = (id) => { const n = +(/^starcoins-(\d+)$/.exec(id) || [])[1]; return n ? { id: "starcoins", name: coinsWord(n), price: n / COINS.per_rub, color: "#4cd964", coins: n, perks: [["/shop", "стардроп, пассивки, гиперзаряды и другое"]] } : null; };
/* ---------- привилегии на 30 дней: rare-30d ---------- */
const tempItem = (id) => { const r = BL.ranks.find((x) => `${x.id}-30d` === id); return r && r.temp ? { ...r, name: `${r.name} на 30 дней`, price: r.temp, days: 30 } : null; };
/* ---------- кейсы ---------- */
const RAR = { COMMON: ["Обычная", "#9aa6c4"], UNCOMMON: ["Необычная", "#4fd36a"], RARE: ["Редкая", "#4a8dff"], EPIC: ["Эпическая", "#b05cff"], MYTHIC: ["Мифическая", "#ff4f8b"], LEGENDARY: ["Легендарная", "#ffb01f"] };
const pct = (v) => (v >= 10 ? Math.round(v * 10) / 10 : Math.round(v * 100) / 100).toString().replace(".", ",") + "%";
const caseItem = (id) => { const m = /^(case-[a-z_-]+?)(?:-x(\d+))?$/.exec(id || ""); const c = m && BL.cases.find((x) => x.id === m[1]); if (!c) return null; const n = +(m[2] || 1); return { ...c, name: n > 1 ? `${c.name} ×${n}` : c.name, price: c.price * n, kase: n, perks: [] }; };
function caseCard(c, i) {
  const pic = (d) => d.rank ? `${tagImg("rk_" + d.rank, d.n || "")}<small>${d.t || "навсегда"}</small>` : `${tx(d.tx)}<span>${esc(d.n)}</span>`;
  let body;
  if (c.titles) body = [...new Set(c.drops.map((d) => d.r))].map((k) => { const l = c.drops.filter((d) => d.r === k); return `<div class="cs-tg" style="--c:${RAR[k][1]}"><h4>${RAR[k][0]}</h4><p>${l.map((d) => `<span>${esc(d.n)}</span>`).join("")}</p></div>`; }).join("");
  else body = `<div class="cs-list">${c.drops.map((d) => `<div style="--c:${RAR[d.r][1]}">${pic(d)}</div>`).join("")}</div>`;
  return `<article class="cs pop" data-case="${c.id}" style="--c:${c.color};--d:${i * 50}ms"><div class="cs-art">${tx(c.img, "cs-bg")}${tx(c.img, "cs-box")}</div>
    <div class="cs-b"><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p>${c.free ? `<p class="cs-free">${tx("ic_s_stardrop")}<span>${esc(c.free)}</span></p>` : ""}
      <details><summary>Что внутри <em>${c.drops.length} ${plural(c.drops.length, "награда", "награды", "наград")}</em></summary>${body}</details>
      <div class="cs-q" role="group" aria-label="Сколько ключей">${[1, 3, 5, 10].map((n) => `<button type="button" data-n="${n}" class="${n === 1 ? "on" : ""}">×${n}</button>`).join("")}</div>
      <button class="btn wide cs-buy" data-buy="${c.id}">Купить за ${c.price}₽</button></div></article>`;
}
/* Цены из админки: если они отличаются от data.js, обновляем страницу. */
async function livePrices(page) {
  const info = await shopInfo(); if (info.offline || !info.products?.length) return;
  let ch = false; const by = Object.fromEntries(info.products.map((p) => [p.id, p]));
  const put = (o, k, id) => { const p = by[id]; if (p && o[k] !== p.price_rub) { o[k] = p.price_rub; ch = true; } };
  BL.ranks.forEach((x) => { put(x, "price", x.id); const t = by[`${x.id}-30d`]; if ((x.temp || 0) !== (t?.price_rub || 0) && info.products.some((p) => /-30d$/.test(p.id))) { x.temp = t?.price_rub || 0; ch = true; } if (!!x.off !== !by[x.id]) { x.off = !by[x.id]; ch = true; } });
  BL.cases.forEach((x) => { if (!by[x.id]) return; put(x, "price", x.id); });
  if (info.products.some((p) => p.group === "case")) BL.cases.forEach((x) => { if (!!x.off !== !by[x.id]) { x.off = !by[x.id]; ch = true; } });
  put(BL.vip, "week", "vip7"); put(BL.vip, "month", "vip30");
  if (ch && location.hash.startsWith("#/" + page)) { const y = scrollY; pages[page](); scrollTo(0, y); }
}
async function openBuy(rankId) {
  const r = BL.ranks.find((x) => x.id === rankId) || vipItem(rankId) || coinItem(rankId) || caseItem(rankId) || tempItem(rankId); if (!r) return;
  const info = await shopInfo(); const prod = r.coins ? { price_rub: r.price, price_eur: Math.round(r.price * (info.starcoins || COINS).eur_per_rub * 100) / 100 } : info.products.find((p) => p.id === rankId) || (r.kase > 1 && (() => { const b = info.products.find((p) => p.id === r.id); return b && { price_rub: b.price_rub * r.kase, price_eur: b.price_eur ? Math.round(b.price_eur * r.kase * 100) / 100 : null }; })());
  const nick = (me && (me.game_name || me.minecraft?.name)) || load("buyNick") || "";
  const ru = info.providers.filter((p) => p.region === "ru"), intl = info.providers.filter((p) => p.region === "intl"), test = info.providers.filter((p) => p.region === "test");
  let promo = { code: "", percent: 0 };
  const off = (v) => Math.round(v * (100 - promo.percent)) / 100;
  const price = (p) => (p.currency === "EUR" ? (prod?.price_eur ? `${off(prod.price_eur).toFixed(2)} €` : "—") : `${off(prod?.price_rub ?? r.price)} ₽`);
  const provBtn = (p) => `<button type="button" class="pay-opt" data-prov="${p.id}" ${p.currency === "EUR" && !prod?.price_eur ? "disabled" : ""}>${tx(PROV_TX[p.id] || "goldcoin", "po-tx")}<span><b>${esc(p.name)}</b><small>${esc(p.methods)}</small></span><em>${price(p)}</em></button>`;
  const ext = (info.external || []).map((e) => `<a class="pay-opt ext" href="${esc(e.url)}" target="_blank" rel="noopener">${tx("s_shop", "po-tx")}<span><b>${esc(e.name)}</b><small>${esc(e.note)}</small></span><em>${ic("arrow")}</em></a>`).join("");
  const none = !info.providers.length && !ext;
  const d = $("#drawer");
  d.innerHTML = `<div class="dr-top"><div class="crumbs"><span>Донат</span><span>›</span><span>Покупка</span></div><button class="x" data-close aria-label="Закрыть">${ic("close")}</button></div>
    ${r.kase ? `<div class="buy-case" style="--c:${r.color}">${tx(r.img)}</div>` : ""}<div class="buy-head rk-${r.id}" style="--rc:${r.color}"><div class="buy-what">${rtag(r, "buy-tag")}${r.days ? `<span class="buy-days">${r.days} дней</span>` : r.temp ? `<span class="buy-days ever">Навсегда</span>` : ""}</div><div class="buy-price"><b>${prod?.price_rub ?? r.price}</b> ₽</div></div>
    <ul class="buy-perks">${r.perks.slice(0, r.vip ? 6 : 4).map(([c, dd]) => `<li><code>${esc(c)}</code> ${esc(dd)}</li>`).join("")}${!r.vip && r.perks.length > 4 ? `<li class="muted">и ещё ${r.perks.length - 4}…</li>` : ""}</ul>
    <form id="buyForm" novalidate>
      <div class="field"><label for="buyNick">Ник на сервере</label><input id="buyNick" value="${esc(nick)}" maxlength="16" autocomplete="off" placeholder="например kwaki4_" required><span class="hint">${r.coins ? "Старкоины придут" : r.kase ? "Ключи придут" : "Привилегия выдаётся"} на этот ник. Можно купить в подарок другу.</span></div>
      ${info.providers.some((p) => p.email) ? `<div class="field"><label for="buyEmail">E-mail для чека</label><input id="buyEmail" type="email" value="${esc(load("buyEmail") || "")}" maxlength="128" autocomplete="email" placeholder="you@mail.ru"><span class="hint">Нужен для EasyDonate: туда придёт чек об оплате.</span></div>` : ""}
      ${none ? `<div class="callout warn">${ic("warn")}<span>${info.offline ? "Магазин сейчас недоступен — хаб не отвечает." : "Оплата скоро подключится. Пока купить можно в игре через <b>/donate</b>."}</span></div>` : ""}
      ${ru.length ? `<div class="dl-h">🇷🇺 Россия и СНГ</div><div class="pay-list">${ru.map(provBtn).join("")}</div>` : ""}
      ${intl.length ? `<div class="dl-h">🌍 Другие страны</div><div class="pay-list">${intl.map(provBtn).join("")}</div>` : ""}
      ${ext ? `<div class="dl-h">Донат-магазины</div><div class="pay-list">${ext}</div>` : ""}
      ${test.length ? `<div class="callout warn demo-note">${ic("warn")}<span><b>Тестовый режим.</b> Реальная оплата ещё не подключена: деньги не списываются, ${r.coins ? "старкоины не начисляются" : r.kase ? "ключи не выдаются" : "привилегия не выдаётся"}. Можно проверить, как работает оформление.</span></div><div class="dl-h">🧪 Тест</div><div class="pay-list">${test.map(provBtn).join("")}</div>` : ""}
      ${info.promo_enabled ? `<div class="field promo-f"><label for="buyPromo">Промокод</label><div class="promo-row"><input id="buyPromo" maxlength="32" autocomplete="off" placeholder="если есть"><button type="button" class="btn ghost" id="promoBtn">Применить</button></div><span class="hint" id="promoHint"></span></div>` : ""}
      <div class="form-error" id="buyErr" hidden></div>
      <label class="check"><input type="checkbox" id="buyAgree"><span class="cb"></span><span>Я понимаю, что покупаю ${r.coins ? "игровую валюту" : r.kase ? "ключи от кейса со случайной наградой" : "игровую привилегию"} для ника выше и что выдача автоматическая.</span></label>
    </form>
    ${info.delivery_ready === false && !none ? `<p class="hint" style="margin-top:12px">Выдача после оплаты — в течение нескольких минут.</p>` : ""}`;
  document.body.classList.add("drawer-open"); d.scrollTop = 0;
  // Промокод: проверяем на сервере и пересчитываем цены на кнопках.
  $("#promoBtn")?.addEventListener("click", async () => {
    const code = $("#buyPromo").value.trim(), hint = $("#promoHint");
    if (!code) { promo = { code: "", percent: 0 }; hint.textContent = ""; }
    else {
      try { const res = await api("/shop/promo", { method: "POST", body: { code, product: rankId } }); promo = { code, percent: res.percent }; hint.textContent = `Скидка ${res.percent}% — новая цена ${res.price_rub} ₽`; hint.className = "hint ok"; }
      catch (e) { promo = { code: "", percent: 0 }; hint.textContent = e.message; hint.className = "hint bad"; }
    }
    $$("#buyForm .pay-opt[data-prov]").forEach((b) => { const p = info.providers.find((x) => x.id === b.dataset.prov); if (p) b.querySelector("em").textContent = price(p); });
    $(".buy-price b").textContent = off(prod?.price_rub ?? r.price);
  });
  $$("#buyForm .pay-opt[data-prov]").forEach((b) => b.addEventListener("click", async () => {
    const err = $("#buyErr"); err.hidden = true;
    const n = $("#buyNick").value.trim();
    if (!/^[A-Za-z0-9_]{3,16}$/.test(n)) { err.textContent = "Ник: 3–16 символов — латиница, цифры и _"; err.hidden = false; $("#buyNick").focus(); return; }
    if (!$("#buyAgree").checked) { err.textContent = "Поставь галочку подтверждения"; err.hidden = false; return; }
    const pv = info.providers.find((x) => x.id === b.dataset.prov), em = ($("#buyEmail")?.value || "").trim();
    if (pv?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { err.textContent = "Впиши e-mail — на него придёт чек"; err.hidden = false; $("#buyEmail")?.focus(); return; }
    save("buyNick", n); if (em) save("buyEmail", em); b.classList.add("busy");
    try { const res = await api("/shop/buy", { method: "POST", body: { product: rankId, nick: n, provider: b.dataset.prov, promo: promo.code, email: em } }); save("lastOrder", res.order); location.href = res.url; }
    catch (e) { err.textContent = e.message; err.hidden = false; b.classList.remove("busy"); }
  }));
}
function coinBox() {
  const rub = $("#ccRub"), coins = $("#ccCoins"), buy = $("#ccBuy"), hint = $("#ccHint"); if (!rub) return;
  const sync = (v, from) => {
    const ok = Number.isInteger(v) && v >= COINS.min_rub && v <= COINS.max_rub;
    if (from !== rub) rub.value = v || "";
    if (from !== coins) coins.value = v ? v * COINS.per_rub : "";
    buy.disabled = !ok; buy.textContent = ok ? `Купить за ${v}₽` : "Купить";
    hint.className = ok ? "hint" : "hint bad";
    $$("[data-coins]").forEach((b) => b.classList.toggle("on", +b.dataset.coins === v));
  };
  rub.oninput = () => sync(Math.floor(+rub.value), rub);
  coins.oninput = () => sync(Math.ceil(+coins.value / COINS.per_rub), coins);
  rub.onchange = coins.onchange = () => sync(+rub.value);
  $$("[data-coins]").forEach((b) => (b.onclick = () => sync(+b.dataset.coins)));
  buy.onclick = () => openBuy(`starcoins-${+rub.value * COINS.per_rub}`);
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-buy]"); if (b) openBuy(b.dataset.buy); });

const ORDER_STATE = {
  created: ["Ждём оплату", "Если ты уже оплатил — подожди минуту, касса подтверждает платёж.", "clock", "wait"],
  paid: ["Оплачено — выдаём", "Платёж получен. Выдаём привилегию на сервере…", "goldcoin", "paid"],
  delivered: ["Готово!", "Привилегия выдана. Перезайди на сервер, если ты был онлайн.", "trophy", "ok"],
  external: ["Оплата в EasyDonate", "Привилегию выдаёт EasyDonate сразу после оплаты, обычно за минуту. Если ты был онлайн — перезайди на сервер. Чек придёт на e-mail.", "goldcoin", "paid"],
  canceled: ["Платёж отменён", "Деньги не списаны. Можно попробовать ещё раз.", "g_quests", "bad"],
  demo_paid: ["Тестовый заказ оформлен", "Это проверка: деньги не списаны и привилегия не выдана. Когда подключим кассу, здесь будет настоящая выдача.", "s_shop", "ok"],
};
function orderCard(p, big = false) {
  const st = ORDER_STATE[p.status] || ORDER_STATE.created; const r = BL.ranks.find((x) => x.id === p.product) || vipItem(p.product) || coinItem(p.product) || caseItem(p.product) || tempItem(p.product);
  const say = (t) => (r?.kase ? t.replace("Привилегия выдана. Перезайди на сервер, если ты был онлайн.", "Ключи выданы. Открывай кейс на сервере.").replace("Выдаём привилегию на сервере…", "Выдаём ключи…").replace("привилегия не выдана", "ключи не выданы") : r?.coins ? t.replace("Привилегия выдана. Перезайди на сервер, если ты был онлайн.", "Старкоины начислены. Потратить их можно в /shop.").replace("Выдаём привилегию на сервере…", "Начисляем старкоины…").replace("привилегия не выдана", "старкоины не начислены") : t);
  return `<div class="order ${st[3]} ${big ? "big" : ""}">${tx(st[2], "or-tx")}<div class="or-main"><b>${esc(st[0])}</b>${big ? `<p>${esc(say(st[1]))}</p>` : ""}
    <div class="or-meta">${r ? rtag(r, "or-tag") : esc(p.product)}${r?.days ? `<span>${r.days} дней</span>` : ""}<span>для <b>${esc(p.nick)}</b></span><span>${esc(p.amount)} ${p.currency === "RUB" ? "₽" : "€"}</span><span class="muted">${new Date(p.created_at * 1000).toLocaleString("ru-RU")}</span></div>
    ${p.error ? `<div class="or-err">${esc(p.error)}</div>` : ""}<div class="or-id">Заказ ${esc(p.id)}</div></div></div>`;
}

pages.pay = async function () {
  const id = new URLSearchParams(location.hash.split("?")[1] || "").get("order") || load("lastOrder");
  view.innerHTML = `${pageHero("Оплата", "Статус заказа", "Страница сама обновляется, пока платёж проходит.", "gift", "#4cd964")}
    <section class="section"><div class="wrap narrow"><div class="card pop" id="payBox">${id ? `<div class="sk"><i></i><i></i><i></i></div>` : `<p>Заказ не найден.</p>`}</div>
    <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn blue" href="#/donate">К донату</a><a class="btn ghost" href="#/cabinet">Мои покупки</a></div></div></section>`;
  if (!id) return;
  let tries = 0;
  const tick = async () => {
    if (!location.hash.startsWith("#/pay")) return;
    try {
      const p = await api(`/shop/check/${encodeURIComponent(id)}`, { method: "POST" });
      $("#payBox").innerHTML = orderCard(p, true);
      // Тестовая оплата: вместо кассы — кнопка подтверждения прямо здесь.
      if (p.provider === "demo" && p.status === "created") {
        $("#payBox").insertAdjacentHTML("beforeend", `<div class="callout warn" style="margin-top:12px">${ic("warn")}<span><b>Тестовый режим:</b> деньги не списываются, привилегия не выдаётся.</span></div><button class="btn big shine" id="demoPay" style="margin-top:12px">Подтвердить тестовую оплату</button>`);
        $("#demoPay").onclick = async () => { try { const r2 = await api(`/shop/demo/${encodeURIComponent(id)}`, { method: "POST" }); $("#payBox").innerHTML = orderCard(r2, true); burst(innerWidth / 2, 260); } catch (e) { toast(e.message); } };
        return;
      }
      if (p.status === "demo_paid") { return; }
      if (p.status === "delivered") { burst(innerWidth / 2, 260); return; }
      if (p.status === "canceled" || p.status === "external") return;
    } catch (e) { $("#payBox").innerHTML = `<div class="callout warn">${ic("warn")}<span>${esc(e.message)}</span></div>`; }
    if (++tries < 60) setTimeout(tick, 4000);
  };
  tick();
};

/* =====================  Повторяющиеся карточки  ===================== */
/* ---------- MiniMessage → HTML (подсказки предметов как в игре) ---------- */
const MC_COLORS = { black: "#000000", dark_blue: "#0000AA", dark_green: "#00AA00", dark_aqua: "#00AAAA", dark_red: "#AA0000", dark_purple: "#AA00AA", gold: "#FFAA00", gray: "#AAAAAA", grey: "#AAAAAA", dark_gray: "#555555", dark_grey: "#555555", blue: "#5555FF", green: "#55FF55", aqua: "#55FFFF", red: "#FF5555", light_purple: "#FF55FF", yellow: "#FFFF55", white: "#FFFFFF" };
function mmHtml(src, base = { color: "#AA00AA", italic: true }) {
  const out = []; let color = base.color, italic = base.italic, bold = false; const stack = []; let grad = null;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
  const emit = (text) => {
    if (!text) return;
    if (grad) { for (const ch of text) grad.buf.push({ ch, bold, italic }); return; }
    out.push(`<span style="color:${color};${bold ? "font-weight:700;" : ""}${italic ? "font-style:italic;" : ""}">${esc(text)}</span>`);
  };
  const re = /<([^<>]+)>/g; let last = 0, m;
  while ((m = re.exec(src))) {
    emit(src.slice(last, m.index)); last = re.lastIndex;
    const t = m[1].trim().toLowerCase();
    if (t === "!i" || t === "!italic") italic = false;
    else if (t === "i" || t === "italic" || t === "em") italic = true;
    else if (t === "/i" || t === "/italic") italic = base.italic && false;
    else if (t === "b" || t === "bold") bold = true;
    else if (t === "/b" || t === "/bold") bold = false;
    else if (t.startsWith("gradient")) { const cs = t.split(":").slice(1).filter((c) => c.startsWith("#")); grad = { cs: cs.length > 1 ? cs : [color, color], buf: [] }; }
    else if (t === "/gradient" && grad) {
      const g = grad; grad = null; const n = Math.max(1, g.buf.length - 1); const cs = g.cs.map(hex);
      g.buf.forEach((c, i) => { const p = (i / n) * (cs.length - 1); const k = Math.min(cs.length - 2, Math.floor(p)); const col = mix(cs[k], cs[k + 1], p - k);
        out.push(`<span style="color:${col};${c.bold ? "font-weight:700;" : ""}${c.italic ? "font-style:italic;" : ""}">${esc(c.ch)}</span>`); });
    }
    else if (/^#[0-9a-f]{6}$/.test(t)) { stack.push(color); color = t; }
    else if (MC_COLORS[t]) { stack.push(color); color = MC_COLORS[t]; }
    else if (t.startsWith("/") && (MC_COLORS[t.slice(1)] || /^\/#/.test(t))) color = stack.pop() || base.color;
    else if (t === "reset") { color = base.color; bold = false; italic = false; }
  }
  emit(src.slice(last));
  if (grad) { const g = grad; grad = null; g.buf.forEach((c) => out.push(`<span style="color:${g.cs[0]}">${esc(c.ch)}</span>`)); }
  return out.join("");
}
function mmPlain(src) { return String(src || "").replace(/<[^>]+>/g, ""); }

// Подсказка предмета в стиле Minecraft
function itemTooltip(item, note = "") {
  if (!item) return "";
  return `<div class="mct mct-item">
    <div class="mct-name">${mmHtml(item.dn, { color: "#FFFFFF", italic: true })}</div>
    ${(item.lore || []).map((l) => `<div class="l">${l ? mmHtml(l.replace(/[\uE000-\uF8FF]/g, "🛡")) : "&nbsp;"}</div>`).join("")}
    ${note ? `<div class="mct-note">${esc(note)}</div>` : ""}
  </div>`;
}
// Для богов без предметов в ресурспаке — подсказка из данных сайта
function godFallbackItem(id) {
  const g = BL.gods[id]; const n = TREE.nodes[id];
  return { dn: `<!i><b><white>Сет бога ${g.name}`, lore: [`<!i><#8C8C8C>Броня ${g.name} <#5A5A5A>• <#8C8C8C>сет`, `<!i><#FFC66B>✦ ${g.armor} IV`, `<!i><#9A9A9A>• меч: ${g.sword}`, `<!i><white>🛡 <#BDBDBD>Защита <#FFD08A><b>${n.prot}`, "", `<!i><#4A4A4A>────────────────────`, `<!i><#FFD36B>♛ Вершина пути — доспех бога`] };
}
function godItems(id) { const it = window.BL_GOD_ITEMS?.[id]; return it ? it : null; }

// Весь сет бога: 5 слотов (шлем, нагрудник, поножи, ботинки, оружие) + что делает каждая вещь
const GOD_SET_SLOTS = [["helmet", "Шлем", "shield"], ["chest", "Нагрудник", "shield"], ["legs", "Поножи", "shield"], ["boots", "Ботинки", "shield"], ["sword", "Оружие", "sword"]];
// Нарисованный пиксельный город — для городов, у которых ещё нет скриншота (не повторяем чужие фото)
function citySkyline(name, color) {
  let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => ((h = (h * 1103515245 + 12345) >>> 0) / 4294967296);
  const W = 64, H = 36; let r = "";
  for (let i = 0; i < 9; i++) r += `<rect x="${Math.floor(rnd() * W)}" y="${Math.floor(rnd() * 12)}" width="1" height="1" fill="#fff" opacity=".7"/>`;
  let x = 0;
  while (x < W) {
    const w = 4 + Math.floor(rnd() * 6), bh = 8 + Math.floor(rnd() * 16);
    r += `<rect x="${x}" y="${H - 4 - bh}" width="${w}" height="${bh}" fill="${color}" opacity="${(0.55 + rnd() * 0.35).toFixed(2)}"/>`;
    for (let wy = H - 2 - bh; wy < H - 6; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) if (rnd() > 0.45) r += `<rect x="${wx}" y="${wy}" width="1" height="1" fill="#ffe9a8"/>`;
    x += w + (rnd() > 0.6 ? 1 : 0);
  }
  r += `<rect x="0" y="${H - 4}" width="${W}" height="4" fill="#1b1f3a"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141833"/><stop offset="1" stop-color="${color}" stop-opacity=".55"/></linearGradient></defs><rect width="${W}" height="${H}" fill="#141833"/><rect width="${W}" height="${H}" fill="url(#g)"/>${r}</svg>`;
  return `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27")}')`;
}
const cityBg = (c, color, thumb) => c.img ? `url(media/${c.img}${thumb ? "_thumb" : ""}.jpg)` : citySkyline(c.name, color);

function godSetHtml(id) {
  const it = godItems(id);
  if (!it) return `<div class="dl-h">Сет бога</div><div class="god-items">${itemTooltip(godFallbackItem(id), "по данным сайта")}</div>`;
  const parts = GOD_SET_SLOTS.filter(([k]) => it[k]);
  const slotIcon = (k, ico) => it[k].icon ? tx(it[k].icon, "gs-ic", mmPlain(it[k].dn)) : (k === "sword" ? tx(`god_${id}_weapon`, "gs-ic gs-wpn", mmPlain(it[k].dn)) : `<span class="gs-fb">${ic(ico)}</span>`);
  return `<div class="dl-h">Сет бога <small class="dl-sub">${parts.length} ${plural(parts.length, "вещь", "вещи", "вещей")} · нажми на слот</small></div>
    <div class="gset">
      <div class="gset-slots">${parts.map(([k, label, ico], i) => `<button class="gs-slot${i === 0 ? " on" : ""}" data-gs="${k}" data-tip="${esc(label)}: ${esc(mmPlain(it[k].dn))}">${slotIcon(k, ico)}</button>`).join("")}</div>
      <div class="gset-list">${parts.map(([k, label, ico]) => `<div class="gs-item" data-gsi="${k}"><div class="gs-h"><span class="gs-mini">${slotIcon(k, ico)}</span><b>${esc(label)}</b></div>${itemTooltip(it[k])}</div>`).join("")}</div>
    </div>`;
}
// Клик по слоту сета — подсветить и прокрутить к описанию этой вещи
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-gs]"); if (!b) return;
  const box = b.closest(".gset"); if (!box) return;
  box.querySelectorAll(".gs-slot").forEach((x) => x.classList.toggle("on", x === b));
  const item = box.querySelector(`[data-gsi="${b.dataset.gs}"]`);
  if (item) { const dr = item.closest(".drawer"), bar = box.querySelector(".gset-slots"); if (dr) dr.scrollTo({ top: dr.scrollTop + item.getBoundingClientRect().top - dr.getBoundingClientRect().top - (bar ? bar.offsetHeight : 0) - 12, behavior: "smooth" }); else item.scrollIntoView({ behavior: "smooth", block: "nearest" }); item.classList.remove("flash"); void item.offsetWidth; item.classList.add("flash"); }
});

function godSlot(id) {
  const it = godItems(id); const icon = it?.chest?.icon;
  return `<span class="mc-slot">${icon ? tx(icon, "mc-item") : godEmblem(id, "md", true)}</span>`;
}

function godCard(id, i = 0) {
  const g = BL.gods[id]; const n = TREE.nodes[id]; const P = BL.pantheons[g.pan]; const it = godItems(id);
  const gm = it?.chest?.dn.match(/<gradient:([^>]+)>/); const nameHtml = gm ? mmHtml(`<!i><gradient:${gm[1]}><b>${g.name}</b></gradient>`, { color: "#fff", italic: false }) : esc(g.name);
  return `<button class="mc-card gcard pop ${n.side}" data-node="${id}" data-tipgod="${id}" data-pan="${g.pan}" data-side="${n.side}" style="--pc:${P.color};--d:${i * 30}ms">
    <span class="mc-side ${n.side}">${n.side === "weak" ? "жёлтый" : "красный"}<i> путь</i></span>
    ${godSlot(id)}
    <b class="mc-name">${nameHtml}</b>
    <span class="mc-pan">${ic(P.icon)}<span>${esc(P.name)}</span></span>
    <span class="mc-stats"><span class="mcs prot-mc">Защита ${n.prot}</span>${it?.sword ? `<span class="mcs dmg-mc">${tx("sword", "mcs-ic")}${esc((mmPlain(it.sword.lore.join(" ")).match(/Урон\s*([\d.]+)/) || ["", "?"])[1])}</span>` : ""}${it ? `<span class="mcs ok-mc" data-tip="Предметы уже есть на сервере">✔ в игре</span>` : `<span class="mcs wip-mc" data-tip="Предметов этого бога пока нет в ресурспаке">в работе</span>`}</span>
    <span class="mc-ab"><span><i style="color:#FF7A2E">✦</i> ${esc(g.armor)}</span><span><i style="color:#FFC66B">⚔</i> ${esc(it?.sword ? mmPlain(it.sword.dn) : g.weapon || g.sword)}</span></span>
  </button>`;
}

// Плавающая подсказка предмета при наведении на карточку бога
(() => {
  let box = null;
  document.addEventListener("mouseover", (e) => {
    const c = e.target.closest("[data-tipgod]");
    if (!c) { if (box) box.hidden = true; return; }
    if (!box) { box = document.createElement("div"); box.className = "mct-float"; document.body.appendChild(box); }
    const id = c.dataset.tipgod; const it = godItems(id);
    if (box.dataset.id !== id) { box.innerHTML = itemTooltip(it?.chest || godFallbackItem(id), it ? "" : "по данным сайта"); box.dataset.id = id; }
    box.hidden = false;
  });
  document.addEventListener("mousemove", (e) => {
    if (!box || box.hidden) return;
    const w = box.offsetWidth, h = box.offsetHeight; let x = e.clientX + 18, y = e.clientY - 12;
    if (x + w > innerWidth - 8) x = e.clientX - w - 18; if (y + h > innerHeight - 8) y = innerHeight - h - 8;
    box.style.transform = `translate(${x}px, ${Math.max(8, y)}px)`;
  });
  window.addEventListener("scroll", () => box && (box.hidden = true), { passive: true });
})();

function giftCard(g, i, mini = false) {
  return `<div class="gift ${g.big ? "big" : ""} ${mini ? "mini" : ""} pop" style="--d:${i * 40}ms"><span class="gd">День ${g.day}</span><span class="gi gi-${g.icon}">${{ coin: tx("goldcoin"), star: tx("starcoin"), drop: tx("stardrop"), crown: tx("titul") }[g.icon] || ic(g.icon)}</span><b>${esc(g.title)}</b>${mini ? "" : `<small>${esc(g.sub)}</small>`}</div>`;
}

/* =====================  Рулетка наград  =====================
   Лента призов, как при открытии кейса: карточки едут вправо и останавливаются под стрелкой.
   Приз выбирает хаб, лента только показывает его. */
const REEL = { n: 64, from: 57, to: 6, ms: 7600 };
const PRIZE_TX = { coin: "goldcoin", star: "starcoin", drop: "ic_s_stardrop", key: "box_small" };
const prizeRar = (c) => RAR[c >= 20 ? "COMMON" : c >= 10 ? "UNCOMMON" : c >= 6 ? "RARE" : c >= 3 ? "EPIC" : "LEGENDARY"][1];
const prizeCard = (p) => { const n = parseInt(p.name, 10); return `<div class="rl" style="--c:${prizeRar(p.chance)}">${tx(PRIZE_TX[p.icon] || "ic_s_stardrop")}${n ? `<b>${n}</b>` : ""}<span>${esc(n ? p.name.replace(/^\d+\s*/, "") : p.name)}</span></div>`; };
const reelSound = (() => {
  let ac; const on = () => load("reelSnd") !== "0";
  const beep = (f, len, vol, type = "square", at = 0) => { if (!on()) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); } catch {} };
  return { on, tick: () => beep(1150, .035, .035), win: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .28, .06, "triangle", i * .09)) };
})();
async function mountWheel(box) {
  let d; const alive = () => document.body.contains(box);
  try { d = await api("/wheel"); if (!d.enabled) throw 0; }
  catch { if (alive()) box.innerHTML = `<p class="muted">Рулетка сейчас недоступна. Обнови страницу через минуту.</p>`; return; }
  if (!alive()) return;
  const skew = d.now * 1000 - Date.now(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sum = d.prizes.reduce((a, p) => a + p.chance, 0);
  // Соседние карточки берём по тем же шансам, что и сам приз: лента не показывает редкое чаще, чем оно падает.
  const rnd = (not) => { for (let k = 0; ; k++) { let x = Math.random() * sum, i = 0; while (i < d.prizes.length - 1 && (x -= d.prizes[i].chance) > 0) i++; if (i !== not || k > 3) return i; } };
  box.innerHTML = `<div class="reel" id="reel"><div class="reel-strip" id="reelStrip"></div><i class="reel-mark"></i></div>
    <div class="reel-ctl"><div id="wheelMsg" aria-live="polite"></div><div class="reel-btns"><button type="button" class="btn big" id="wheelGo">Крутить</button><button type="button" class="reel-snd" id="reelSnd"></button></div></div>
    <div class="reel-all"><h4>Что может выпасть</h4><div>${[...d.prizes].sort((a, b) => b.chance - a.chance).map((p) => `<div class="rl-c">${prizeCard(p)}<em>${pct(p.chance)}</em></div>`).join("")}</div></div>`;
  const strip = $("#reelStrip"), reel = $("#reel"), msg = $("#wheelMsg"), btn = $("#wheelGo"), snd = $("#reelSnd");
  const sndUi = () => { snd.textContent = reelSound.on() ? "Звук: вкл" : "Звук: выкл"; }; sndUi(); snd.onclick = () => { save("reelSnd", reelSound.on() ? "0" : "1"); sndUi(); };
  let busy = false, pos = REEL.to + .5;
  const cell = () => strip.firstElementChild?.offsetWidth + parseFloat(getComputedStyle(strip).columnGap || 0) || 1;
  const half = () => parseFloat(getComputedStyle(strip).columnGap || 0) / 2;
  const place = () => { strip.style.transform = `translate3d(${reel.clientWidth / 2 + half() - pos * cell()}px,0,0)`; };
  const fill = (at, prize) => { const a = []; for (let k = 0; k < REEL.n; k++) a.push(rnd(a[k - 1])); if (at != null) a[at] = prize; strip.innerHTML = a.map((i) => prizeCard(d.prizes[i])).join(""); };
  const shown = d.last && !d.last.redeemed ? d.prizes.findIndex((p) => p.name === d.last.prize) : -1;
  fill(shown >= 0 ? REEL.to : null, shown); place(); if (shown >= 0) win();
  const ro = new ResizeObserver(() => (alive() ? busy || place() : ro.disconnect())); ro.observe(reel);
  function win() { reel.classList.add("done"); strip.children[REEL.to].classList.add("win"); }
  const spinTo = (prize) => new Promise((done) => {
    reel.classList.remove("done"); fill(REEL.to, prize);
    // Номер карточки под стрелкой уменьшается, значит сама лента едет вправо.
    const w = cell(), mid = reel.clientWidth / 2 + half(), a = REEL.from + .5, b = REEL.to + .5 + (Math.random() - .5) * .76, T = calm ? 1 : REEL.ms, t0 = performance.now(); let last = REEL.from;
    pos = a; place();
    const frame = (now) => {
      if (!alive()) return done();
      const t = Math.min(1, Math.max(0, (now - t0) / T)); pos = a + (b - a) * (1 - Math.pow(1 - t, 4));
      strip.style.transform = `translate3d(${mid - pos * w}px,0,0)`;
      const k = Math.floor(pos); if (k !== last) { last = k; reelSound.tick(); }
      if (t < 1) return requestAnimationFrame(frame);
      const from = pos, s0 = performance.now(); // остановились у края карточки: мягко ставим её по центру
      const snap = (n2) => { const q = Math.min(1, Math.max(0, (n2 - s0) / 260)); pos = from + (REEL.to + .5 - from) * q * (2 - q); place(); if (q < 1 && alive()) return requestAnimationFrame(snap); win(); reelSound.win(); done(); };
      requestAnimationFrame(snap);
    };
    requestAnimationFrame(frame);
  });
  const code = (l) => `<button type="button" class="cmdcopy" data-code="${esc(l.code)}"><code>/promo ${esc(l.code)}</code>${ic("copy")}</button>`;
  const draw = (fresh) => {
    if (!d.auth) { msg.innerHTML = `<h3>Открывай раз в сутки</h3><p>Войди в аккаунт, чтобы крутить. Приз придёт на твой ник.</p>`; btn.textContent = "Войти"; btn.onclick = () => go("#/login"); return; }
    const l = d.last, live = l && !l.redeemed && l.expires_at * 1000 > Date.now() + skew, old = (d.pending || []).filter((x) => x.code !== l?.code);
    msg.innerHTML = (live ? `<h3>${fresh ? "Выпало" : "Твой приз"}: ${esc(l.prize)}</h3>
        <p>Зайди на сервер как <b>${esc(l.nick)}</b> и напиши в чат до ${new Date(l.expires_at * 1000).toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}:</p>${code(l)}`
      : `<h3>Открывай раз в сутки</h3><p>${l?.redeemed ? `В прошлый раз выпало: ${esc(l.prize)}.` : "Одно вращение каждые 24 часа, бесплатно."}</p>`)
      + (old.length ? `<div class="won-old"><small>Ещё не забрано</small>${old.map((x) => `<div><span>${esc(x.prize)}</span>${code(x)}</div>`).join("")}</div>` : "");
    msg.querySelectorAll("[data-code]").forEach((b) => (b.onclick = () => copyText(`/promo ${b.dataset.code}`, "Команда скопирована")));
    tick();
  };
  const tick = () => {
    if (busy || !d.auth) return;
    const left = Math.ceil(d.next_at - (Date.now() + skew) / 1000), p = (x) => String(x).padStart(2, "0");
    btn.disabled = left > 0;
    btn.textContent = left > 0 ? `Снова через ${p(Math.floor(left / 3600))}:${p(Math.floor(left / 60) % 60)}:${p(left % 60)}` : "Крутить";
  };
  const timer = setInterval(() => (alive() ? tick() : clearInterval(timer)), 1000);
  btn.onclick = async () => {
    if (busy) return;
    busy = true; btn.disabled = true; btn.textContent = "Крутится…";
    try {
      const r = await api("/wheel/spin", { method: "POST" });
      await spinTo(r.index);
      d.pending = [r.last, ...(d.pending || [])]; d.last = r.last; d.next_at = r.next_at; busy = false;
      if (alive()) draw(true);
    } catch (e) {
      busy = false; toast(e.message, "warn");
      try { d = await api("/wheel"); } catch {}
      if (alive()) draw();
    }
  };
  draw();
}

function protChart() {
  // Нагрудники и числа — из Oraxen сервера (brawllegends_sets.yml), путь через Гравитрон.
  const steps = [["Бравл Таун", 2], ["Адский город", 4], ["Феникс Таун", 6], ["Лайт Таун", 8], ["Гравитрон", 10], ["Тюрьма", 14], ["Пришельцы", 19], ["Город кузнецов", 25], ["Один", 35, "y"], ["Зевс", 40, "r"]];
  return `<div class="climb pop"><div class="cl-row">${steps.map(([n, v, k], i) => `<div class="cl ${k || ""}" style="--h:${v}">${tx("arm_" + (i + 1), "cl-arm")}<div class="cl-st"><b>${v}</b></div><span>${k ? "бог" : i + 1}</span><small>${esc(n)}</small></div>`).join("")}</div>
    <div class="cl-notes"><p>${tx("arm_5")}<span>В каждом городе минимум <b>два сета</b> и два меча</span></p><p>${tx("ic_powerpoint")}<span>Города ветки дают эффект <b>I, II, III</b>, сет бога — <b>IV и ульту</b></span></p><p>${tx("arm_10")}<span>Жёлтый путь ведёт к богу с защитой <b>35</b>, красный — <b>40</b></span></p></div></div>`;
}

function bindRoute() {
  const box = $("#routeBox"); if (!box) return;
  box.addEventListener("change", (e) => {
    const k = e.target.dataset.step; if (!k) return;
    const done = loadJson("done", {}); if (e.target.checked) done[k] = 1; else delete done[k];
    save("done", JSON.stringify(done)); box.innerHTML = routePanel();
    if (Object.keys(done).length && $$("#routeBox li").every((li) => li.classList.contains("done"))) toast("Путь пройден — ты бог! 👑", "crown");
  });
  box.addEventListener("click", (e) => { if (e.target.id === "resetGoal") { save("goal", null); save("done", null); pages.tree(); } });
}

/* =====================  Роутер и глобальные мелочи  ===================== */
const PATHS = ["tree", "gods", "cities", "guide", "modes", "donate", "rewards", "faq", "news"];
function go(hash) { if (location.hash !== hash) location.hash = hash; else route(); }
async function route() {
  // адреса вида brawllegends.com/donate: их открывают из поиска; по меню дальше ходим через #/
  const seg = location.pathname.split("/").pop();
  if (location.hash && PATHS.includes(seg)) history.replaceState(null, "", location.pathname.slice(0, -seg.length) + location.search + location.hash);
  const name = location.hash.replace(/^#\/?/, "").split("?")[0] || (PATHS.includes(seg) ? seg : "home");
  const key = { start: "guide", pay: "donate", ranks: "donate" }[name] || name;
  $$(".links a, .more-menu a").forEach((a) => a.classList.toggle("active", a.dataset.route === key));
  $("#moreBtn")?.classList.toggle("active", $$(".more-menu a").some((a) => a.dataset.route === key));
  $("#links").classList.remove("open"); $(".more")?.classList.remove("open");
  closeDrawer(); pages._spy = null;
  window.scrollTo(0, 0);
  view.classList.remove("enter"); void view.offsetWidth; view.classList.add("enter");
  await (pages[name] || pages.notfound)();
  document.title = ({ home: "BrawlLegends — Minecraft-сервер в стиле Brawl Stars", tree: "Дерево веток", gods: "Боги", cities: "Города", guide: "Гайд", modes: "Режимы", donate: "Донат", pay: "Оплата", rewards: "Награды", faq: "FAQ", news: "Новости", login: "Вход", register: "Регистрация", cabinet: "Кабинет", admin: "Админка" }[name] || "BrawlLegends") + (name === "home" ? "" : " · BrawlLegends");
}
window.addEventListener("hashchange", route);
$("#burger").onclick = () => $("#links").classList.toggle("open");
$("#moreBtn").onclick = (e) => { e.stopPropagation(); $(".more").classList.toggle("open"); };
document.addEventListener("click", (e) => { if (!e.target.closest(".more")) $(".more")?.classList.remove("open"); });
document.addEventListener("click", (e) => { const b = e.target.closest("[data-eye]"); if (!b) return; const inp = $("#" + b.dataset.eye); inp.type = inp.type === "password" ? "text" : "password"; b.classList.toggle("on"); });

// прогресс чтения, кнопка «наверх», тень шапки
const onScroll = () => {
  const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  $("#progress").style.transform = `scaleX(${p})`;
  $("#toTop").classList.toggle("show", h.scrollTop > 600);
  $(".nav").classList.toggle("scrolled", h.scrollTop > 8);
  pages._spy?.();
};
window.addEventListener("scroll", onScroll, { passive: true });
$("#toTop").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
// «/» — поиск по командам

// всплывающие подсказки data-tip
(() => {
  const tip = $("#tip");
  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest("[data-tip]"); if (!t) { tip.hidden = true; return; }
    tip.textContent = t.dataset.tip; tip.hidden = false;
    const r = t.getBoundingClientRect(); const w = tip.offsetWidth;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
    tip.style.top = r.top - tip.offsetHeight - 10 + "px";
  });
  window.addEventListener("scroll", () => (tip.hidden = true), { passive: true });
})();

(async function init() {
  $("#footIp").textContent = SITE.ip; $("#footIp").onclick = copyIp;
  $("#footYear").textContent = SITE.years || "2024–2027";
  renderSocials();
  if (token) { try { me = await api("/me"); } catch { token = null; save("token", null); } }
  renderNav();
  await route();

  const list = await servers(); const st = list[0]?.status;
  $("#navStatus").innerHTML = `<span class="dot ${st?.online ? "on" : "off"}"></span>${st?.online ? `${st.players} онлайн` : "оффлайн"}`;
})();
