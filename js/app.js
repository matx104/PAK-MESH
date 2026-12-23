/* PAK-MESH — app.js
 * Hash router, theme, mobile nav, copy buttons, setup-progress tracker,
 * join form (FormSubmit), live-map controls, node registry.
 * Everything here is enhancement: the page is readable without it.
 */
(function () {
  "use strict";

  var CFG = window.PAKMESH || {};
  var doc = document;
  var root = doc.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ---------- Live region for announcements ---------- */
  var live = doc.createElement("div");
  live.setAttribute("aria-live", "polite");
  live.className = "sr-only";
  doc.body.appendChild(live);
  function announce(msg) { live.textContent = ""; window.setTimeout(function () { live.textContent = msg; }, 30); }

  /* ---------- Router ---------- */
  var pages = Array.prototype.slice.call(doc.querySelectorAll("section.page"));
  var ROUTES = pages.map(function (p) { return p.id; });
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll("a[data-route]"));

  function routeFromHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    if (!h) return "home";
    return ROUTES.indexOf(h) > -1 ? h : null;
  }

  function render() {
    var r = routeFromHash();
    if (r === null) return;              // e.g. #main — leave the page alone
    pages.forEach(function (p) { p.classList.toggle("is-active", p.id === r); });
    navLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + r) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var active = doc.getElementById(r);
    var title = active && active.getAttribute("data-title");
    if (title) doc.title = title;
    closeMenu();
  }

  window.addEventListener("hashchange", function () {
    var before = doc.querySelector("section.page.is-active");
    render();
    var after = doc.querySelector("section.page.is-active");
    if (after && before !== after) window.scrollTo(0, 0);
  });

  /* ---------- Theme ---------- */
  var themeBtn = doc.getElementById("theme-toggle");
  function applyMapTheme() {
    var theme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    Array.prototype.forEach.call(doc.querySelectorAll('iframe[src*="meshmap.live/embed"]'), function (f) {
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
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  }
  applyMapTheme();

  /* ---------- Mobile menu ---------- */
  var menuBtn = doc.getElementById("nav-toggle");
  var menu = doc.getElementById("mobile-menu");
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
    menuBtn.addEventListener("click", function () {
      menu.classList.contains("open") ? closeMenu() : openMenu();
    });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    doc.addEventListener("click", function (e) {
      if (!menu.classList.contains("open")) return;
      if (menu.contains(e.target) || menuBtn.contains(e.target)) return;
      closeMenu();
    });
  }

  /* ---------- Copy buttons ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll("[data-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      function done(ok) {
        btn.classList.add("copied");
        announce(ok ? "Copied " + text : "Copy failed — select the value manually");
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
  var steps = Array.prototype.slice.call(doc.querySelectorAll("#steps .step"));
  var KEY = "pm-progress";
  function loadProgress() {
    try { var v = JSON.parse(store.get(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function saveProgress(v) { store.set(KEY, JSON.stringify(v)); }
  function paintProgress() {
    var done = steps.filter(function (s) { return s.querySelector("input").checked; });
    var n = done.length, total = steps.length;
    steps.forEach(function (s) { s.classList.toggle("done", s.querySelector("input").checked); });
    var label = doc.getElementById("progress-label"), fill = doc.getElementById("progress-fill"), bar = doc.querySelector("#progress [role=progressbar]");
    if (label) label.textContent = n + " of " + total + " steps done" + (n === total ? " — you're on the air!" : "");
    if (fill) fill.style.width = (total ? (n / total) * 100 : 0) + "%";
    if (bar) bar.setAttribute("aria-valuenow", String(n));
  }
  if (steps.length) {
    var saved = loadProgress();
    steps.forEach(function (s) {
      var input = s.querySelector("input");
      input.checked = saved.indexOf(s.getAttribute("data-step")) > -1;
      input.addEventListener("change", function () {
        saveProgress(steps.filter(function (x) { return x.querySelector("input").checked; }).map(function (x) { return x.getAttribute("data-step"); }));
        paintProgress();
      });
    });
    paintProgress();
    var reset = doc.getElementById("progress-reset");
    if (reset) reset.addEventListener("click", function () {
      steps.forEach(function (s) { s.querySelector("input").checked = false; });
      store.del(KEY); paintProgress(); announce("Progress reset");
    });
  }

  /* ---------- Print ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll("[data-print]"), function (b) {
    b.addEventListener("click", function () { window.print(); });
  });

  /* ---------- Live map controls ---------- */
  var segButtons = Array.prototype.slice.call(doc.querySelectorAll(".seg [data-network]"));
  var mapFrame = doc.getElementById("mesh-map");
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
  function showChannel(rowId, linkId, url, fallbackLabel) {
    var row = doc.getElementById(rowId); if (!row) return;
    if (!url) { row.classList.add("is-hidden"); return; }
    row.classList.remove("is-hidden");
    var a = doc.getElementById(linkId); if (a && url) a.href = url;
  }
  showChannel("contact-discord", "contact-discord-link", ch.discord);
  showChannel("contact-whatsapp", "contact-whatsapp-link", ch.whatsapp);
  showChannel("foot-discord", "foot-discord-link", ch.discord);
  showChannel("foot-whatsapp", "foot-whatsapp-link", ch.whatsapp);
  if (ch.reddit) {
    var r1 = doc.getElementById("contact-reddit-link"); if (r1) r1.href = ch.reddit;
  } else {
    var r2 = doc.getElementById("contact-reddit"); if (r2) r2.classList.add("is-hidden");
  }
  var email = (CFG.contact || {}).email;
  if (email) {
    [["contact-email"], ["foot-email"]].forEach(function (pair) {
      var a = doc.getElementById(pair[0]); if (!a) return;
      a.href = "mailto:" + email; a.textContent = email;
    });
  }

  /* ---------- Join form ---------- */
  var form = doc.getElementById("join-form");
  if (form) {
    var status = doc.getElementById("form-status");
    var success = doc.getElementById("form-success");
    var submitBtn = doc.getElementById("form-submit");
    var endpoint = (CFG.contact || {}).formEndpoint || form.action;
    var fallbackEndpoint = (CFG.contact || {}).formFallbackEndpoint || form.action;
    if ((CFG.contact || {}).formFallbackEndpoint) form.setAttribute("action", fallbackEndpoint);

    function setStatus(kind, msg) {
      status.className = "form-status show form-status--" + kind;
      status.innerHTML = msg;
    }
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
    function showSuccess() {
      form.classList.add("is-hidden");
      success.classList.remove("is-hidden");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      announce("Request sent");
    }
    function val(n) { var el = form.elements.namedItem(n); return el ? String(el.value || "").trim() : ""; }
    function mailtoLink() {
      var subject = encodeURIComponent("PAK-MESH join request");
      var body = encodeURIComponent(
        "Name: " + val("name") + "\nEmail: " + val("email") +
        "\nCity: " + val("city") + "\nArea: " + val("area") +
        "\nWhatsApp: " + val("whatsapp") + "\nExperience: " + val("experience") +
        "\nMessage: " + val("message")
      );
      return "mailto:" + (email || "") + "?subject=" + subject + "&body=" + body;
    }
    function fail(msg) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send join request <svg aria-hidden="true"><use href="#i-arrow"/></svg>';
      setStatus("err", msg + ' <a href="' + mailtoLink() + '">Send it as an email instead</a>.');
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector('input[name="_honey"]').value) { showSuccess(); return; }
      var bad = validate();
      if (bad.length) {
        setStatus("err", "Please fill in the highlighted fields.");
        bad[0].focus();
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
      setStatus("info", "Sending your request…");
      fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; });
        })
        .then(function (r) {
          var s = r.data && r.data.success;
          if (r.ok && (s === true || s === "true" || typeof s === "undefined")) showSuccess();
          else if (r.data && r.data.message) fail("The form service said: " + r.data.message);
          else fail("That didn't go through.");
        })
        .catch(function () { fail("That didn't go through — check your connection."); });
    });
    Array.prototype.forEach.call(form.querySelectorAll(".field input, .field select, .field textarea"), function (el) {
      el.addEventListener("input", function () { var f = el.closest(".field"); if (f) f.classList.remove("invalid"); });
    });
    var again = doc.getElementById("form-again");
    if (again) again.addEventListener("click", function () {
      form.reset();
      status.className = "form-status";
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send join request <svg aria-hidden="true"><use href="#i-arrow"/></svg>';
      success.classList.add("is-hidden");
      form.classList.remove("is-hidden");
      window.scrollTo(0, 0);
    });
  }

  /* ---------- Node registry ---------- */
  var regWrap = doc.getElementById("registry-wrap");
  var regBody = doc.getElementById("registry-body");
  var regEmpty = doc.getElementById("registry-empty");
  var regError = doc.getElementById("registry-error");
  function show(el) { if (el) el.classList.remove("is-hidden"); }
  if (regWrap && CFG.registryUrl) {
    fetch(CFG.registryUrl, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (list) {
        if (!Array.isArray(list) || !list.length) { show(regEmpty); return; }
        list.forEach(function (n) {
          var tr = doc.createElement("tr");
          [n.short || "", n.name || "", n.role || "", n.area || "", n.status || ""].forEach(function (v) {
            var td = doc.createElement("td"); td.textContent = String(v); tr.appendChild(td);
          });
          regBody.appendChild(tr);
        });
        show(regWrap);
      })
      .catch(function () { show(regError); });
  } else if (regEmpty) {
    show(regEmpty);
  }

  /* ---------- Misc ---------- */
  var year = doc.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  render();
  /* The browser's own scroll-to-fragment tucks the page under the sticky header. */
  function topIfRouted() { if (routeFromHash()) window.scrollTo(0, 0); }
  topIfRouted();
  window.addEventListener("load", topIfRouted);
})();
