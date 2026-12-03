// Genera todas las páginas HTML del sitio en public/.

import fs from "node:fs";
import path from "node:path";
import config from "../config.js";

const T = {
  en: {
    tagline: "Economy, markets, tech & the world — what moves your money",
    trending: "Trending now",
    latest: "Just in",
    seeAll: "See all",
    readAt: "Read the full story at",
    whyMatters: "Why it matters",
    keyPoints: "Key points",
    related: "More stories",
    share: "Share",
    shareEnd: "Share this story",
    nlTitle: "Get the news that moves your money",
    nlMenu: "Get alerts",
    nlShort: "Alerts",
    followUs: "Follow PixelContent",
    nlSub: "Breaking news, market calls and the weirdest true stories in your inbox. Free.",
    nlName: "Your name (optional)",
    nlEmail: "Your email",
    nlBtn: "Notify me",
    nlOk: "You're in! Check your inbox for a welcome email.",
    nlErr: "Something went wrong. Please try again.",
    nlBadEmail: "Please enter a valid email.",
    nlPrivacy: "No spam. Unsubscribe anytime.",
    comments: "Comments",
    commentsIntro: "What do you think? Keep it civil: insults and spam are removed.",
    copy: "Copy link",
    copied: "Link copied",
    sources: "sources",
    via: "via",
    ad: "Advertisement",
    home: "Home",
    about: "About",
    privacy: "Privacy",
    updated: "Updated",
    summaryBy: "Written by the PixelContent newsroom from public reports. Original reporting:",
    byline: "PixelContent Newsroom · Analysis",
    pixelTake: "Pixel's take",
    briefFrom: "Brief provided by",
    footer:
      "PixelContent gathers headlines from trusted outlets and links to the original reporting. Headlines, images and trademarks belong to their respective owners.",
    breaking: "Breaking",
    markets: "Markets",
    coveredBy: (n) => `${n} outlets covering`,
    langName: "English",
    other: "Español",
    catIntro: (c) => `The latest ${c.toLowerCase()} news from the world's leading outlets, updated around the clock.`,
    predictions: "Predictions",
    predTitle: "Market Predictions & Analysis",
    predIntro: (n) => `What the most-followed analysts on Wall Street and in crypto are saying, and PixelContent's own call for the next ${n} days.`,
    ourCall: "Our call",
    analystsSay: "What the analysts say",
    consensus: "Consensus",
    fundamentals: "Fundamentals",
    catalysts: "What to watch",
    risks: "What would prove us wrong",
    target: (n) => `${n}-day target`,
    confidence: "Confidence",
    stanceName: { bullish: "Bullish", neutral: "Neutral", bearish: "Bearish" },
    confName: { low: "Low", medium: "Medium", high: "High" },
    caseName: { bull: "Bull case", base: "Base case", bear: "Bear case" },
    trackRecord: "Our track record",
    trackIntro: "Every call is graded against the real price when it expires: hits and misses, all public.",
    dirHits: "Direction right",
    rangeHits: "Inside our range",
    gradedN: (n) => `${n} calls graded`,
    firstResults: (d) => `Our first calls are graded on ${d}. Every result will be published here, hit or miss.`,
    disclaimer: "Analysis and opinion for information and entertainment only. This is not financial advice. Markets are risky, and past accuracy does not guarantee future results.",
    noAnalysts: "No named analyst calls in today's sources.",
    weekCalls: "This week's market calls",
    basedOn: (n) => `Based on ${n} analysis and market pieces`,
    predSoon: "Our market predictions are being prepared. Check back soon.",
    resultCol: ["Date", "Market", "Our call", "Range", "Result", ""],
  },
  es: {
    tagline: "Economía, bolsa, tecnología y el mundo — lo que mueve tu dinero",
    trending: "Tendencias",
    latest: "Lo último",
    seeAll: "Ver todo",
    readAt: "Lee la nota completa en",
    whyMatters: "Por qué importa",
    keyPoints: "Puntos clave",
    related: "Más noticias",
    share: "Compartir",
    shareEnd: "Comparte esta noticia",
    nlTitle: "Recibe las noticias que mueven tu dinero",
    nlMenu: "Recibe alertas",
    nlShort: "Alertas",
    followUs: "Sigue a PixelContent",
    nlSub: "Última hora, predicciones de mercado y las historias más raras en tu correo. Gratis.",
    nlName: "Tu nombre (opcional)",
    nlEmail: "Tu correo",
    nlBtn: "Avísame",
    nlOk: "¡Listo! Revisa tu correo: te enviamos la bienvenida.",
    nlErr: "Algo salió mal. Inténtalo de nuevo.",
    nlBadEmail: "Escribe un correo válido.",
    nlPrivacy: "Sin spam. Te das de baja cuando quieras.",
    comments: "Comentarios",
    commentsIntro: "¿Qué opinas? Con respeto: los insultos y el spam se eliminan.",
    copy: "Copiar enlace",
    copied: "Enlace copiado",
    sources: "fuentes",
    via: "vía",
    ad: "Publicidad",
    home: "Inicio",
    about: "Quiénes somos",
    privacy: "Privacidad",
    updated: "Actualizado",
    summaryBy: "Escrito por la redacción de PixelContent a partir de información pública. Nota original:",
    byline: "Redacción PixelContent · Análisis",
    pixelTake: "El toque Pixel",
    briefFrom: "Avance proporcionado por",
    footer:
      "PixelContent reúne titulares de medios confiables y enlaza a la nota original. Titulares, imágenes y marcas pertenecen a sus respectivos dueños.",
    breaking: "Última hora",
    markets: "Mercados",
    coveredBy: (n) => `${n} medios lo cubren`,
    langName: "Español",
    other: "English",
    catIntro: (c) => `Las noticias más recientes de ${c.toLowerCase()} de los principales medios, actualizadas todo el día.`,
    predictions: "Predicciones",
    predTitle: "Predicciones y análisis de mercados",
    predIntro: (n) => `Lo que dicen los analistas más seguidos de Wall Street y del mundo cripto, y la postura propia de PixelContent para los próximos ${n} días.`,
    ourCall: "Nuestra postura",
    analystsSay: "Qué dicen los analistas",
    consensus: "Consenso",
    fundamentals: "Fundamentales",
    catalysts: "Qué vigilar",
    risks: "Qué nos haría equivocarnos",
    target: (n) => `Objetivo a ${n} días`,
    confidence: "Confianza",
    stanceName: { bullish: "Alcista", neutral: "Neutral", bearish: "Bajista" },
    confName: { low: "Baja", medium: "Media", high: "Alta" },
    caseName: { bull: "Escenario alcista", base: "Escenario base", bear: "Escenario bajista" },
    trackRecord: "Nuestro historial",
    trackIntro: "Cada predicción se califica contra el precio real al vencer: aciertos y fallos, todo público.",
    dirHits: "Dirección acertada",
    rangeHits: "Dentro de nuestro rango",
    gradedN: (n) => `${n} predicciones calificadas`,
    firstResults: (d) => `Nuestras primeras predicciones se califican el ${d}. Publicaremos cada resultado aquí, acierto o fallo.`,
    disclaimer: "Análisis y opinión con fines informativos y de entretenimiento. No es asesoría financiera. Los mercados tienen riesgo y los aciertos pasados no garantizan resultados futuros.",
    noAnalysts: "Hoy las fuentes no citan predicciones de analistas con nombre.",
    weekCalls: "Predicciones de la semana",
    basedOn: (n) => `Basado en ${n} análisis y notas de mercado`,
    predSoon: "Estamos preparando nuestras predicciones de mercado. Vuelve pronto.",
    resultCol: ["Fecha", "Mercado", "Postura", "Rango", "Resultado", ""],
  },
};

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cats = config.categories;
const catOf = (id) => cats.find((c) => c.id === id) || cats[0];
const ICON = {
  economy: "M3 17l6-6 4 4 8-8M14 7h7v7",
  markets: "M4 19V9M10 19V5M16 19v-7M22 19H2",
  tech: "M4 5h16v11H4zM8 20h8M12 16v4",
  gadgets: "M12 2l2.4 5.6L20 10l-5.6 2.4L12 18l-2.4-5.6L4 10l5.6-2.4z",
  crypto: "M9 4v16M13 4v16M7 8h8a3 3 0 010 6H7m0 0h9a3 3 0 010 6H7",
  politics: "M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M12 3l9 5H3z",
  world: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
  freak: "M12 2c4.4 0 8 3.4 8 7.8 0 4.6-4.6 9.6-8 12.2-3.4-2.6-8-7.6-8-12.2C4 5.4 7.6 2 12 2zM8 10.5c1.2 0 2.4 1 2.6 2.2-1.3.3-2.8-.6-2.6-2.2zM16 10.5c-1.2 0-2.4 1-2.6 2.2 1.3.3 2.8-.6 2.6-2.2z",
};
// íconos de redes para los botones de compartir
const NET = {
  x: '<path fill="currentColor" stroke="none" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.8-6.3L5.5 21H2.4l7.2-8.2L2 3h6.3l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />',
  facebook: '<path d="M15 3h-2.5A3.5 3.5 0 009 6.5V9H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h2z" />',
  whatsapp: '<path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.3-1.2z" /><path d="M9 8.5c0 3.5 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 01-2.8-2.8l.9-1-1-2z" />',
  telegram: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z" /><path d="M9 13l9-7" />',
  linkedin: '<path d="M4 9h4v11H4zM6 4a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.6c.6-1 1.8-1.8 3.5-1.8 2.4 0 3.5 1.5 3.5 4.3V20h-4v-6c0-1.3-.5-2-1.6-2-1.2 0-1.9.8-1.9 2.2V20h-3.5z" />',
  reddit: '<circle cx="12" cy="14" r="7" /><path d="M9 13h.01M15 13h.01M9.5 16.5c1.5 1 3.5 1 5 0M14 7l1-4 4 1M19 4h.01" />',
  email: '<path d="M3 5h18v14H3z" /><path d="M3 6l9 7 9-7" />',
  copy: '<path d="M9 9h11v11H9z" /><path d="M5 15H4V4h11v1" />',
  native: '<path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6" />',
};
const SOC = {
  youtube: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12a31 31 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/></svg>',
  facebook: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12a12 12 0 10-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0024 12z"/></svg>',
};
const netIcon = (k) => `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NET[k]}</svg>`;
const icon = (id, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[id] || ICON.world}"/></svg>`;

