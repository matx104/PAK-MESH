/* PAK-MESH — app.js
 * Hash router, theme, language (EN/UR), mobile nav, search, copy buttons,
 * setup-progress tracker, join form (FormSubmit), live-map controls, node registry,
 * news/events (.ics), firmware badge, gallery, tested hardware, service worker.
 * Everything here is enhancement: the page is readable without it.
 */
(function () {
  "use strict";

  var CFG = window.PAKMESH || {};
  var doc = document;
  var root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ---------- Strings (dynamic UI text) ---------- */
  var STR = {
    en: {
      progress: function (n, t) { return n + " of " + t + " steps done" + (n === t ? " — you're on the air!" : ""); },
      copied: function (t) { return "Copied " + t; }, copyFail: "Copy failed — select the value manually",
      reset: "Progress reset", sent: "Request sent", sending: "Sending…",
      fill: "Please fill in the highlighted fields.", failSvc: "The form service said: ", fail: "That didn't go through.",
      failNet: "That didn't go through — check your connection.", mailto: "Send it as an email instead",
      searchPlaceholder: "Search the site and the knowledge base…",
      noResults: function (q) { return "No results for “" + q + "”."; },
      searchEmpty: "Type to search every page and the knowledge base.",
      tba: "Date to be announced", calendar: "Add to calendar (.ics)", readMore: "Read more →", monthly: "Monthly",
      langNotice: "This page hasn't been translated to Urdu yet.", langHelp: "Help translate",
      offline: "You're offline. The guide still works — the live map and the join form don't."
    },
    ur: {
      progress: function (n, t) { return n + " از " + t + " مراحل مکمل" + (n === t ? " — آپ آن ایئر ہیں!" : ""); },
      copied: function (t) { return "کاپی ہو گیا: " + t; }, copyFail: "کاپی نہیں ہوئی — ویلیو خود منتخب کریں",
      reset: "پیش رفت ری سیٹ ہو گئی", sent: "درخواست بھیج دی گئی", sending: "بھیجا جا رہا ہے…",
      fill: "نشان زد خانیں بھریں۔", failSvc: "فارم سروس نے کہا: ", fail: "یہ نہیں گیا۔",
      failNet: "یہ نہیں گیا — اپنا کنکشن دیکھیں۔", mailto: "اسے ای میل کے طور پر بھیجیں",
      searchPlaceholder: "سائٹ اور نالج بیس میں تلاش کریں…",
      noResults: function (q) { return "“" + q + "” کے لیے کوئی نتیجہ نہیں۔"; },
      searchEmpty: "ہر صفحے اور نالج بیس میں تلاش کے لیے لکھیں۔",
      tba: "تاریخ کا اعلان بعد میں ہوگا", calendar: "کیلنڈر میں شامل کریں (.ics)", readMore: "مزید پڑھیں ←", monthly: "ماہانہ",
      langNotice: "اس صفحے کا اردو ترجمہ ابھی دستیاب نہیں۔", langHelp: "ترجمے میں مدد کریں",
      offline: "آپ آف لائن ہیں۔ گائیڈ پھر بھی چلتی ہے — لائیو نقشہ اور فارم نہیں چلتے۔"
    }
  };
  function lang() { return root.getAttribute("data-lang") === "ur" ? "ur" : "en"; }
  function T() { return STR[lang()]; }

  /* ---------- Live region for announcements ---------- */
  var live = doc.createElement("div");
  live.setAttribute("aria-live", "polite");
  live.className = "sr-only";
  doc.body.appendChild(live);
  function announce(msg) { live.textContent = ""; window.setTimeout(function () { live.textContent = msg; }, 30); }

  /* ---------- Router ---------- */
  var pages = $$("section.page");
  var ROUTES = pages.map(function (p) { return p.id; });
  var navLinks = $$("a[data-route]");

  function routeFromHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    if (!h) return "home";
    return ROUTES.indexOf(h) > -1 ? h : null;
  }
  function activePage() { return $("section.page.is-active"); }

  function render() {
    var r = routeFromHash();
    if (r === null) return;
    pages.forEach(function (p) { p.classList.toggle("is-active", p.id === r); });
    navLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + r) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var active = doc.getElementById(r);
    var title = active && active.getAttribute("data-title");
    if (title) doc.title = title;
    closeMenu();
    updateLangNotice();
  }

  window.addEventListener("hashchange", function () {
    var before = activePage();
    render();
    var after = activePage();
    if (after && before !== after) window.scrollTo(0, 0);
  });

  /* ---------- Theme ---------- */
  var themeBtn = $("#theme-toggle");
  function applyMapTheme() {
    var theme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    $$('iframe[src*="meshmap.live/embed"]').forEach(function (f) {
      var src = f.getAttribute("src");
      if (!src) return;
      if (/[?&]theme=/.test(src)) src = src.replace(/([?&]theme=)(dark|light)/, "$1" + theme);
      else src += (src.indexOf("?") > -1 ? "&" : "?") + "theme=" + theme;
      if (src !== f.getAttribute("src")) f.setAttribute("src", src);
    });
  }
  function setTheme(t, persist) {
    root.setAttribute("data-theme", t);
    if (persist) store.set("pm-theme", t);
    applyMapTheme();
  }
  if (themeBtn) themeBtn.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true); });
  applyMapTheme();

  /* ---------- Language ---------- */
  var langNotice = doc.createElement("div");
  langNotice.className = "toast toast--lang";
  langNotice.setAttribute("role", "status");
  langNotice.id = "lang-notice";
  langNotice.hidden = true;
  langNotice.innerHTML = '<span data-en="' + STR.en.langNotice + '" data-ur="' + STR.ur.langNotice + '"></span> · <a href="https://github.com/matx104/PAK-MESH/issues/new?template=docs.yml" target="_blank" rel="noopener" data-en="' + STR.en.langHelp + '" data-ur="' + STR.ur.langHelp + '"></a>';
  doc.body.appendChild(langNotice);

  function applyLang(l, persist) {
    root.setAttribute("data-lang", l);
    if (persist) store.set("pm-lang", l);
    $$("[data-en][data-ur]").forEach(function (el) { el.textContent = el.getAttribute("data-" + l); });
    $$("[data-placeholder-en][data-placeholder-ur]").forEach(function (el) { el.setAttribute("placeholder", el.getAttribute("data-placeholder-" + l)); });
    $$("[data-aria-en][data-aria-ur]").forEach(function (el) { el.setAttribute("aria-label", el.getAttribute("data-aria-" + l)); });
    $$(".lang-toggle button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l ? "true" : "false"); });
    var si = $("#search-input"); if (si) si.setAttribute("placeholder", T().searchPlaceholder);
    var sh = $(".search-help"); if (sh) sh.textContent = sh.getAttribute("data-" + l);
    var off = $("#offline-toast span"); if (off) off.textContent = off.getAttribute("data-" + l);
    paintProgress();
    buildIndex();
    renderNews(newsData);
    renderEvents(eventsData);
    updateLangNotice();
  }
  function updateLangNotice() {
    var p = activePage();
    langNotice.hidden = !(lang() === "ur" && p && p.getAttribute("data-translated") !== "yes");
  }
  $$(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang"), true); });
  });
  /* LTR/RTL-aware text: current-language text only (skips the hidden pair) */
  function textOf(el) {
    var l = lang(), out = "";
    (function walk(n) {
      if (n.nodeType === 3) { out += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      if (n.hasAttribute("hidden") || n.classList.contains("sr-only") || n.classList.contains("no-print") || /^(SCRIPT|STYLE)$/.test(n.tagName)) return;
      if (l === "ur" && n.classList.contains("i18n") && n.getAttribute("lang") === "en") return;
      if (l !== "ur" && n.classList.contains("i18n") && n.getAttribute("lang") === "ur") return;
      if (l === "ur" && n.hasAttribute("data-ur")) { out += n.getAttribute("data-ur"); return; }
      if (l !== "ur" && n.hasAttribute("data-en")) { out += n.getAttribute("data-en"); return; }
      for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
      if (/^(P|LI|H[1-6]|DIV|TR|SECTION|ARTICLE|SUMMARY|DETAILS|FIGURE|BLOCKQUOTE)$/.test(n.tagName)) out += " ";
    })(el);
    return out.replace(/\s+/g, " ").trim();
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("#nav-toggle");
  var menu = $("#mobile-menu");
  function closeMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }
  function openMenu() {
    menu.classList.add("open");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () { menu.classList.contains("open") ? closeMenu() : openMenu(); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    doc.addEventListener("click", function (e) {
      if (!menu.classList.contains("open")) return;
      if (menu.contains(e.target) || menuBtn.contains(e.target)) return;
      closeMenu();
    });
  }

  /* ---------- Copy buttons ---------- */
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      function done(ok) {
        btn.classList.add("copied");
        announce(ok ? T().copied(text) : T().copyFail);
        window.setTimeout(function () { btn.classList.remove("copied"); }, 1500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        var ta = doc.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.left = "-9999px";
        doc.body.appendChild(ta); ta.select();
        var ok = false; try { ok = doc.execCommand("copy"); } catch (e) {}
        doc.body.removeChild(ta); done(ok);
      }
    });
  });

  /* ---------- Setup progress ---------- */
  var steps = $$("#steps .step");
  var KEY = "pm-progress";
  function loadProgress() { try { var v = JSON.parse(store.get(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function paintProgress() {
    if (!steps.length) return;
    var done = steps.filter(function (s) { return s.querySelector("input").checked; });
    var n = done.length, total = steps.length;
    steps.forEach(function (s) { s.classList.toggle("done", s.querySelector("input").checked); });
    var label = $("#progress-label"), fill = $("#progress-fill"), bar = $("#progress [role=progressbar]");
    if (label) label.textContent = T().progress(n, total);
    if (fill) fill.style.width = (total ? (n / total) * 100 : 0) + "%";
    if (bar) bar.setAttribute("aria-valuenow", String(n));
  }
  if (steps.length) {
    var saved = loadProgress();
    steps.forEach(function (s) {
      var input = s.querySelector("input");
      input.checked = saved.indexOf(s.getAttribute("data-step")) > -1;
      input.addEventListener("change", function () {
        store.set(KEY, JSON.stringify(steps.filter(function (x) { return x.querySelector("input").checked; }).map(function (x) { return x.getAttribute("data-step"); })));
        paintProgress();
      });
    });
    var reset = $("#progress-reset");
    if (reset) reset.addEventListener("click", function () {
      steps.forEach(function (s) { s.querySelector("input").checked = false; });
      store.del(KEY); paintProgress(); announce(T().reset);
    });
  }

  /* ---------- Print ---------- */
  $$("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

  /* ---------- Live map controls ---------- */
  var segButtons = $$(".seg [data-network]");
  var mapFrame = $("#mesh-map");
  segButtons.forEach(function (b) {
    b.addEventListener("click", function () {
      segButtons.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      if (!mapFrame) return;
      var src = mapFrame.getAttribute("src") || "";
      var net = b.getAttribute("data-network");
      src = /[?&]network=/.test(src) ? src.replace(/([?&]network=)[a-z]+/, "$1" + net) : src + (src.indexOf("?") > -1 ? "&" : "?") + "network=" + net;
      mapFrame.setAttribute("src", src);
    });
  });

  /* ---------- Contact channels from config ---------- */
  var ch = CFG.channels || {};
  function showChannel(rowId, linkId, url) {
    var row = doc.getElementById(rowId); if (!row) return;
    if (!url) { row.classList.add("is-hidden"); return; }
    row.classList.remove("is-hidden");
    var a = doc.getElementById(linkId); if (a) a.href = url;
  }
  showChannel("contact-discord", "contact-discord-link", ch.discord);
  showChannel("contact-whatsapp", "contact-whatsapp-link", ch.whatsapp);
  showChannel("foot-discord", "foot-discord-link", ch.discord);
  showChannel("foot-whatsapp", "foot-whatsapp-link", ch.whatsapp);
  var redditRow = doc.getElementById("contact-reddit");
  if (ch.reddit) { var r1 = doc.getElementById("contact-reddit-link"); if (r1) r1.href = ch.reddit; }
  else if (redditRow) redditRow.classList.add("is-hidden");
  var email = (CFG.contact || {}).email;
  if (email) [["contact-email"], ["foot-email"]].forEach(function (pair) {
    var a = doc.getElementById(pair[0]); if (!a) return;
    a.href = "mailto:" + email; a.textContent = email;
  });

  /* ---------- JSON helpers ---------- */
  function getJSON(url) {
    if (!url) return Promise.resolve(null);
    return fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function fmtDate(iso, l) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00Z");
    if (isNaN(d)) return iso;
    try { return d.toLocaleDateString(l === "ur" ? "ur-PK" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); } catch (e) { return iso; }
  }

  /* ---------- News & events ---------- */
  var newsData = null, eventsData = null;
  function renderNews(list) {
    var el = $("#news-list"); if (!el || !Array.isArray(list)) return;
    var l = lang();
    el.innerHTML = list.map(function (n) {
      var link = "";
      if (n.link) {
        var internal = /^#[a-z]+$/.test(n.link);
        link = '<a class="more" href="' + esc(n.link) + '"' + (internal ? "" : ' target="_blank" rel="noopener"') + ">" + esc(STR[l].readMore) + "</a>";
      }
      return "<article><time datetime=\"" + esc(n.date) + "\">" + esc(fmtDate(n.date, l)) + "</time><span class=\"tag\">" + esc(n.tag || "") + "</span><h3>" + esc(n.title) + "</h3><p>" + esc(n.body) + "</p>" + link + "</article>";
    }).join("");
  }
  function icsFor(ev) {
    var dt = function (d, t) { return d.replace(/-/g, "") + "T" + t.replace(":", "") + "00"; };
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//PAK-MESH//Events//EN", "BEGIN:VEVENT",
      "UID:" + ev.id + "@matx104.github.io", "DTSTAMP:" + dt(ev.date, ev.start),
      "DTSTART:" + dt(ev.date, ev.start), "DTEND:" + dt(ev.date, ev.end),
      "SUMMARY:" + ev.title, "LOCATION:" + (ev.location || ""), "DESCRIPTION:" + (ev.description || "").replace(/\n/g, " ")];
    if (ev.recurrence === "monthly") lines.push("RRULE:FREQ=MONTHLY");
    lines.push("END:VEVENT", "END:VCALENDAR");
    return lines.join("\r\n");
  }
  function renderEvents(list) {
    var el = $("#events-list"); if (!el || !Array.isArray(list)) return;
    var l = lang();
    el.innerHTML = list.map(function (ev) {
      var when = ev.date ? "<b>" + esc(fmtDate(ev.date, l)) + "</b> · " : "<span class=\"tba\">" + esc(STR[l].tba) + "</span> · ";
      var time = esc(ev.start || "") + (ev.end ? "–" + esc(ev.end) : "");
      var rec = ev.recurrence === "monthly" ? " · " + esc(STR[l].monthly) : "";
      var ics = ev.date ? "<button class=\"btn btn--ghost btn--small\" type=\"button\" data-ics=\"" + esc(ev.id) + "\"><svg aria-hidden=\"true\"><use href=\"#i-download\"/></svg> " + esc(STR[l].calendar) + "</button>" : "";
      return "<article class=\"event\"><h3>" + esc(ev.title) + "</h3><p class=\"when\">" + when + time + rec + (ev.location ? " · " + esc(ev.location) : "") + "</p><p>" + esc(ev.description || "") + "</p>" + ics + "</article>";
    }).join("");
    $$("[data-ics]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var ev = list.filter(function (x) { return x.id === b.getAttribute("data-ics"); })[0];
        if (!ev) return;
        var blob = new Blob([icsFor(ev)], { type: "text/calendar;charset=utf-8" });
        var a = doc.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "pakmesh-" + ev.id + ".ics";
        doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
        window.setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      });
    });
  }
  getJSON(CFG.newsUrl || "data/news.json").then(function (d) { newsData = d; renderNews(d); }).catch(function () {});
  getJSON(CFG.eventsUrl || "data/events.json").then(function (d) { eventsData = d; renderEvents(d); }).catch(function () {});

  /* ---------- Firmware badge ---------- */
  getJSON(CFG.firmwareUrl || "data/firmware.json").then(function (f) {
    var el = $(".fw-text", $("#firmware-badge")); if (!el || !f) return;
    el.innerHTML =
      '<span class="i18n" lang="en">Current stable: <span class="ver">' + esc(f.stable) + "</span> (" + esc(fmtDate(f.stableDate, "en")) + ") · checked " + esc(fmtDate(f.checked, "en")) +
      ' · latest alpha <span class="alpha">' + esc(f.alpha) + "</span> — not for mesh nodes. " + esc(f.note || "") + "</span>" +
      '<span class="i18n" lang="ur" dir="rtl">موجودہ stable: <span class="ver">' + esc(f.stable) + '</span> (<span class="ltr">' + esc(fmtDate(f.stableDate, "ur")) + '</span>) · جانچ: <span class="ltr">' + esc(fmtDate(f.checked, "ur")) + '</span>' +
      ' · تازہ ترین alpha <span class="alpha">' + esc(f.alpha) + "</span> — میش کے نوڈز کے لیے نہیں۔ نیا ترین <strong>stable</strong> ریلیز فلش کریں۔</span>";
  }).catch(function () {});

  /* ---------- Gallery & tested hardware ---------- */
  getJSON(CFG.galleryUrl || "data/gallery.json").then(function (g) {
    var el = $("#gallery"), empty = $("#gallery-empty");
    if (!el || !Array.isArray(g)) return;
    if (!g.length) { if (empty) empty.classList.remove("is-hidden"); return; }
    if (empty) empty.classList.add("is-hidden");
    el.innerHTML = g.map(function (it) {
      return "<figure><img src=\"" + esc(it.image) + "\" alt=\"" + esc(it.alt || "") + "\" loading=\"lazy\"><figcaption><b>" + esc(it.caption || "") + "</b>" + esc(it.area || "") + (it.date ? " · " + esc(fmtDate(it.date, lang())) : "") + "</figcaption></figure>";
    }).join("");
  }).catch(function () {});
  getJSON(CFG.hardwareUrl || "data/hardware.json").then(function (h) {
    var body = $("#hardware-body"); if (!body || !Array.isArray(h) || !h.length) return;
    var cls = { works: "tbl-ok", partial: "tbl-warn", fails: "tbl-no" };
    body.innerHTML = h.map(function (r) {
      return "<tr><td><strong>" + esc(r.board) + "</strong></td><td>" + esc(r.radio || "") + "</td><td>" + esc(r.firmwareLine || "") + "</td><td>" + esc(r.antenna || "") + "</td><td class=\"" + (cls[r.result] || "") + "\">" + esc(r.result) + "</td><td>" + esc(r.notes || "") + " <span class=\"small muted\">(" + esc(r.verifiedBy || "") + ")</span></td></tr>";
    }).join("");
  }).catch(function () {});

  /* ---------- Node registry ---------- */
  var regWrap = $("#registry-wrap"), regBody = $("#registry-body"), regEmpty = $("#registry-empty"), regError = $("#registry-error");
  function show(el) { if (el) el.classList.remove("is-hidden"); }
  if (regWrap) {
    getJSON(CFG.registryUrl || "data/nodes.json").then(function (list) {
      if (!Array.isArray(list) || !list.length) { show(regEmpty); return; }
      list.forEach(function (n) {
        var tr = doc.createElement("tr");
        [n.short || "", n.name || "", n.role || "", n.area || "", n.status || ""].forEach(function (v) { var td = doc.createElement("td"); td.textContent = String(v); tr.appendChild(td); });
        regBody.appendChild(tr);
      });
      show(regWrap);
    }).catch(function () { show(regError); });
  }

  /* ---------- Search ---------- */
  var dialog = $("#search-dialog"), input = $("#search-input"), results = $("#search-results");
  var index = [], activeIdx = -1;
  function buildIndex() {
    index = [];
    var sel = "h2, h3, p, li, .card, .step, details, .kb-item, .setting, .flow-step, .callout, .stat, tr";
    pages.forEach(function (p) {
      var blocks = $$(sel, p), outer = [];
      blocks.forEach(function (b) { if (!outer.some(function (o) { return o.contains(b); })) outer.push(b); });
      var heading = p.getAttribute("data-title") || p.id;
      outer.forEach(function (b) {
        var text = textOf(b);
        if (text.length < 12) return;
        if (b.matches("h2, h3")) { heading = text; return; }
        var h = b.querySelector("h3, summary, .card-kicker, b");
        index.push({ route: p.id, where: p.getAttribute("data-title") || p.id, heading: (h ? textOf(h) : heading) || heading, text: text.slice(0, 420) });
      });
    });
  }
  function search(q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index.map(function (e) {
      var h = e.heading.toLowerCase(), t = e.text.toLowerCase(), score = 0, all = true;
      terms.forEach(function (term) {
        var inH = h.indexOf(term) > -1, count = t.split(term).length - 1;
        if (!inH && !count) all = false;
        score += (inH ? 6 : 0) + Math.min(count, 5);
      });
      return all ? { e: e, score: score } : null;
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 10);
  }
  function mark(text, terms) {
    var re = new RegExp("(" + terms.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "ig");
    var i = text.search(re), start = Math.max(0, i - 50), snippet = text.slice(start, start + 180);
    return esc(snippet).replace(re, "<mark>$1</mark>");
  }
  function renderResults(q) {
    if (!results) return;
    activeIdx = -1;
    if (!q.trim()) { results.innerHTML = "<p class=\"search-empty\">" + esc(T().searchEmpty) + "</p>"; return; }
    var found = search(q), terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!found.length) { results.innerHTML = "<p class=\"search-empty\">" + esc(T().noResults(q)) + "</p>"; return; }
    results.innerHTML = found.map(function (r) {
      return "<a class=\"search-result\" href=\"#" + r.e.route + "\"><span class=\"where\">" + esc(r.e.where) + "</span><span class=\"title\">" + esc(r.e.heading) + "</span><span class=\"snippet\">" + mark(r.e.text, terms) + "</span></a>";
    }).join("");
  }
  function openSearch() {
    if (!dialog) return;
    closeMenu();
    if (typeof dialog.showModal === "function") { if (!dialog.open) dialog.showModal(); } else { dialog.setAttribute("open", ""); }
    input.value = ""; renderResults("");
    window.setTimeout(function () { input.focus(); }, 30);
  }
  function closeSearch() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close(); else dialog.removeAttribute("open");
  }
  if (dialog && input) {
    $("#search-open").addEventListener("click", openSearch);
    var ms = $("#mobile-search"); if (ms) ms.addEventListener("click", openSearch);
    input.addEventListener("input", function () { renderResults(input.value); });
    input.addEventListener("keydown", function (e) {
      var items = $$(".search-result", results);
      if (!items.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length;
        items.forEach(function (it, i) { it.classList.toggle("is-active", i === activeIdx); });
        items[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        (items[activeIdx > -1 ? activeIdx : 0]).click();
      }
    });
    dialog.addEventListener("click", function (e) {
      if (e.target.closest("a.search-result")) { closeSearch(); return; }
      if (e.target === dialog) closeSearch();
    });
    dialog.addEventListener("close", function () { activeIdx = -1; });
    doc.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (e.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select" && !dialog.open) { e.preventDefault(); openSearch(); }
      if (e.key === "Escape" && dialog.open) { e.preventDefault(); closeSearch(); }
    });
  }

  /* ---------- Join form ---------- */
  var form = $("#join-form");
  if (form) {
    var status = $("#form-status"), success = $("#form-success"), submitBtn = $("#form-submit"), submitLabel = $(".submit-label", submitBtn);
    var endpoint = (CFG.contact || {}).formEndpoint || form.action;
    var fallbackEndpoint = (CFG.contact || {}).formFallbackEndpoint || form.action;
    if ((CFG.contact || {}).formFallbackEndpoint) form.setAttribute("action", fallbackEndpoint);

    function setStatus(kind, msg) { status.className = "form-status show form-status--" + kind; status.innerHTML = msg; }
    function validate() {
      var bad = [];
      ["f-name", "f-email", "f-consent"].forEach(function (id) {
        var el = doc.getElementById(id), field = el.closest(".field");
        var ok = el.type === "checkbox" ? el.checked : (el.value.trim() !== "" && el.checkValidity());
        field.classList.toggle("invalid", !ok);
        if (!ok) bad.push(el);
      });
      return bad;
    }
    function showSuccess() { form.classList.add("is-hidden"); success.classList.remove("is-hidden"); success.scrollIntoView({ behavior: "smooth", block: "center" }); announce(T().sent); }
    function val(n) { var el = form.elements.namedItem(n); return el ? String(el.value || "").trim() : ""; }
    function mailtoLink() {
      var subject = encodeURIComponent("PAK-MESH join request");
      var body = encodeURIComponent("Name: " + val("name") + "\nEmail: " + val("email") + "\nCity: " + val("city") + "\nArea: " + val("area") + "\nWhatsApp: " + val("whatsapp") + "\nExperience: " + val("experience") + "\nMessage: " + val("message"));
      return "mailto:" + (email || "") + "?subject=" + subject + "&body=" + body;
    }
    function restoreButton() { submitBtn.disabled = false; submitLabel.textContent = submitLabel.getAttribute("data-" + lang()); }
    function fail(msg) { restoreButton(); setStatus("err", esc(msg) + ' <a href="' + mailtoLink() + '">' + esc(T().mailto) + "</a>."); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector('input[name="_honey"]').value) { showSuccess(); return; }
      var bad = validate();
      if (bad.length) { setStatus("err", esc(T().fill)); bad[0].focus(); return; }
      submitBtn.disabled = true; submitLabel.textContent = T().sending;
      setStatus("info", T().sending);
      fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; }); })
        .then(function (r) {
          var s = r.data && r.data.success;
          if (r.ok && (s === true || s === "true" || typeof s === "undefined")) showSuccess();
          else if (r.data && r.data.message) fail(T().failSvc + r.data.message);
          else fail(T().fail);
        })
        .catch(function () { fail(T().failNet); });
    });
    $$(".field input, .field select, .field textarea", form).forEach(function (el) {
      el.addEventListener("input", function () { var f = el.closest(".field"); if (f) f.classList.remove("invalid"); });
    });
    var again = $("#form-again");
    if (again) again.addEventListener("click", function () {
      form.reset(); status.className = "form-status"; restoreButton();
      success.classList.add("is-hidden"); form.classList.remove("is-hidden");
      window.scrollTo(0, 0);
    });
  }

  /* ---------- Offline: service worker + toast ---------- */
  var toast = $("#offline-toast");
  function paintOnline() { if (toast) toast.hidden = navigator.onLine !== false; }
  window.addEventListener("offline", paintOnline);
  window.addEventListener("online", paintOnline);
  paintOnline();
  if ("serviceWorker" in navigator) {
    var host = location.hostname;
    if (location.protocol === "https:" || host === "localhost" || host === "127.0.0.1") {
      window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
    }
  }

  /* ---------- Scrollable tables: unique landmark names from the nearest heading ---------- */
  $$(".table-wrap[role=region]").forEach(function (tw) {
    var el = tw, label = "";
    while (el && !label) {
      var prev = el.previousElementSibling, parent = el.parentElement;
      while (prev && !label) { var hd = prev.matches("h1, h2, h3, h4") ? prev : prev.querySelector("h2, h3, h4"); if (hd) label = textOf(hd); prev = prev.previousElementSibling; }
      el = parent;
    }
    if (label) tw.setAttribute("aria-label", label + " — table, scrolls horizontally on small screens");
  });

  /* ---------- Misc ---------- */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  render();
  applyLang(lang(), false);
})();
