/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP FIRE & SAFETY — motion engine
   ---------------------------------------------------------------------
   The sibling site (Zone Real Estate) moves like liquid. This one moves
   like a system under supervision. Four jobs:

     1. SURFACING   — content rises into focus as it enters the viewport.
                      Same mechanic as the sibling, calmer numbers.
     2. SIGNAL      — scroll velocity feeds the --signal variable, which
                      lifts the divider lines slightly. A load readout,
                      not an alarm: capped low and drained slowly.
     3. ZONE PANEL  — the right-edge board. Every [data-zone] section is
                      a zone; its LED arms once you have passed it and
                      goes amber while you are inside it.
     4. CHAIN       — the detection-to-evacuation stages arm in sequence
                      when that section is reached, once.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. SURFACING
     =================================================================== */
  var observer = null;

  function initSurfacing() {
    if (!("IntersectionObserver" in window)) {
      // No support: show everything rather than hiding it.
      var all = document.querySelectorAll(".surface");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-surfaced");
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-surfaced");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) return;
    var items = document.querySelectorAll(".surface:not(.is-surfaced)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2. SIGNAL — scroll velocity
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;
  var signal = 0;

  function onScroll() {
    var y = window.pageYOffset;
    var delta = Math.abs(y - lastY);
    lastY = y;
    // Capped well below the sibling site's churn: this line reports
    // traffic, it does not get excited.
    velocity = Math.min(1, velocity + delta / 320);
  }

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.pageYOffset / max));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ===================================================================
     3. ZONE PANEL
     =================================================================== */
  var zones = [];      // { section, li, link }
  var readoutEl = null;

  function buildZonePanel() {
    var list = document.getElementById("zonepanelList");
    readoutEl = document.getElementById("zoneReadout");
    if (!list) return;

    var sections = document.querySelectorAll("[data-zone]");

    for (var i = 0; i < sections.length; i++) {
      (function (section, index) {
        var li = document.createElement("li");
        li.className = "zonepanel__zone";
        li.setAttribute("role", "link");
        li.setAttribute("tabindex", "0");

        var label = zgT(section.getAttribute("data-zone"));
        li.innerHTML = '<span class="zonepanel__led" aria-hidden="true"></span>' +
                       "<span>" + pad(index + 1) + " " + label + "</span>";

        function go() {
          section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }

        li.addEventListener("click", go);
        li.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); go(); }
        });

        list.appendChild(li);
        zones.push({ section: section, li: li });
      })(sections[i], i);
    }
  }

  /* A zone counts as current when its section covers the middle of the
     viewport. Everything above it is armed; everything below is dark. */
  function updateZones() {
    if (!zones.length) return;
    var mid = window.innerHeight * 0.42;
    var current = 0;

    for (var i = 0; i < zones.length; i++) {
      var top = zones[i].section.getBoundingClientRect().top;
      if (top <= mid) current = i;
    }

    for (var j = 0; j < zones.length; j++) {
      var li = zones[j].li;
      li.classList.toggle("is-armed", j < current);
      li.classList.toggle("is-current", j === current);
    }

    updateNav(zones[current].section.id);
  }

  var navLinks = null;

  function updateNav(id) {
    if (!navLinks) navLinks = document.querySelectorAll(".nav__link");
    for (var i = 0; i < navLinks.length; i++) {
      var href = navLinks[i].getAttribute("href") || "";
      navLinks[i].classList.toggle("is-current", href === "#" + id);
    }
  }

  /* ===================================================================
     4. CHAIN — stages arm in sequence, once
     =================================================================== */
  function initChain() {
    var chain = document.getElementById("chain");
    if (!chain) return;

    var stages = chain.querySelectorAll(".chain__stage");

    function arm() {
      chain.classList.add("is-armed");
      for (var i = 0; i < stages.length; i++) {
        (function (stage, delay) {
          setTimeout(function () { stage.classList.add("is-armed"); }, delay);
        })(stages[i], reduced ? 0 : 260 + i * 320);
      }
    }

    if (reduced || !("IntersectionObserver" in window)) { arm(); return; }

    var chainObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          arm();
          chainObserver.disconnect();
        }
      });
    }, { threshold: 0.35 });

    chainObserver.observe(chain);
  }

  /* ===================================================================
     Pointer sweep — desktop only
     =================================================================== */
  function initSweep() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var el = document.getElementById("sweep");
    if (!el) return;

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      el.classList.add("is-live");
    }, { passive: true });

    (function follow() {
      // Slower than the sibling's wake: this reads as coverage moving
      // with you, not as something suspended in liquid.
      cx += (tx - cx) * 0.045;
      cy += (ty - cy) * 0.045;
      el.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* ===================================================================
     Frame loop
     =================================================================== */
  function tick() {
    velocity *= 0.90;
    signal += (velocity - signal) * 0.14;
    root.style.setProperty("--signal", signal.toFixed(3));

    if (readoutEl) readoutEl.textContent = pad(Math.round(progress() * 100));
    updateZones();

    requestAnimationFrame(tick);
  }

  function initScrollMotion() {
    buildZonePanel();

    if (reduced) {
      // No velocity effects, no frame loop. The panel still tracks.
      window.addEventListener("scroll", function () {
        if (readoutEl) readoutEl.textContent = pad(Math.round(progress() * 100));
        updateZones();
      }, { passive: true });
      updateZones();
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initSurfacing();
    initScrollMotion();
    initChain();
    initSweep();
  });

  // Lets script.js register anything it builds after load.
  window.ZoneSafety = { observe: observeAll };
})();