function fmtPrice(m) {
  const p = m.price;
  if (p == null) return "—";
  const d = p >= 1000 ? 0 : p >= 10 ? 2 : 4;
  return p.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export function renderSite({ editions, summaries, markets, analysis, root }) {
  const out = path.join(root, "public");
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, "assets"), { recursive: true });
  for (const f of fs.readdirSync(path.join(root, "src"))) fs.copyFileSync(path.join(root, "src", f), path.join(out, "assets", f));

  const site = (config.siteUrl || "").replace(/\/$/, "");
  const builtAt = new Date().toISOString();
  const ads = config.adsense;
  const sitemap = [];
  let count = 0;

  const write = (rel, html, { index = true } = {}) => {
    const file = path.join(out, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    if (site && index) sitemap.push(`${site}/${rel.replace(/index\.html$/, "")}`);
    count++;
  };

  for (const lang of ["en", "es"]) {
    const t = T[lang];
    const other = lang === "en" ? "es" : "en";
    const sums = summaries[lang] || {};
    // Cuando ya hay suficientes notas propias de PixelContent, el sitio muestra solo esas
    // (completas, escritas por nosotros). Mientras tanto, muestra los avances del RSS.
    const own = editions[lang].filter((s) => sums[s.id]);
    // secciones nuevas o con pocas notas propias (p. ej. Freak News al arrancar) muestran también los avances del RSS
    const ownPerCat = own.reduce((m, s) => ((m[s.cat] = (m[s.cat] || 0) + 1), m), {});
    const ageH = (s) => (Date.now() - Date.parse(s.date)) / 3600e3;
    // los avances del RSS de las últimas 6 horas siempre entran, para que la portada tenga lo más nuevo
    const stories =
      own.length >= config.ai.minOwnToShowOnly
        ? [...own, ...editions[lang].filter((s) => !sums[s.id] && ((ownPerCat[s.cat] || 0) < 6 || ageH(s) < 6))]
        : editions[lang];
    const base = lang === "en" ? "" : "es/";

    // depth → prefijo relativo hacia la raíz del sitio
    const prefixFor = (rel) => "../".repeat((base + rel).split("/").length - 1);
    const headline = (s) => (sums[s.id]?.headline || s.title);
    const hrefFor = (s, pre) => `${pre}${base}story/${s.id}.html`;
    const ext = () => "";

    const distinct = (list) => {
      const seen = new Set();
      return list.filter((s) => !seen.has(s.cluster || s.id) && seen.add(s.cluster || s.id));
    };
    // las notas con artículo propio de PixelContent van primero
    const rank = (s) => s.score + (sums[s.id] ? 6 : 0);
    const byScore = distinct([...stories].sort((a, b) => rank(b) - rank(a)));
    const byDate = [...stories].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    // portada: primero lo de las últimas 12 horas; si hay pocas, se amplía a 24 y luego a 36
    const recentScored = [12, 24, 36].map((h) => byScore.filter((s) => ageH(s) < h)).find((l) => l.length > 10) || [];

    // ── piezas ──────────────────────────────────────────────
    const thumb = (s, cls = "") => {
      const c = catOf(s.cat);
      return `<div class="thumb ${cls}${s.image ? "" : " noimg"}" style="--c:${c.color}">
  <span class="ph">${icon(c.id, 34)}<b>${esc(c[lang])}</b></span>
  ${s.image ? `<img src="${esc(s.image)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('noimg');this.remove()">` : ""}
</div>`;
    };
    const kicker = (s, pre) => {
      const c = catOf(s.cat);
      return `<a class="kicker" href="${pre}${base}${c.id}.html" style="--c:${c.color}">${esc(c[lang])}</a>`;
    };
    const meta = (s) =>
      `<div class="meta"><span class="src">${esc(s.source)}</span><span class="dot"></span><time datetime="${s.date}">${s.date.slice(0, 10)}</time>${
        s.coverage >= 3 ? `<span class="hot" title="${esc(t.coveredBy(s.coverage))}">🔥 ${s.coverage}</span>` : ""
      }</div>`;

    const card = (s, pre, variant = "card") => {
      const h = hrefFor(s, pre);
      const ex = sums[s.id]?.summary || s.excerpt;
      if (variant === "row")
        return `<article class="row"><a href="${esc(h)}"${ext(s)}>${thumb(s, "sm")}</a><div>${kicker(s, pre)}<h3><a href="${esc(h)}"${ext(s)}>${esc(headline(s))}</a></h3>${meta(s)}</div></article>`;
      if (variant === "mini")
        return `<article class="mini"><h3><a href="${esc(h)}"${ext(s)}>${esc(headline(s))}</a></h3>${meta(s)}</article>`;
      const shareBtn = `<button class="card-share" data-cardshare data-path="${base}story/${s.id}.html" data-title="${esc(headline(s))}" aria-label="${t.share}" title="${t.share}">${netIcon("native")}</button>`;
      return `<article class="${variant}"><a href="${esc(h)}"${ext(s)} class="img-link">${thumb(s)}</a>${shareBtn}<div class="body">${kicker(s, pre)}<h3><a href="${esc(h)}"${ext(s)}>${esc(
        headline(s)
      )}</a></h3>${variant !== "small" && ex ? `<p>${esc(ex)}</p>` : ""}${meta(s)}</div></article>`;
    };

    const adBox = (slot, cls = "") => {
      if (ads.client && ads.slots[slot])
        return `<div class="ad ${cls}"><span class="ad-label">${t.ad}</span><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(ads.client)}" data-ad-slot="${esc(
          ads.slots[slot]
        )}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></div>`;
      if (!ads.client && ads.showPlaceholders) return `<div class="ad ad-ph ${cls}"><span class="ad-label">${t.ad}</span><span>AdSense · ${slot}</span></div>`;
      return "";
    };

    const trendingList = (list, pre) =>
      `<section class="trending"><h2 class="sec-title"><span>${t.trending}</span></h2><ol>${list
        .map(
          (s, i) =>
            `<li><span class="num">${i + 1}</span><div><a href="${esc(hrefFor(s, pre))}"${ext(s)}>${esc(headline(s))}</a>${meta(s)}</div></li>`
        )
        .join("")}</ol></section>`;


    // ── predicciones ────────────────────────────────────────
    const P = analysis && analysis.markets?.length ? analysis : null;
    const L = (o, k) => o[`${k}_${lang}`] ?? o[`${k}_en`] ?? "";
    const num = (x) => (x == null || isNaN(x) ? "—" : fmtPrice({ price: Number(x) }));
    const arrow = (st) => (st === "bullish" ? "▲" : st === "bearish" ? "▼" : "●");
    const stanceTag = (st, cls = "") => `<span class="stance s-${st} ${cls}">${arrow(st)} ${esc(t.stanceName[st] || st)}</span>`;
    const predTeaser = (pre) =>
      P
        ? `<section class="pred-teaser"><h2 class="sec-title" style="--c:#ff4b2b"><span>📈 ${t.weekCalls}</span><a href="${pre}${base}predictions.html">${t.seeAll} →</a></h2><ul>${P.markets
            .map(
              (m) =>
                `<li><a href="${pre}${base}predictions.html#m-${m.id}"><span class="pt-l">${esc(L(m, "label"))}</span><span class="pt-t">${num(m.target_low)}–${num(m.target_high)}</span>${stanceTag(m.stance, "mini")}</a></li>`
            )
            .join("")}</ul></section>`
        : "";

    const head = ({ title, desc, rel, image, jsonld = "", altRel, noindex = false }) => {
      const pre = prefixFor(rel);
      const canonical = site ? `${site}/${base}${rel.replace(/index\.html$/, "")}` : "";
      const alt = altRel !== undefined && site ? `${site}/${other === "es" ? "es/" : ""}${altRel.replace(/index\.html$/, "")}` : "";
      return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? `<meta name="robots" content="noindex, follow">` : ""}
${canonical ? `<link rel="canonical" href="${canonical}">` : ""}
${alt ? `<link rel="alternate" hreflang="${lang}" href="${canonical}"><link rel="alternate" hreflang="${other}" href="${alt}">` : ""}
<meta property="og:type" content="${jsonld ? "article" : "website"}">
<meta property="og:site_name" content="${config.siteName}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ""}
${image ? `<meta property="og:image" content="${esc(image)}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1020">
<link rel="icon" href="${pre}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${pre}assets/styles.css">
${ads.client ? `<meta name="google-adsense-account" content="${esc(ads.client)}">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(ads.client)}" crossorigin="anonymous"></script>` : ""}
${jsonld}
</head>`;
    };

    const header = (rel, active, altRel) => {
      const pre = prefixFor(rel);
      const toggleHref = `${pre}${other === "es" ? "es/" : ""}${altRel ?? "index.html"}`;
      const tick = byDate.slice(0, 14);
      const now = new Date();
      return `<body data-lang="${lang}"${rel === "index.html" ? ` data-home="${lang}"` : ""}>
<div class="topbar"><div class="wrap">
  <span class="today" data-today>${now.toISOString().slice(0, 10)}</span>
  <span class="updated">${t.updated} <time datetime="${builtAt}">${builtAt.slice(11, 16)} UTC</time></span>
  <div class="lang"><a href="${pre}${base}${rel}" class="on" aria-current="true">${lang.toUpperCase()}</a><a href="${toggleHref}" data-setlang="${other}" hreflang="${other}">${other.toUpperCase()}</a></div>
</div></div>
<header class="masthead"><div class="wrap">
  <a class="logo" href="${pre}${base}index.html" aria-label="${config.siteName}"><span class="logo-mark">P</span><span class="logo-word">pixel<em>content</em></span></a>
  <p class="tagline">${t.tagline}</p>
  ${config.newsletter?.webhook ? `<a class="hd-notify" href="#notify" data-goto-notify aria-label="${t.nlMenu}">🔔 <span class="hn-long">${t.nlMenu}</span><span class="hn-short">${t.nlShort}</span></a>` : ""}
  <button class="menu-btn" aria-label="Menu" aria-controls="site-nav" data-menu><svg class="i-open" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg><svg class="i-close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
</div></header>
<nav class="catnav" id="site-nav" data-nav><div class="wrap">
  <a href="${pre}${base}index.html" class="${active === "home" ? "on" : ""}">${t.home}</a>
  <a href="${pre}${base}predictions.html" class="nav-pred ${active === "predictions" ? "on" : ""}" style="--c:#ff4b2b">📈 ${t.predictions}</a>
  ${config.newsletter?.webhook ? `<a href="#notify" class="nav-notify" data-goto-notify>🔔 ${t.nlMenu}</a>` : ""}
  ${cats.map((c) => `<a href="${pre}${base}${c.id}.html" class="${active === c.id ? "on" : ""}" style="--c:${c.color}">${icon(c.id, 15)}${esc(c[lang])}</a>`).join("")}
  ${config.social?.youtube ? `<a href="${esc(config.social.youtube)}" class="nav-soc nav-yt" target="_blank" rel="noopener">${SOC.youtube} YouTube</a>` : ""}
  ${config.social?.facebook ? `<a href="${esc(config.social.facebook)}" class="nav-soc nav-fb" target="_blank" rel="noopener">${SOC.facebook} Facebook</a>` : ""}
</div></nav>
${
  markets.length
    ? `<div class="markets" aria-label="${t.markets}"><div class="mk-track">${[...markets, ...markets]
        .map(
          (m) =>
            `<span class="mk"><b>${esc(m.label)}</b> ${fmtPrice(m)} <i class="${m.change >= 0 ? "up" : "down"}">${m.change >= 0 ? "▲" : "▼"} ${Math.abs(m.change || 0).toFixed(2)}%</i></span>`
        )
        .join("")}</div></div>`
    : ""
}
<div class="breaking"><div class="wrap"><span class="b-label">${t.breaking}</span><div class="b-window"><div class="b-track">${[...tick, ...tick]
        .map((s) => `<a href="${esc(hrefFor(s, pre))}"${ext(s)}>${esc(headline(s))}</a>`)
        .join("<span class=\"sep\">•</span>")}</div></div></div></div>`;
    };

    const nl = config.newsletter || {};
    const notifyBox = (cls = "") =>
      nl.webhook
        ? `<section class="notify ${cls}" data-notify data-webhook="${esc(nl.webhook)}" data-lang="${lang}">
  <div class="nt-head"><span class="nt-icon" aria-hidden="true">🔔</span><div><h2>${t.nlTitle}</h2><p>${t.nlSub}</p></div></div>
  <form class="nt-form" novalidate>
    <input type="text" name="name" placeholder="${t.nlName}" maxlength="40" autocomplete="given-name">
    <input type="email" name="email" placeholder="${t.nlEmail}" required autocomplete="email">
    <input type="text" name="website" tabindex="-1" autocomplete="off" class="nt-hp" aria-hidden="true">
    <button type="submit">${t.nlBtn}</button>
  </form>
  <p class="nt-msg" data-ok="${esc(t.nlOk)}" data-err="${esc(t.nlErr)}" data-bad="${esc(t.nlBadEmail)}">${t.nlPrivacy}</p>
</section>`
        : "";

    const footer = (rel) => {
      const pre = prefixFor(rel);
      return `<div class="wrap nt-band" id="notify">${notifyBox("wide")}</div>
<footer class="footer"><div class="wrap">
  <div class="f-brand"><a class="logo" href="${pre}${base}index.html"><span class="logo-mark">P</span><span class="logo-word">pixel<em>content</em></span></a><p>${t.footer}</p></div>
  <div class="f-links">${cats.map((c) => `<a href="${pre}${base}${c.id}.html">${esc(c[lang])}</a>`).join("")}</div>
  <div class="f-links"><a href="${pre}${base}predictions.html">📈 ${t.predictions}</a><a href="${pre}${base}about.html">${t.about}</a><a href="${pre}${base}privacy.html">${t.privacy}</a><a href="${pre}${other === "es" ? "es/" : ""}index.html" data-setlang="${other}">${t.other}</a>${config.social?.youtube ? `<a href="${esc(config.social.youtube)}" target="_blank" rel="noopener">▶ YouTube</a>` : ""}${config.social?.facebook ? `<a href="${esc(config.social.facebook)}" target="_blank" rel="noopener">f Facebook</a>` : ""}</div>
  <p class="copy">© ${new Date().getFullYear()} ${config.siteName}</p>
</div></footer>
<div class="toast" data-toast>${t.copied}</div>
<script src="${pre}assets/app.js" defer></script>
</body></html>`;
    };

    // ── portada ─────────────────────────────────────────────
    {
      const rel = "index.html";
      const pre = prefixFor(rel);
      const pool = recentScored.length > 10 ? recentScored : byScore;
      const used = new Set();
      const usedClusters = new Set();
      const take = (list, n, pred = () => true) => {
        const r = [];
        for (const s of list) {
          if (r.length >= n) break;
          if (used.has(s.id) || usedClusters.has(s.cluster) || !pred(s)) continue;
          used.add(s.id);
          usedClusters.add(s.cluster);
          r.push(s);
        }
        return r;
      };
      const [lead] = take(pool, 1, (s) => s.image);
      const seenCats = new Set([lead?.cat]);
      const second = take(pool, 4, (s) => s.image && !seenCats.has(s.cat) && seenCats.add(s.cat));
      if (second.length < 4) second.push(...take(pool, 4 - second.length, (s) => s.image));
      const latest = byDate.filter((s) => !used.has(s.id)).slice(0, 8);
      const trending = byScore.slice(0, 10);

      const sections = cats
        .map((c, i) => {
          const list = take(
            [...stories].filter((s) => s.cat === c.id).sort((a, b) => rank(b) - rank(a)),
            7
          );
          list.sort((a, b) => !!b.image - !!a.image);
          if (!list.length) return "";
          const [big, ...rest] = list;
          const side = rest.slice(0, 2);
          const bottom = rest.slice(2, 6);
          return `<section class="cat-sec" style="--c:${c.color}">
  <h2 class="sec-title"><span>${icon(c.id, 18)} ${esc(c[lang])}</span><a href="${pre}${base}${c.id}.html">${t.seeAll} →</a></h2>
  <div class="cat-grid">${card(big, pre, "card big")}<div class="cat-side">${side.map((s) => card(s, pre, "card small")).join("")}</div></div>
  ${bottom.length ? `<div class="grid4">${bottom.map((s) => card(s, pre, "row")).join("")}</div>` : ""}
</section>${i % 2 === 1 ? adBox("infeed", "wide") : ""}`;
        })
        .join("");

      const html =
        head({
          title: `${config.siteName} — ${t.tagline}`,
          desc: t.tagline,
          rel,
          image: lead?.image,
          altRel: "index.html",
        }) +
        header(rel, "home", "index.html") +
        `<main class="wrap">
${adBox("leaderboard", "wide top")}
<section class="hero">
  ${lead ? card(lead, pre, "card lead") : ""}
  <div class="hero-side">${second.map((s) => card(s, pre, "card small")).join("")}</div>
</section>
<div class="layout">
  <div class="main-col">${sections}</div>
  <aside class="side-col">
    ${notifyBox("side")}
    ${predTeaser(pre)}
    <section class="latest"><h2 class="sec-title"><span><i class="live"></i>${t.latest}</span></h2>${latest.map((s) => card(s, pre, "mini")).join("")}</section>
    ${trendingList(trending, pre)}
    ${adBox("sidebar", "sticky")}
  </aside>
</div>
</main>` +
        footer(rel);
      write(base + rel, html);
    }

    // ── páginas por categoría ───────────────────────────────
    for (const c of cats) {
      const rel = `${c.id}.html`;
      const pre = prefixFor(rel);
      const list = stories.filter((s) => s.cat === c.id);
      const top = distinct([...list].sort((a, b) => rank(b) - rank(a)));
      const lead = top.find((s) => s.image) || top[0];
      const rest = list.filter((s) => s !== lead).sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 72);
      const chunks = [];
      for (let i = 0; i < rest.length; i += 12) chunks.push(rest.slice(i, i + 12));
      const html =
        head({ title: `${c[lang]} — ${config.siteName}`, desc: c[`intro_${lang}`] || t.catIntro(c[lang]), rel, image: lead?.image, altRel: rel }) +
        header(rel, c.id, rel) +
        `<main class="wrap">
<div class="cat-head" style="--c:${c.color}"><span class="cat-icon">${icon(c.id, 28)}</span><div><h1>${esc(c[lang])}</h1><p>${esc(c[`intro_${lang}`] || t.catIntro(c[lang]))}</p></div></div>
${adBox("leaderboard", "wide")}
<div class="layout">
  <div class="main-col">
    ${lead ? card(lead, pre, "card lead") : ""}
    ${chunks.map((ch) => `<div class="grid3">${ch.map((s) => card(s, pre, "card")).join("")}</div>`).join(adBox("infeed", "wide"))}
  </div>
  <aside class="side-col">${trendingList(top.slice(0, 8), pre)}${adBox("sidebar", "sticky")}</aside>
</div>
</main>` +
        footer(rel);
      write(base + rel, html);
    }

    const shareBar = (title, label, cls = "") =>
      `<div class="share ${cls}" data-share data-title="${esc(title)}">
      <span>${label}</span>
      <button data-net="native" class="sh-native" aria-label="${t.share}">${netIcon("native")}</button>
      ${["x", "facebook", "whatsapp", "telegram", "linkedin", "reddit", "email"]
        .map((k) => `<a data-net="${k}" class="sh-${k}" aria-label="${k === "x" ? "X" : k[0].toUpperCase() + k.slice(1)}" title="${k === "x" ? "X" : k[0].toUpperCase() + k.slice(1)}">${netIcon(k)}</a>`)
        .join("")}
      <button data-net="copy" class="sh-copy">${netIcon("copy")}<b>${t.copy}</b></button>
    </div>`;
    const cm = config.comments || {};
    const commentsBox = (s) => {
      const url = site ? `${site}/${base}story/${s.id}.html` : "";
      let widget = "";
      const g = cm.giscus || {};
      const sbc = cm.supabase || {};
      if (cm.provider === "supabase" && sbc.url && sbc.key)
        return `<section class="comments" id="comments" data-comments data-url="${esc(sbc.url)}" data-key="${esc(sbc.key)}" data-page="${esc(lang + "/" + s.id)}">
  <h2 class="sec-title"><span>💬 ${t.comments}</span><small data-c-count></small></h2>
  <div class="c-form" data-c-form></div>
  <div class="c-list" data-c-list></div>
</section>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
<script src="${prefixFor(`story/${s.id}.html`)}assets/comments.js" defer></script>`;
      if (cm.provider === "giscus" && g.repoId && g.categoryId)
        widget = `<script src="https://giscus.app/client.js" data-repo="${esc(g.repo)}" data-repo-id="${esc(g.repoId)}" data-category="${esc(g.category)}" data-category-id="${esc(g.categoryId)}" data-mapping="pathname" data-strict="1" data-reactions-enabled="1" data-emit-metadata="0" data-input-position="top" data-theme="transparent_dark" data-lang="${lang}" data-loading="lazy" crossorigin="anonymous" async></script>`;
      else if (cm.provider === "disqus" && cm.disqusShortname)
        widget = `<div id="disqus_thread"></div><script>var disqus_config=function(){this.page.url=${JSON.stringify(url)};this.page.identifier=${JSON.stringify(s.id + "-" + lang)};this.language=${JSON.stringify(lang)};};(function(){var d=document,s=d.createElement("script");s.src="https://${esc(cm.disqusShortname)}.disqus.com/embed.js";s.setAttribute("data-timestamp",+new Date());(d.head||d.body).appendChild(s);})();</script>`;
      else if (cm.provider === "cusdis" && cm.cusdisAppId)
        widget = `<div id="cusdis_thread" data-host="https://cusdis.com" data-app-id="${esc(cm.cusdisAppId)}" data-page-id="${esc(s.id + "-" + lang)}" data-page-url="${esc(url)}" data-page-title="${esc(headline(s))}" data-theme="auto" data-lang="${lang}"></div><script async defer src="https://cusdis.com/js/cusdis.es.js"></script>`;
      if (!widget) return "";
      return `<section class="comments" id="comments"><h2 class="sec-title"><span>💬 ${t.comments}</span></h2><p class="comments-intro">${t.commentsIntro}</p>${widget}</section>`;
    };

    // ── páginas de noticia: todas se leen dentro del sitio ──
    for (const s of stories) {
      const sum = sums[s.id];
      const rel = `story/${s.id}.html`;
      const pre = prefixFor(rel);
      const c = catOf(s.cat);
      const title = headline(s);
      const body = sum?.body?.length ? sum.body : sum?.summary ? [sum.summary] : [];
      const desc = (body[0] || s.excerpt || title).slice(0, 158);
      const related = byScore.filter((r) => r.cat === s.cat && r.id !== s.id).slice(0, 6);
      const jsonld = sum
        ? `<script type="application/ld+json">${JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: title,
            description: desc,
            image: s.image ? [s.image] : undefined,
            datePublished: s.firstSeen || s.date,
            dateModified: sum.at,
            inLanguage: lang,
            author: { "@type": "Organization", name: `${config.siteName} Newsroom` },
            publisher: { "@type": "Organization", name: config.siteName },
            isBasedOn: s.link,
          }).replace(/</g, "\\u003c")}</script>`
        : "";
      const article = sum
        ? `<div class="story-body">
      <p class="byline">${t.byline}</p>
      ${body.map((p, i) => `<p${i === 0 ? ' class="lede"' : ""}>${esc(p)}</p>`).join("\n      ")}
      ${sum.tone !== "serious" && sum.pixel_take ? `<aside class="take"><span class="take-badge">😏 ${t.pixelTake}</span><p>${esc(sum.pixel_take)}</p></aside>` : ""}
      <div class="why" style="--c:${c.color}"><h2>${t.whyMatters}</h2><p>${esc(sum.why_it_matters)}</p></div>
      ${adBox("article", "inline")}
      <h2>${t.keyPoints}</h2>
      <ul class="points">${(sum.key_points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="credit">${t.summaryBy} <a href="${esc(s.link)}" target="_blank" rel="noopener nofollow">${esc(s.source)}</a>.</p>
      <div class="tags">${(sum.tags || []).map((g) => `<span>#${esc(g)}</span>`).join("")}</div>
    </div>`
        : `<div class="story-body">
      ${s.excerpt ? `<p class="lede">${esc(s.excerpt)}</p>` : ""}
      ${adBox("article", "inline")}
      <p class="credit">${t.briefFrom} <a href="${esc(s.link)}" target="_blank" rel="noopener nofollow">${esc(s.source)}</a>.</p>
    </div>`;
      const html =
        head({ title: `${title} — ${config.siteName}`, desc, rel, image: s.image, jsonld, noindex: !sum }) +
        header(rel, c.id) +
        `<main class="wrap">
<div class="layout">
  <article class="story main-col">
    <nav class="crumbs"><a href="${pre}${base}index.html">${t.home}</a> › <a href="${pre}${base}${c.id}.html">${esc(c[lang])}</a></nav>
    ${kicker(s, pre)}
    <h1>${esc(title)}</h1>
    ${meta(s)}
    ${thumb(s, "story-img")}
    ${shareBar(title, t.share)}
    ${article}
    ${shareBar(title, t.shareEnd, "share-end")}
    <div class="follow-row"><span>${t.followUs}</span>${config.social?.youtube ? `<a class="fl-yt" href="${esc(config.social.youtube)}" target="_blank" rel="noopener">${SOC.youtube} YouTube</a>` : ""}${config.social?.facebook ? `<a class="fl-fb" href="${esc(config.social.facebook)}" target="_blank" rel="noopener">${SOC.facebook} Facebook</a>` : ""}</div>
    ${notifyBox("inline")}
    ${commentsBox(s)}
    <h2 class="sec-title"><span>${t.related}</span></h2>
    <div class="grid3">${related.map((r) => card(r, pre, "card")).join("")}</div>
  </article>
  <aside class="side-col">${trendingList(byScore.slice(0, 8), pre)}${adBox("sidebar", "sticky")}</aside>
</div>
</main>` +
        footer(rel);
      write(base + rel, html, { index: !!sum });
    }


    // ── página de predicciones y análisis ───────────────────
    {
      const rel = "predictions.html";
      const pre = prefixFor(rel);
      const H = P?.horizonDays || config.analysis.horizonDays;
      let bodyHtml;
      if (!P) bodyHtml = `<div class="pred-hero"><span class="pred-badge">📈 PixelContent Research</span><h1>${t.predTitle}</h1><p>${t.predSoon}</p></div>`;
      else {
        const total = P.markets.reduce((a, m) => a + (m.sources || 0), 0);
        const sc = P.score || {};
        const labelOf = (id) => {
          const m = config.analysis.markets.find((x) => x.id === id);
          return m ? m[lang] : id;
        };
        const board = P.markets
          .map(
            (m) => `<a class="pc-card s-${m.stance}" href="#m-${m.id}">
  <span class="pc-label">${esc(L(m, "label"))}</span>
  <b class="pc-price">${num(m.price)}</b>
  <i class="${(m.change1d || 0) >= 0 ? "up" : "down"}">${(m.change1d || 0) >= 0 ? "▲" : "▼"} ${Math.abs(m.change1d || 0).toFixed(2)}%</i>
  ${stanceTag(m.stance)}
  <span class="pc-target">${t.target(H)}: <b>${num(m.target_low)} – ${num(m.target_high)}</b></span>
</a>`
          )
          .join("");
        const track = sc.graded
          ? `<div class="track-nums"><div><b>${sc.directionRate}%</b><span>${t.dirHits}</span></div><div><b>${sc.rangeRate}%</b><span>${t.rangeHits}</span></div><div><b>${sc.graded}</b><span>${t.gradedN(sc.graded)}</span></div></div>
<table class="track-table"><thead><tr>${t.resultCol.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${(sc.recent || [])
              .map(
                (h) =>
                  `<tr><td>${h.date}</td><td>${esc(labelOf(h.market))}</td><td>${stanceTag(h.stance, "mini")}</td><td>${num(h.low)}–${num(h.high)}</td><td>${num(h.final)} <i class="${h.ret >= 0 ? "up" : "down"}">${h.ret >= 0 ? "+" : ""}${h.ret}%</i></td><td>${h.directionHit ? "✅" : "❌"}</td></tr>`
              )
              .join("")}</tbody></table>`
          : `<p class="track-soon">⏳ ${t.firstResults((sc.nextDue || P.due || "").slice(0, 10))}</p>`;
        const sections = P.markets
          .map((m, i) => {
            const analysts = (m.analysts || [])
              .map(
                (a) =>
                  `<li>${stanceTag(a.stance, "mini")}<div><b>${esc([a.name, a.firm].filter(Boolean).join(" · "))}</b><p>${esc(L(a, "call"))}</p><a href="${esc(a.url)}" target="_blank" rel="noopener nofollow">${esc(a.source)} ↗</a></div></li>`
              )
              .join("");
            const scen = (m.scenarios || [])
              .slice()
              .sort((a, b) => ["bull", "base", "bear"].indexOf(a.case) - ["bull", "base", "bear"].indexOf(b.case))
              .map(
                (x) =>
                  `<div class="sc sc-${x.case}"><div class="sc-top"><b>${t.caseName[x.case]}</b><span>${x.probability}%</span></div><div class="bar"><i style="width:${Math.max(3, Math.min(100, x.probability))}%"></i></div><p><b>${num(x.level)}</b> · ${esc(L(x, "text"))}</p></div>`
              )
              .join("");
            const list = (k) => `<ul>${(m[`${k}_${lang}`] || m[`${k}_en`] || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
            return `<section class="pred-sec" id="m-${m.id}">
  <div class="ps-head"><h2>${esc(L(m, "label"))}</h2><span class="ps-price">${num(m.price)}</span>${stanceTag(m.stance)}</div>
  <h3 class="ps-headline">${esc(L(m, "headline"))}</h3>
  <p class="ps-summary">${esc(L(m, "summary"))}</p>
  <div class="ps-grid">
    <div class="ps-analysts"><h4>${t.analystsSay}</h4>${analysts ? `<ul class="an-list">${analysts}</ul>` : `<p class="muted">${t.noAnalysts}</p>`}<p class="consensus"><b>${t.consensus}:</b> ${esc(L(m, "consensus"))}</p></div>
    <div class="ps-call s-${m.stance}"><h4>📊 ${t.ourCall}</h4>
      <div class="call-box">${stanceTag(m.stance)}<span>${t.target(H)}: <b>${num(m.target_low)} – ${num(m.target_high)}</b></span><span>${t.confidence}: <b>${esc(t.confName[m.confidence] || m.confidence)}</b></span></div>
      <div class="scen">${scen}</div>
    </div>
  </div>
  <div class="ps-analysis">${(m[`analysis_${lang}`] || m.analysis_en || []).map((x) => `<p>${esc(x)}</p>`).join("")}</div>
  <div class="ps-lists"><div><h4>${t.fundamentals}</h4>${list("fundamentals")}</div><div><h4>${t.catalysts}</h4>${list("catalysts")}</div><div><h4>${t.risks}</h4>${list("risks")}</div></div>
  ${L(m, "pixel_take") ? `<aside class="take"><span class="take-badge">😏 ${t.pixelTake}</span><p>${esc(L(m, "pixel_take"))}</p></aside>` : ""}
</section>${i % 2 === 1 ? adBox("infeed", "wide") : ""}`;
          })
          .join("");
        bodyHtml = `<div class="pred-hero"><span class="pred-badge">📈 PixelContent Research</span><h1>${t.predTitle}</h1><p>${esc(t.predIntro(H))}</p><p class="pred-meta">${t.updated} ${P.generatedAt.slice(0, 10)} · ${t.basedOn(total)}</p></div>
<p class="disclaimer">⚠️ ${t.disclaimer}</p>
<section class="pred-board">${board}</section>
${adBox("leaderboard", "wide")}
<section class="track"><h2 class="sec-title" style="--c:#ff4b2b"><span>🎯 ${t.trackRecord}</span></h2><p class="muted">${t.trackIntro}</p>${track}</section>
${sections}
<p class="disclaimer">⚠️ ${t.disclaimer}</p>`;
      }
      const desc = P ? `${t.predIntro(P.horizonDays)}` : t.predTitle;
      write(
        base + rel,
        head({ title: `${t.predTitle} — ${config.siteName}`, desc, rel, altRel: rel }) + header(rel, "predictions", rel) + `<main class="wrap pred-page">${bodyHtml}</main>` + footer(rel)
      );
    }

    // ── about / privacy (AdSense pide estas páginas) ────────
    const staticPage = (rel, title, bodyHtml) =>
      write(base + rel, head({ title: `${title} — ${config.siteName}`, desc: title, rel, altRel: rel }) + header(rel, "", rel) + `<main class="wrap"><article class="page">${bodyHtml}</article></main>` + footer(rel));

    const srcList = [...new Set(config.feeds[lang].map((f) => f.name))].join(", ");
    if (lang === "en") {
      staticPage(
        "about.html",
        "About",
        `<h1>About PixelContent</h1><p>PixelContent is an independent news hub covering the economy, stock markets, technology, gadgets, crypto, politics and geopolitics — the stories that move markets and your money.</p><p>We monitor leading outlets around the clock (${esc(srcList)}) and rank stories by how widely they are being reported and how much they matter economically. Our newsroom writes original summaries and context for the most important stories, and every item links to the original reporting.</p><p>Contact: <a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a></p>`
      );
      staticPage(
        "privacy.html",
        "Privacy Policy",
        `<h1>Privacy Policy</h1><p>Last updated: ${builtAt.slice(0, 10)}</p><p>PixelContent does not require an account and does not collect personal information directly. Your language preference is stored only in your browser.</p><h2>Advertising and cookies</h2><p>We use Google AdSense to show ads. Google and its partners use cookies to serve ads based on your prior visits to this and other websites. You can opt out of personalized advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Ads Settings</a> or <a href="https://www.aboutads.info" target="_blank" rel="noopener">aboutads.info</a>. See <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">how Google uses data from partner sites</a>.</p><h2>External links</h2><p>Stories link to third-party websites with their own privacy policies.</p><h2>Contact</h2><p><a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a></p>`
      );
    } else {
      staticPage(
        "about.html",
        "Quiénes somos",
        `<h1>Quiénes somos</h1><p>PixelContent es un sitio independiente de noticias de economía, bolsa, tecnología, gadgets, cripto, política y geopolítica: las historias que mueven los mercados y tu dinero.</p><p>Seguimos a los principales medios todo el día (${esc(srcList)}) y ordenamos las noticias según cuántos medios las cubren y su impacto económico. Nuestra redacción escribe resúmenes y contexto propios para las más importantes, y cada noticia enlaza a la nota original.</p><p>Contacto: <a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a></p>`
      );
      staticPage(
        "privacy.html",
        "Política de privacidad",
        `<h1>Política de privacidad</h1><p>Última actualización: ${builtAt.slice(0, 10)}</p><p>PixelContent no pide registro ni recopila datos personales directamente. Tu preferencia de idioma se guarda solo en tu navegador.</p><h2>Publicidad y cookies</h2><p>Usamos Google AdSense para mostrar anuncios. Google y sus socios usan cookies para mostrar anuncios según tus visitas a este y otros sitios. Puedes desactivar la publicidad personalizada en la <a href="https://adssettings.google.com" target="_blank" rel="noopener">configuración de anuncios de Google</a> o en <a href="https://www.aboutads.info" target="_blank" rel="noopener">aboutads.info</a>. Consulta <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener">cómo usa Google los datos de sitios asociados</a>.</p><h2>Enlaces externos</h2><p>Las noticias enlazan a sitios de terceros con sus propias políticas de privacidad.</p><h2>Contacto</h2><p><a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a></p>`
      );
    }
  }

  // ── archivos para buscadores y AdSense ────────────────────
  fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ""}`);
  if (site)
    fs.writeFileSync(
      path.join(out, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
        .map((u) => `<url><loc>${esc(u)}</loc><lastmod>${builtAt}</lastmod></url>`)
        .join("\n")}\n</urlset>\n`
    );
  if (ads.client) fs.writeFileSync(path.join(out, "ads.txt"), `google.com, ${ads.client.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`);
  fs.writeFileSync(path.join(out, ".nojekyll"), "");
  if (site) fs.writeFileSync(path.join(out, "CNAME"), site.replace(/^https?:\/\//, "") + "\n");
  // Hostinger (Apache/LiteSpeed): https obligatorio, caché corta en páginas, compresión.
  fs.writeFileSync(
    path.join(out, ".htaccess"),
    `DirectoryIndex index.html
Options -Indexes
ErrorDocument 404 /index.html

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 5 minutes"
ExpiresByType application/xml "access plus 1 hour"
ExpiresByType text/css "access plus 1 day"
ExpiresByType text/javascript "access plus 1 day"
ExpiresByType application/javascript "access plus 1 day"
ExpiresByType image/svg+xml "access plus 7 days"
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/xml image/svg+xml text/plain
</IfModule>
`
  );
  return count;
}
