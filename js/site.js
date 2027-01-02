(function () {
  const base = document.body.getAttribute("data-base") || ".";
  const page = document.body.getAttribute("data-page") || "";
  const asset = (path) => base.replace(/\/$/, "") + "/" + path.replace(/^\//, "");

  const navItems = [
    ["Home", ""],
    ["Briefing", "briefing.html"],
    ["Guides", "guides/"],
    ["Tools", "tools/"],
    ["Topics", "topics/"],
    ["Markets", "categories/markets.html"],
    ["Technology", "categories/technology.html"],
    ["Policy", "categories/policy.html"],
    ["Newsletter", "https://emilios-newsletter-7fd333.beehiiv.com/subscribe"],
    ["About", "about.html"]
  ];

  function itemHref(a) {
    const folder = a.type === "guide" ? "guides/" : "articles/";
    return asset(folder + a.slug + ".html");
  }

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  function headerHTML() {
    const links = navItems
      .map(([label, href]) => {
        const active = page === label.toLowerCase() ? " is-active" : "";
        return `<li><a class="${active.trim()}" href="${href.startsWith("https://") ? href : asset(href)}">${label}</a></li>`;
      })
      .join("");

    return `
      <a class="skip" href="#main">Skip to content</a>
      <div class="topbar">
        <div class="wrap">
          <div>Sourced briefing · Est. 2026</div>
          <div class="topbar__links">
            <a href="${asset("about.html")}">About</a>
            <a class="hide-sm" href="${asset("services/")}">Services</a>
            <a href="${asset("advertise.html")}">Advertise</a>
            <a class="hide-sm" href="${asset("contact.html")}">Contact</a>
          </div>
        </div>
      </div>
      <header class="masthead">
        <div class="wrap masthead__row">
          <div class="masthead__date" id="masthead-date">${today}</div>
          <a class="brand" href="${asset("index.html")}">
            <svg class="brand__mark" viewBox="0 0 64 64" role="img" aria-label="Circuit and Capital">
              <rect width="64" height="64" fill="#f4efe6"/>
              <path fill="#c45c26" d="M12 48V14h9v26h13v8H12z"/>
              <path class="trace" fill="none" stroke="#9a4318" stroke-width="1.6" stroke-linecap="square" d="M16 20h8v5H20v5h7"/>
              <circle class="node" cx="24" cy="20" r="1.6" fill="#f4efe6"/>
              <circle class="node node-2" cx="27" cy="30" r="1.6" fill="#f4efe6"/>
              <path fill="#12151a" d="M36 18h16v2.6H39v4.4h12v2.6H39v4.4h14v2.6H36z"/>
            </svg>
            <span>
              <div class="brand__name">Circuit <span>&amp;</span> Capital</div>
              <div class="brand__tag">Sourced business and technology briefing</div>
            </span>
          </a>
          <div class="masthead__actions">
            <button class="btn btn--icon" type="button" data-toggle-search aria-label="Search">Search</button>
            <button class="menu-toggle" type="button" data-toggle-nav aria-label="Open menu" aria-expanded="false">☰</button>
          </div>
        </div>
        <nav class="nav" id="site-nav">
          <ul class="wrap">${links}</ul>
        </nav>
        <div class="search-bar" id="search-bar">
          <form class="wrap" action="${asset("search.html")}" method="get">
            <input type="search" name="q" placeholder="Search briefings…" aria-label="Search">
            <button class="btn btn--copper" type="submit">Go</button>
          </form>
        </div>
      </header>`;
  }

  function footerHTML() {
    return `
      <footer class="site-foot">
        <div class="wrap foot-grid">
          <div>
            <h3>Circuit &amp; Capital</h3>
            <p>Sourced briefings and operator guides on AI spend, agents, chips, cyber, and policy. Edited by Emilio Santos.</p>
            <p>As featured in <a href="https://stonebridgeherald.com/article/cloud-based-collaboration-platforms/" rel="noopener">Stonebridge Herald</a>.</p>
          </div>
          <div>
            <h3>Sections</h3>
            <ul>
              ${navItems.map(([l, h]) => `<li><a href="${h.startsWith("https://") ? h : asset(h)}">${l}</a></li>`).join("")}
              <li><a href="${asset("gear/")}">Gear</a></li>
            </ul>
          </div>
          <div>
            <h3>Advertising</h3>
            <ul>
              <li><a href="${asset("advertise.html")}">Advertise</a></li>
              <li><a href="${asset("advertise.html")}#specs">Ad specs</a></li>
              <li><a href="${asset("about.html")}">Masthead</a></li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li><a href="${asset("editorial.html")}">Editorial standards</a></li>
              <li><a href="${asset("corrections.html")}">Corrections</a></li>
              <li><a href="${asset("privacy.html")}">Privacy</a></li>
              <li><a href="${asset("terms.html")}">Terms</a></li>
              <li><a href="${asset("contact.html")}">Contact</a></li>
            </ul>
          </div>
        </div>
        <div class="wrap foot-bottom">
          <div>© ${new Date().getFullYear()} Circuit &amp; Capital. All rights reserved.</div>
          <div>Circuit &amp; Capital is a business and technology publication. It is not a fitness brand.</div>
        </div>
      </footer>
      ${page === "home" || page === "tools" ? "" : `<div class="ad-sticky" aria-label="Advertisement">
        <button type="button" data-close-sticky aria-label="Close ad">×</button>
        <div class="ad-slot" data-slot="mobileSticky" data-ad-slot="">
          <span class="ad-slot__label">Advertisement</span>
          <div class="ad-slot__box"></div>
        </div>
      </div>`}
      <div class="cookie" id="cookie">
        <p>We use a cookie to remember this choice. Accept may load analytics. Necessary only does not. This banner does not record the ad choice. See our <a href="${asset("privacy.html")}">privacy policy</a>.</p>
        <div class="cookie__row">
          <button class="btn btn--copper" type="button" data-cookie="accept">Accept</button>
          <button class="btn btn--ghost" type="button" data-cookie="reject" style="border-color:#5a6570">Necessary only</button>
        </div>
      </div>
      <div class="toast" id="toast" role="status"></div>`;
  }

  const headerMount = document.getElementById("site-header");
  const footerMount = document.getElementById("site-footer");
  if (headerMount && !headerMount.querySelector(".masthead")) headerMount.innerHTML = headerHTML();
  if (footerMount && !footerMount.querySelector(".site-foot")) footerMount.innerHTML = footerHTML();
  const dateEl = document.getElementById("masthead-date");
  if (dateEl) dateEl.textContent = today;

  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) {
    viewport.setAttribute("content", "width=device-width, initial-scale=1, viewport-fit=cover");
  }

  const cfg = window.CC_CONFIG || {};
  const origin = String(cfg.domain || "https://circuits.fit").replace(/\/$/, "");
  let canon = document.querySelector('link[rel="canonical"]');
  if (!canon) {
    canon = document.createElement("link");
    canon.rel = "canonical";
    const path = location.pathname.replace(/index\.html$/, "") || "/";
    canon.href = origin + path;
    document.head.appendChild(canon);
  }
  const canonicalHref = canon.href;
  function setMeta(attr, key, val) {
    let el = document.querySelector("meta[" + attr + '="' + key + '"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", val);
  }
  const siteName = cfg.siteName || "Circuit & Capital";
  const tagline = cfg.tagline || "Sourced business and technology briefing";
  const fallbackDesc = cfg.defaultDescription || "Sourced operator briefings on AI spend, agents, chips, cyber, and policy. Cited to the post and the official page. Edited by Emilio Santos.";
  const descEl = document.querySelector('meta[name="description"]');
  const description = (descEl && descEl.getAttribute("content")) || fallbackDesc;
  setMeta("property", "og:title", document.title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonicalHref);
  setMeta("property", "og:type", page === "home" || page === "briefing" ? "website" : "article");
  setMeta("property", "og:site_name", siteName);
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", document.title);
  setMeta("name", "twitter:description", description);
  const ogImg = document.querySelector(".article-cover img, .lead__media img");
  const shareImg = ogImg && ogImg.src ? ogImg.src : origin + "/assets/images/mark.jpg";
  setMeta("property", "og:image", shareImg);
  setMeta("name", "twitter:image", shareImg);
  setMeta("name", "application-name", siteName);
  setMeta("name", "apple-mobile-web-app-title", siteName);

  function ensureLink(rel, href, attrs) {
    let el = document.querySelector('link[rel="' + rel + '"]');
    if (!el) {
      el = document.createElement("link");
      el.rel = rel;
      document.head.appendChild(el);
    }
    el.href = href;
    if (attrs) Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
  }
  ensureLink("icon", asset("assets/favicon.svg"), { type: "image/svg+xml" });
  ensureLink("apple-touch-icon", asset("assets/apple-touch-icon.png"), { sizes: "180x180" });

  function loadAnalytics() {
    const id = cfg.analyticsId;
    if (!id || !/^G-/.test(id)) return;
    if (localStorage.getItem("cc-cookie") === "reject") return;
    if (window.gtag) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }
  if (localStorage.getItem("cc-cookie") === "accept") loadAnalytics();
  // Beehiiv form d0ebd95b redirects new subscribers to /grok-bot-pack/thanks/: count it as a completed sign-up
  if (/^\/grok-bot-pack\/thanks\/(index\.html)?$/.test(location.pathname) && typeof window.gtag === "function") {
    window.gtag("event", "sign_up", { method: "newsletter", page: location.pathname });
  }
  const AFF_RE = /go\.(nordpass\.io|nordvpn\.net)\/|rsbrjk4ik\.com\/|idrive\.com\/.*circuitcap|idrivee2\.com\/partner\/|partner\.pcloud\.com\/r\/|prf\.hn\/click\/camref:|malwarebytes/i;
  function isAffiliate(a) {
    return a.hasAttribute("data-aff") || /(^|\s)sponsored(\s|$)/i.test(a.getAttribute("rel") || "") || AFF_RE.test(a.href);
  }
  function affProgram(a) {
    const d = a.getAttribute("data-aff");
    if (d) return d;
    const h = a.href;
    return /nordpass/i.test(h) ? "nordpass" : /nordvpn/i.test(h) ? "nordvpn" : /rsbrjk4ik/i.test(h) ? "roboform" : /idrivee2/i.test(h) ? "idrive_e2" : /from=c2c/i.test(h) ? "idrive_m365" : /idrive/i.test(h) ? "idrive" : /pcloud/i.test(h) ? "pcloud" : /malwarebytes/i.test(h) ? "malwarebytes" : "other";
  }
  document.addEventListener("click", (e) => {
    if (typeof window.gtag !== "function") return;
    const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (/^mailto:/i.test(href)) {
      window.gtag("event", "order_click", { link_url: href, transport_type: "beacon" });
    } else if (/(^|\.)buy\.stripe\.com$/i.test(a.hostname || "")) {
      // Stripe payment link: GA4 recommended event, mark begin_checkout as a key event in GA4 Admin
      const label = (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100);
      const m = label.match(/\$(\d+(?:\.\d{2})?)/);
      const p = { checkout_provider: "stripe", item_name: label, page: location.pathname, link_url: a.href, currency: "USD", transport_type: "beacon" };
      if (m) p.value = parseFloat(m[1]);
      window.gtag("event", "begin_checkout", p);
    } else if (/beehiiv\.com\/subscribe/i.test(a.href)) {
      // Newsletter "Subscribe free" button: mark newsletter_signup_click as a key event in GA4 Admin
      window.gtag("event", "newsletter_signup_click", { page: location.pathname, link_url: a.href, transport_type: "beacon" });
    } else if (isAffiliate(a)) {
      const h = a.href;
      const partner = affProgram(a);
      window.gtag("event", "affiliate_click", { partner: partner, program: partner, page: location.pathname, link_url: h, transport_type: "beacon" });
    } else if (a.closest(".partner") || /(^|\.)pointercreativeworks\.com$/i.test(a.hostname || "")) {
      window.gtag("event", "partner_click", { link_domain: a.hostname, link_url: a.href, transport_type: "beacon" });
    } else if (/beehiiv\.com\/products\//i.test(a.href)) {
      window.gtag("event", "pack_click", { link_url: a.href, transport_type: "beacon" });
      window.gtag("event", "begin_checkout", { checkout_provider: "beehiiv", item_name: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100), page: location.pathname, link_url: a.href, currency: "USD", transport_type: "beacon" });
    } else if (/\/downloads\/[^?#]+\.pdf$/i.test(a.pathname || "")) {
      window.gtag("event", "free_pack_download", { link_url: a.href, transport_type: "beacon" });
    }
  }, true);

  document.querySelector("[data-toggle-search]")?.addEventListener("click", () => {
    document.getElementById("search-bar")?.classList.toggle("is-open");
  });
  document.querySelector("[data-toggle-nav]")?.addEventListener("click", () => {
    const nav = document.getElementById("site-nav");
    const open = nav?.classList.toggle("is-open");
    document.querySelector("[data-toggle-nav]")?.setAttribute("aria-expanded", open ? "true" : "false");
  });

  const cookie = document.getElementById("cookie");
  if (cookie && !localStorage.getItem("cc-cookie")) cookie.classList.add("is-open");
  document.querySelectorAll("[data-cookie]").forEach((btn) => {
    btn.addEventListener("click", () => {
      localStorage.setItem("cc-cookie", btn.getAttribute("data-cookie"));
      cookie?.classList.remove("is-open");
      if (btn.getAttribute("data-cookie") === "accept") loadAnalytics();
    });
  });

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-open");
    setTimeout(() => el.classList.remove("is-open"), 2800);
  }

  const localHost = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const desk = window.CC_CONFIG || {};

  document.querySelectorAll("[data-contact]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      if (!localHost) return;
      e.preventDefault();
      const name = form.querySelector("[name=name]")?.value || "";
      const email = form.querySelector("[name=email]")?.value || "";
      const topic = form.querySelector("[name=topic]")?.value || "";
      const message = form.querySelector("[name=message]")?.value || "";
      const to = topic.toLowerCase().includes("advert") ? (desk.adsEmail || desk.contactEmail) : desk.contactEmail;
      location.href = "mailto:" + encodeURIComponent(to || "circuits50capital@circuits.fit") +
        "?subject=" + encodeURIComponent("Circuit & Capital: " + topic) +
        "&body=" + encodeURIComponent(name + " <" + email + ">\n\n" + message);
      toast("Opening your email app to send the note.");
    });
  });

  async function loadArticles() {
    const res = await fetch(asset("data/articles.json"));
    return (await res.json()).articles;
  }

  async function loadPages() {
    try {
      const res = await fetch(asset("data/pages.json"));
      if (!res.ok) return [];
      return (await res.json()).pages || [];
    } catch {
      return [];
    }
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const searchRoot = document.getElementById("search-results");
  if (searchRoot) {
    const params = new URLSearchParams(location.search);
    const rawQ = (params.get("q") || "").trim();
    const q = rawQ.toLowerCase();
    const input = document.querySelector("#search-page-input");
    if (input) input.value = params.get("q") || "";
    Promise.all([loadArticles(), loadPages()]).then(([articles, pages]) => {
      const items = articles.map((a) => ({
        href: itemHref(a),
        kicker: a.category,
        title: a.title,
        dek: a.dek,
        meta: a.author + " · " + a.date + " · " + a.readTime + " min",
        text: a.title + " " + a.dek + " " + a.category + " " + a.body
      })).concat(pages.map((p) => ({
        href: asset(p.path),
        kicker: p.kind,
        title: p.title,
        dek: p.dek,
        meta: p.kind,
        text: p.title + " " + p.dek + " " + p.kind + " " + (p.body || "")
      })));
      const hits = q ? items.filter((it) => it.text.toLowerCase().includes(q)) : items;
      searchRoot.textContent = "";
      if (!hits.length) {
        searchRoot.appendChild(el("p", "", "No briefings, tools or services matched “" + rawQ + "”."));
        return;
      }
      hits.forEach((it) => {
        const art = el("article", "search-hit");
        art.appendChild(el("div", "kicker", it.kicker));
        const h2 = el("h2");
        const a = el("a", "", it.title);
        a.setAttribute("href", it.href);
        h2.appendChild(a);
        art.appendChild(h2);
        art.appendChild(el("p", "", it.dek));
        art.appendChild(el("div", "meta", it.meta));
        searchRoot.appendChild(art);
      });
    }).catch(() => {
      searchRoot.textContent = "";
      searchRoot.appendChild(el("p", "", "The index could not be loaded. Refresh and try again."));
    });
  }

  document.querySelectorAll("[data-category-list]").forEach(async (root) => {
    if (root.querySelector(".latest-row")) return;
    const cat = root.getAttribute("data-category-list");
    try {
      const articles = await loadArticles();
      const list = articles.filter((a) => a.category.toLowerCase() === cat.toLowerCase());
      root.innerHTML = list
        .map(
          (a) => `<article class="latest-row">
            <a href="${esc(itemHref(a))}" aria-label="${esc(a.title)}"><img src="${esc(asset(a.image))}" alt=""></a>
            <div>
              <div class="kicker">${esc(a.category)}</div>
              <h3><a href="${esc(itemHref(a))}">${esc(a.title)}</a></h3>
              <p>${esc(a.dek)}</p>
              <div class="meta">${esc(a.author)} · ${esc(a.date)} · ${esc(a.readTime)} min read</div>
            </div>
          </article>`
        )
        .join("");
    } catch {
      root.innerHTML = "<p>This section could not be loaded. Refresh and try again.</p>";
    }
  });

  document.querySelectorAll("[data-guides-list]").forEach(async (root) => {
    if (root.querySelector(".latest-row")) return;
    try {
      const articles = await loadArticles();
      const list = articles.filter((a) => a.type === "guide");
      if (!list.length) {
        root.innerHTML = "<p>Guides for operators — checklists and buying pages.</p>";
        return;
      }
      root.innerHTML = list
        .map(
          (a) => `<article class="latest-row">
            <a href="${esc(itemHref(a))}" aria-label="${esc(a.title)}"><img src="${esc(asset(a.image))}" alt=""></a>
            <div>
              <div class="kicker">${esc(a.category)}</div>
              <h3><a href="${esc(itemHref(a))}">${esc(a.title)}</a></h3>
              <p>${esc(a.dek)}</p>
              <div class="meta">${esc(a.author)} · ${esc(a.date)} · ${esc(a.readTime)} min read</div>
            </div>
          </article>`
        )
        .join("");
    } catch {
      root.innerHTML = "<p>This section could not be loaded. Refresh and try again.</p>";
    }
  });

  document.querySelectorAll("[data-briefing-list]").forEach(async (root) => {
    if (root.querySelector(".latest-row")) return;
    try {
      const articles = await loadArticles();
      const list = articles.filter((a) => a.type !== "guide");
      root.innerHTML = list
        .map(
          (a) => `<article class="latest-row">
            <a href="${esc(itemHref(a))}" aria-label="${esc(a.title)}"><img src="${esc(asset(a.image))}" alt=""></a>
            <div>
              <div class="kicker">${esc(a.category)}</div>
              <h3><a href="${esc(itemHref(a))}">${esc(a.title)}</a></h3>
              <p>${esc(a.dek)}</p>
              <div class="meta">${esc(a.author)} · ${esc(a.date)} · ${esc(a.readTime)} min read</div>
            </div>
          </article>`
        )
        .join("");
    } catch {
      root.innerHTML = "<p>This section could not be loaded. Refresh and try again.</p>";
    }
  });
})();

// Pause autoplay videos for users who prefer reduced motion
(function(){var m=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');function a(){document.querySelectorAll('.cc-video video').forEach(function(v){if(m&&m.matches){v.removeAttribute('autoplay');v.pause();v.controls=true;}});}if(document.readyState!=='loading')a();else document.addEventListener('DOMContentLoaded',a);if(m&&m.addEventListener)m.addEventListener('change',a);})();

// Give the Beehiiv signup iframe an accessible name (the embed script adds it without a title)
(function(){function t(){document.querySelectorAll('iframe:not([title])').forEach(function(f){var s=f.getAttribute('src')||'';if(/beehiiv\.com/i.test(s))f.setAttribute('title','Weekly briefing signup form');});}
function go(){t();if(window.MutationObserver){var o=new MutationObserver(t);o.observe(document.body,{childList:true,subtree:true});setTimeout(function(){o.disconnect();},15000);}}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);})();
