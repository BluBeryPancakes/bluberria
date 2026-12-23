/* Encyclopaedia Imperialis Bluberriana: small site helpers */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---- Theme toggle (remembered per browser) ---- */
  try {
    var saved = localStorage.getItem("bluberria-theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}

  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var themeBtn = document.querySelector("[data-theme-toggle]");
    function label() { if (themeBtn) themeBtn.textContent = currentTheme() === "dark" ? "☀ Light" : "☾ Dark"; }
    label();
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = currentTheme() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("bluberria-theme", next); } catch (e) {}
        label();
      });
    }

    /* ---- Mobile menu ---- */
    var menuBtn = document.querySelector("[data-menu-toggle]");
    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        var open = document.body.classList.toggle("nav-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    /* ---- Highlight current page in sidebar ---- */
    var page = document.body.getAttribute("data-page");
    if (page) {
      document.querySelectorAll(".sidebar a[data-nav]").forEach(function (a) {
        if (a.getAttribute("data-nav") === page) {
          a.classList.add("active");
          a.setAttribute("aria-current", "page");
        }
      });
    }

    /* ---- Footnote previews on hover ---- */
    var pop = null;
    document.querySelectorAll("sup.fn a[href^='#']").forEach(function (a) {
      a.addEventListener("mouseenter", function () {
        var target = document.getElementById(a.getAttribute("href").slice(1));
        if (!target) return;
        pop = document.createElement("div");
        pop.className = "fn-pop";
        pop.innerHTML = target.innerHTML;
        document.body.appendChild(pop);
        var r = a.getBoundingClientRect();
        var left = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12);
        pop.style.left = Math.max(8, left) + "px";
        pop.style.top = (window.scrollY + r.bottom + 6) + "px";
      });
      a.addEventListener("mouseleave", function () {
        if (pop) { pop.remove(); pop = null; }
      });
    });

    /* ---- "On this day in Bluberrian history" (home page) ---- */
    var otd = document.querySelector("[data-on-this-day]");
    if (otd) {
      // Imperial month names map onto the common calendar month by month.
      var months = ["Frostberry", "Thawmonth", "Sapmonth", "Blossomtide", "Greengrove", "Highsun",
                    "Ripening", "Harvestmonth", "Griddlemonth", "Emberfall", "Mistmonth", "Longnight"];
      var events = [
        { m: 0,  d: 6,  y: 702,  text: "The <a href='chronicles.html#unification'>Treaty of Griddleholm</a> is sealed, ending the Great Syrup Wars." },
        { m: 1,  d: 14, y: 1,    text: "Queen Huckla I unites the berry clans at Bluehollow, founding Bluberria." },
        { m: 2,  d: 21, y: 212,  text: "The <a href='warriors.html#lancers'>Huckleberry Lancers</a> ride for the first time." },
        { m: 3,  d: 9,  y: 311,  text: "Victory at the <a href='warriors.html#gridiron-pass'>Battle of Gridiron Pass</a>; Wafflonia joins the Empire." },
        { m: 4,  d: 2,  y: 1121, text: "Birth of the future <a href='emperor.html'>Emperor Pancakes</a> in Griddleholm." },
        { m: 5,  d: 18, y: 612,  text: "The first barrels are seized at Sapport, starting the Great Syrup Wars." },
        { m: 6,  d: 27, y: 448,  text: "The Crêpe Marches swear fealty to the Blueberry Throne." },
        { m: 7,  d: 11, y: 1146, text: "<a href='emperor.html'>Emperor Pancakes</a> is crowned on the Eternal Griddle." },
        { m: 8,  d: 30, y: 1149, text: "The <a href='emperor.html#decrees'>Decree of the Full Stack</a> is proclaimed." },
        { m: 9,  d: 4,  y: 688,  text: "The <a href='warriors.html#sapport'>Siege of Sapport</a> begins." },
        { m: 10, d: 23, y: 503,  text: "Butterreach is annexed after the bloodless Churning Accord." },
        { m: 11, d: 31, y: 0,    text: "Every Year's End, the Imperial Stack Palace lights the Thousand Griddles." }
      ];
      var now = new Date();
      // Pick the event closest to today's date (wrapping around the year).
      function dayOfYear(m, d) { return Math.floor((Date.UTC(2001, m, d) - Date.UTC(2001, 0, 0)) / 864e5); }
      var today = dayOfYear(now.getMonth(), now.getDate());
      var best = events[0], bestDist = 999;
      events.forEach(function (ev) {
        var diff = Math.abs(dayOfYear(ev.m, ev.d) - today);
        diff = Math.min(diff, 365 - diff);
        if (diff < bestDist) { bestDist = diff; best = ev; }
      });
      var dateEl = otd.querySelector(".otd-date");
      var textEl = otd.querySelector(".otd-text");
      var exact = bestDist === 0;
      dateEl.textContent = best.d + " " + months[best.m] + (best.y ? ", Year " + best.y + " P.E." : "") + (exact ? "" : " (this season)");
      textEl.innerHTML = best.text;
    }
  });
})();
