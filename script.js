/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP FIRE & SAFETY — page builder
   ---------------------------------------------------------------------
   Builds the service cards, the sector tiles, the reasons, the steps,
   the detail panel and the quote form from content.js.

   You should not need to edit this file. To change the phone number,
   the services or any of the copy, edit content.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var CFG = window.ZONE_FS || {};
  var DISPLAY_PHONE = CFG.DISPLAY_PHONE || "";
  var CALL_PHONE    = CFG.CALL_PHONE || "";
  var CONTACT_EMAIL = CFG.CONTACT_EMAIL || "";
  var services  = CFG.services  || [];
  var sectors   = CFG.sectors   || [];
  var reasons   = CFG.reasons   || [];
  var steps     = CFG.steps     || [];
  var T         = CFG.TEXT      || {};

  var lastFocused = null;

  /* -------------------------------------------------------------------
     Fallback artwork, in the brand palette. Hexes are inlined because a
     data-URI cannot read CSS variables — these are the only hardcoded
     brand colours outside style.css.
     ------------------------------------------------------------------- */
  var PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#251212"/>' +
          '<stop offset="100%" stop-color="#160D0D"/>' +
        "</linearGradient></defs>" +
        '<rect width="400" height="300" fill="url(#p)"/>' +
        '<circle cx="200" cy="132" r="30" fill="none" stroke="#E55353" stroke-width="2.2" opacity="0.8"/>' +
        '<circle cx="200" cy="132" r="7" fill="#FF8A4C" opacity="0.9"/>' +
        '<path d="M140 196 H260" stroke="#FF8A4C" stroke-width="1.6" opacity="0.45" ' +
          'stroke-dasharray="5 7" stroke-linecap="round"/>' +
        '<text x="200" y="238" font-family="monospace" font-size="11" fill="#FF8A4C" ' +
          'text-anchor="middle" opacity="0.6" letter-spacing="2">' +
          (T.shtoFoto || "PAMJE E SISTEMIT") + "</text>" +
      "</svg>"
    );

  /* Sector icons. Simple line marks, drawn on a 24×24 grid so they sit
     on the same optical weight as the rest of the interface. */
  var ICONS = {
    home:        "M3 11 L12 4 L21 11 M5.5 9.4 V20 H18.5 V9.4 M10 20 V14.5 H14 V20",
    building:    "M4 21 V4 H14 V21 M14 10 H20 V21 M7 8 H11 M7 12 H11 M7 16 H11 M16.5 13.5 H17.5 M16.5 17.5 H17.5",
    office:      "M3 21 H21 M5 21 V6 L19 3 V21 M9 9 H11 M9 13 H11 M14 8.4 H16 M14 12.4 H16",
    hotel:       "M3 21 V6 H21 V21 M3 11 H21 M7.5 8.5 V6 M12 8.5 V6 M16.5 8.5 V6 M10 21 V16 H14 V21",
    restaurant:  "M7 3 V11 M5 3 V8 A2 2 0 0 0 9 8 V3 M7 11 V21 M17 3 C15 5 15 10 17 12 V21",
    retail:      "M4 8 H20 L19 21 H5 Z M8.5 8 V5.5 A3.5 3.5 0 0 1 15.5 5.5 V8",
    warehouse:   "M3 21 V10 L12 4 L21 10 V21 M8 21 V14 H16 V21 M8 17.5 H16",
    factory:     "M3 21 V11 L9 14.5 V11 L15 14.5 V7 H21 V21 Z M6.5 17.5 H8 M11 17.5 H12.5 M17 17.5 H18.5",
    school:      "M12 4 L22 8.5 L12 13 L2 8.5 Z M6 10.6 V16 C6 16 8.5 18.5 12 18.5 C15.5 18.5 18 16 18 16 V10.6",
    clinic:      "M4 21 V7 H20 V21 Z M12 10.5 V17 M8.75 13.75 H15.25 M9 7 V4 H15 V7",
    institution: "M3 20.5 H21 M4.5 20.5 V10 M9.5 20.5 V10 M14.5 20.5 V10 M19.5 20.5 V10 M2.5 10 H21.5 L12 4 Z",
    parking:     "M4 3.5 H20 V20.5 H4 Z M9.5 17 V8 H13 A2.6 2.6 0 0 1 13 13.2 H9.5"
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function attachImage(img, src) {
    img.src = src || PLACEHOLDER;
    img.onerror = function () {
      this.onerror = null;
      this.src = PLACEHOLDER;
    };
  }

  function icon(name) {
    var d = ICONS[name] || ICONS.building;
    return '<svg class="sector__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
           'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
           '<path d="' + d + '"/></svg>';
  }

  /* ===================================================================
     Contact details, wired into every placeholder in the markup
     =================================================================== */
  function fillSiteDetails() {
    var telLinks = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < telLinks.length; i++) {
      telLinks[i].setAttribute("href", "tel:" + CALL_PHONE);
    }

    var mailLink = document.getElementById("asideEmailLink");
    if (mailLink) mailLink.setAttribute("href", "mailto:" + CONTACT_EMAIL);

    setText("topbarPhone", DISPLAY_PHONE);
    setText("footerPhone", DISPLAY_PHONE);
    setText("asidePhone", DISPLAY_PHONE);
    setText("asideEmail", CONTACT_EMAIL);
    setText("asideArea", CFG.AREA || "—");

    setText("hero-city", CFG.AREA || "—");
    setText("hero-count", services.length + zgT(" sisteme"));
    setText("hero-support", CFG.SUPPORT_NOTE || "—");

    setText("footerCopy", "© " + (CFG.LAST_UPDATED || "") + " Zone Group Fire & Safety");
  }

  /* ===================================================================
     Service cards
     =================================================================== */
  function buildCard(item, index, position) {
    var card = document.createElement("article");
    card.className = "card surface";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", (T.shikoDetajet || "Shiko detajet për") + " " + item.title);
    // Cards in a row arrive one after another, not all at once
    card.setAttribute("data-delay", String(position % 3));

    var points = "";
    if (item.points && item.points.length) {
      points = '<ul class="card__points">';
      for (var i = 0; i < item.points.length; i++) {
        points += "<li>" + esc(item.points[i]) + "</li>";
      }
      points += "</ul>";
    }

    card.innerHTML =
      '<span class="card__led" aria-hidden="true"></span>' +
      '<figure class="card__figure">' +
        '<img class="card__photo" alt="" loading="lazy" width="800" height="600">' +
        '<span class="card__scan" aria-hidden="true"></span>' +
        '<span class="card__tag">' + esc(item.tag || "") + "</span>" +
      "</figure>" +
      '<div class="card__body">' +
        '<h3 class="card__title">' + esc(item.title) + "</h3>" +
        '<p class="card__summary">' + esc(item.summary || "") + "</p>" +
        points +
        '<span class="card__more">' +
          "<span>" + esc(T.meShume || "Më shumë") + "</span>" +
          '<span aria-hidden="true">&rarr;</span>' +
        "</span>" +
      "</div>";

    attachImage(card.querySelector(".card__photo"), item.image);

    card.addEventListener("click", function () {
      lastFocused = card;
      openDetail(index);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        lastFocused = card;
        openDetail(index);
      }
    });

    return card;
  }

  function renderServices() {
    var grid = document.getElementById("servicesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    for (var i = 0; i < services.length; i++) {
      grid.appendChild(buildCard(services[i], i, i));
    }
  }

  function renderSectors() {
    var grid = document.getElementById("sectorsGrid");
    if (!grid) return;
    var html = "";
    for (var i = 0; i < sectors.length; i++) {
      html +=
        '<article class="sector surface" data-delay="' + (i % 4) + '">' +
          icon(sectors[i].icon) +
          '<h3 class="sector__name">' + esc(sectors[i].name) + "</h3>" +
          '<p class="sector__note">' + esc(sectors[i].note || "") + "</p>" +
        "</article>";
    }
    grid.innerHTML = html;
  }

  function renderReasons() {
    var grid = document.getElementById("reasonsGrid");
    if (!grid) return;
    var html = "";
    for (var i = 0; i < reasons.length; i++) {
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      html +=
        '<article class="reason">' +
          '<span class="reason__num">' + num + "</span>" +
          '<h3 class="reason__title">' + esc(reasons[i].title) + "</h3>" +
          '<p class="reason__text">' + esc(reasons[i].text) + "</p>" +
        "</article>";
    }
    grid.innerHTML = html;
  }

  function renderSteps() {
    var grid = document.getElementById("stepsGrid");
    if (!grid) return;
    var html = "";
    for (var i = 0; i < steps.length; i++) {
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      html +=
        '<article class="step surface" data-delay="' + (i % 4) + '">' +
          '<span class="step__num">' + num + "</span>" +
          '<h3 class="step__title">' + esc(steps[i].title) + "</h3>" +
          '<p class="step__text">' + esc(steps[i].text) + "</p>" +
        "</article>";
    }
    grid.innerHTML = html;
  }

  /* ===================================================================
     Detail panel
     =================================================================== */
  function openDetail(index) {
    var item = services[index];
    if (!item) return;

    var panel = document.getElementById("detail");
    var body = document.getElementById("detailBody");
    if (!panel || !body) return;

    var includes = "";
    if (item.includes && item.includes.length) {
      includes = '<p class="detail__subhead">' + esc(T.cfarePerfshin || "Çfarë përfshin") +
                 '</p><ul class="detail__list">';
      for (var i = 0; i < item.includes.length; i++) {
        includes += "<li>" + esc(item.includes[i]) + "</li>";
      }
      includes += "</ul>";
    }

    var where = "";
    if (item.where) {
      where =
        '<div class="detail__where">' +
          '<p class="detail__subhead">' + esc(T.kuPerdoret || "Ku përdoret zakonisht") + "</p>" +
          "<p>" + esc(item.where) + "</p>" +
        "</div>";
    }

    body.innerHTML =
      '<img class="detail__photo" alt="" width="800" height="600">' +
      '<div class="detail__body">' +
        '<span class="detail__tag">' + esc(item.tag || "") + "</span>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.title) + "</h2>" +
        '<p class="detail__text">' + esc(item.details || item.summary || "") + "</p>" +
        includes +
        where +
        '<div class="detail__actions">' +
          '<a class="btn btn--primary" href="#oferta" data-close>' +
            '<span class="btn__sheen" aria-hidden="true"></span>' +
            esc(T.kerkoOferte || "Kërko ofertë për këtë") +
          "</a>" +
          '<a class="btn btn--ghost" href="tel:' + esc(CALL_PHONE) + '">' +
            '<span class="btn__sheen" aria-hidden="true"></span>' +
            '<span aria-hidden="true">&#9742;</span> ' + esc(DISPLAY_PHONE) +
          "</a>" +
        "</div>" +
      "</div>";

    attachImage(body.querySelector(".detail__photo"), item.image);

    // Opening from a card should also preselect that service in the form,
    // so "Kërko ofertë për këtë" arrives with the right box already ticked.
    var cta = body.querySelector('a[href="#oferta"]');
    if (cta) {
      cta.addEventListener("click", function () {
        if (window.ZoneQuote && window.ZoneQuote.select) {
          window.ZoneQuote.select(item.title);
        }
        // Returning focus to the card would scroll back up and fight the
        // jump to the form, so release it before the panel closes.
        lastFocused = null;
      });
    }

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = document.getElementById("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function initDetail() {
    var panel = document.getElementById("detail");
    if (!panel) return;
    panel.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeDetail();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });
  }

  /* ===================================================================
     Mobile drawer
     =================================================================== */
  function initDrawer() {
    var toggle = document.getElementById("menuToggle");
    var drawer = document.getElementById("drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Mbyll menunë" : "Hap menunë");
      document.body.classList.toggle("is-locked", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(drawer.hidden);
    });

    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) setOpen(false);
    });

    // Leaving mobile width with the drawer open would strand it open.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024 && !drawer.hidden) setOpen(false);
    });
  }

  /* ===================================================================
     Quote form
     There is no server. The form validates in Albanian, composes a
     readable request, and hands it to WhatsApp, email or the clipboard.
     Nothing is stored or transmitted by the page itself.
     =================================================================== */
  function initQuote() {
    var form = document.getElementById("quoteForm");
    if (!form) return;

    var typeSelect = document.getElementById("qType");
    var chipsWrap  = document.getElementById("qServices");
    var sent       = document.getElementById("quoteSent");

    var chosen = [];

    // Building types
    var types = CFG.buildingTypes || [];
    for (var i = 0; i < types.length; i++) {
      var opt = document.createElement("option");
      opt.value = types[i];
      opt.textContent = types[i];
      typeSelect.appendChild(opt);
    }

    // Service chips
    var options = CFG.quoteOptions || [];
    for (var j = 0; j < options.length; j++) {
      (function (label) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip";
        chip.textContent = label;
        chip.setAttribute("aria-pressed", "false");
        chip.addEventListener("click", function () {
          var on = chip.classList.toggle("is-on");
          chip.setAttribute("aria-pressed", on ? "true" : "false");
          if (on) {
            chosen.push(label);
          } else {
            chosen.splice(chosen.indexOf(label), 1);
          }
          if (chosen.length) hideError("qServicesErr");
        });
        chipsWrap.appendChild(chip);
      })(options[j]);
    }

    function showError(id, field) {
      var el = document.getElementById(id);
      if (el) el.classList.add("is-shown");
      if (field) field.classList.add("is-invalid");
    }

    function hideError(id, field) {
      var el = document.getElementById(id);
      if (el) el.classList.remove("is-shown");
      if (field) field.classList.remove("is-invalid");
    }

    function clearOnInput(field, errId) {
      field.addEventListener("input", function () { hideError(errId, field); });
      field.addEventListener("change", function () { hideError(errId, field); });
    }

    var nameF  = document.getElementById("qName");
    var phoneF = document.getElementById("qPhone");
    var cityF  = document.getElementById("qCity");
    var msgF   = document.getElementById("qMessage");

    clearOnInput(nameF, "qNameErr");
    clearOnInput(phoneF, "qPhoneErr");
    clearOnInput(typeSelect, "qTypeErr");

    function compose() {
      var lines = [
        zgT("KËRKESË PËR OFERTË — Zone Group Fire & Safety"),
        "",
        zgT("Emri: ") + nameF.value.trim(),
        zgT("Telefoni: ") + phoneF.value.trim(),
        zgT("Objekti: ") + typeSelect.value
      ];
      if (cityF.value.trim()) lines.push(zgT("Lokacioni: ") + cityF.value.trim());
      lines.push(zgT("Shërbimet: ") + chosen.join(", "));
      if (msgF.value.trim()) {
        lines.push("");
        lines.push(zgT("Detaje: ") + msgF.value.trim());
      }
      return lines.join("\n");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var ok = true;
      var firstBad = null;

      if (!nameF.value.trim()) {
        showError("qNameErr", nameF); ok = false; firstBad = firstBad || nameF;
      }
      // Deliberately loose: Kosovo numbers get written a dozen ways and a
      // strict pattern rejects more real customers than it catches typos.
      if (nameF.value.trim()) hideError("qNameErr", nameF);

      var digits = phoneF.value.replace(/[^0-9]/g, "");
      if (digits.length < 8) {
        showError("qPhoneErr", phoneF); ok = false; firstBad = firstBad || phoneF;
      } else {
        hideError("qPhoneErr", phoneF);
      }

      if (!typeSelect.value) {
        showError("qTypeErr", typeSelect); ok = false; firstBad = firstBad || typeSelect;
      } else {
        hideError("qTypeErr", typeSelect);
      }

      if (!chosen.length) {
        showError("qServicesErr"); ok = false; firstBad = firstBad || chipsWrap.querySelector(".chip");
      }

      if (!ok) {
        if (firstBad && firstBad.focus) firstBad.focus();
        return;
      }

      var text = compose();

      document.getElementById("sendWhatsapp").href =
        "https://wa.me/" + CALL_PHONE.replace(/[^0-9]/g, "") + "?text=" + encodeURIComponent(text);

      document.getElementById("sendEmail").href =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(zgT("Kërkesë për ofertë — ") + nameF.value.trim()) +
        "&body=" + encodeURIComponent(text);

      var copyBtn = document.getElementById("copyRequest");
      copyBtn.onclick = function () {
        var done = function () {
          copyBtn.textContent = T.kopjuar || "Teksti u kopjua";
          setTimeout(function () {
            copyBtn.textContent = T.kopjoTekstin || "Kopjo tekstin";
          }, 2400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fallback);
        } else {
          fallback();
        }
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) { /* nothing to do */ }
          document.body.removeChild(ta);
        }
      };

      document.getElementById("quoteSentText").textContent =
        zgT("Kërkesa juaj është përgatitur, ") + nameF.value.trim().split(" ")[0] +
        zgT(". Zgjidhni si dëshironi ta dërgoni — ne kthehemi me përgjigje sa më shpejt.");

      sent.hidden = false;
      sent.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Lets the detail panel tick the right box before jumping to the form.
    window.ZoneQuote = {
      select: function (title) {
        var chips = chipsWrap.querySelectorAll(".chip");
        // An identical label wins first (works the same in SQ and EN).
        for (var x = 0; x < chips.length; x++) {
          if (chips[x].textContent.toLowerCase() === title.toLowerCase()) {
            if (!chips[x].classList.contains("is-on")) chips[x].click();
            return;
          }
        }
        for (var k = 0; k < chips.length; k++) {
          var label = chips[k].textContent;
          // Match on the first word so "Detektim tymi" finds its chip and
          // "Sinjalistikë dhe evakuim" finds "Sinjalistikë".
          var head = title.split(" ")[0].toLowerCase();
          if (label.toLowerCase().indexOf(head) === 0 && !chips[k].classList.contains("is-on")) {
            chips[k].click();
            return;
          }
        }
      }
    };
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    fillSiteDetails();
    renderServices();
    renderSectors();
    renderReasons();
    renderSteps();
    initDetail();
    initDrawer();
    initQuote();

    // Newly built elements need registering with the scroll observer.
    if (window.ZoneSafety && window.ZoneSafety.observe) window.ZoneSafety.observe();
  });
})();
