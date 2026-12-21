/*
 * SFMIX site chrome around Alice: header, footer, color scheme, page titles,
 * labels for the table cells.
 *
 * The menus mirror website/hugo.toml in sfmix/sfmix, the markup mirrors
 * website/layouts/partials/nav.html. Alice includes this file with `defer`, so
 * the document is parsed when it runs. All of it stays outside of #app, which
 * belongs to React.
 */
(function () {
  "use strict";

  var SITE = "https://sfmix.org";
  var THEME_DIR = new URL(".", document.currentScript.src).pathname;

  var MENUS = {
    About: [
      ["What is SFMIX?", SITE + "/about/"],
      ["The Team", SITE + "/team/"],
      ["Documentation", SITE + "/documentation/"],
    ],
    Connect: [
      ["Connection Guide", SITE + "/connection-guide/"],
      ["Locations", SITE + "/locations/"],
    ],
    Services: [
      ["Route Servers", SITE + "/route-servers/"],
      ["Route Browser", "/"],
      ["Statistics", SITE + "/statistics/"],
      ["Looking Glass", "https://lg.sfmix.org/"],
      ["Speed Test", "https://snappy.sfmix.org/"],
      ["Participant Portal", "https://portal.sfmix.org/"],
      ["AS40271 IP Network", "https://ip.sfmix.org/"],
    ],
  };
  var MAIN = [
    ["Get Connected", SITE + "/connection-guide/"],
    ["Participants", SITE + "/participants/"],
    ["Sponsors", SITE + "/sponsors/"],
    ["Contact", SITE + "/contact/"],
  ];
  var html = document.documentElement;

  /* ----- Color scheme -----
     One pick for all *.sfmix.org sites, in the "sfmix-theme" cookie on
     Domain=sfmix.org. Without a pick, CSS follows prefers-color-scheme. */

  function readTheme() {
    var m = document.cookie.match(/(?:^|;\s*)sfmix-theme=(dark|light)(?:;|$)/);
    return m ? m[1] : null;
  }

  function saveTheme(theme) {
    var domain = /(^|\.)sfmix\.org$/.test(location.hostname) ? "; domain=sfmix.org" : "";
    var secure = location.protocol === "https:" ? "; secure" : "";
    document.cookie = "sfmix-theme=" + theme + domain +
      "; path=/; max-age=31536000; samesite=lax" + secure;
  }

  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function isDark() {
    var theme = html.getAttribute("data-theme");
    return theme ? theme === "dark" : prefersDark.matches;
  }

  function showTheme() {
    var dark = isDark();
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#071f26" : "#0b3640");
    document.querySelector(".theme-toggle button")
      ?.setAttribute("aria-pressed", String(dark));
  }

  // The pick might have changed on another site while this tab was in the
  // background or in the back/forward cache.
  function syncTheme() {
    var theme = readTheme();
    if (theme) {
      html.setAttribute("data-theme", theme);
    }
    showTheme();
  }

  syncTheme();

  /* ----- Markup ----- */

  function items(links) {
    return links.map(function (link) {
      var current = link[1] === "/" ? ' aria-current="page"' : "";
      return '<li><a href="' + link[1] + '"' + current + ">" + link[0] + "</a></li>";
    }).join("");
  }

  function menu(name) {
    var current = name === "Services" ? " is-current" : "";
    return '<li class="nav-item has-menu' + current + '">' +
      '<button type="button" class="nav-link site-menu-toggle" aria-expanded="false">' + name + "</button>" +
      '<ul class="site-menu">' + items(MENUS[name]) + "</ul></li>";
  }

  var logo = '<img src="' + THEME_DIR + 'img/sfmix-logo-large.png" alt="SFMIX" width="160" height="40">';

  var HEADER =
    '<a href="#app" class="skip-link">Skip to main content</a>' +
    '<header class="site-header"><div class="site-container nav-container">' +
      '<a href="' + SITE + '/" class="site-logo">' + logo + "</a>" +
      '<button type="button" class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="site-nav">' +
        "<span></span><span></span><span></span></button>" +
      '<nav class="site-nav" id="site-nav" aria-label="SFMIX"><ul class="nav-list">' +
        Object.keys(MENUS).map(menu).join("") +
        MAIN.map(function (link) {
          return '<li class="nav-item"><a class="nav-link" href="' + link[1] + '">' + link[0] + "</a></li>";
        }).join("") +
        '<li class="nav-item theme-toggle">' +
          '<button type="button" class="nav-link" aria-label="Toggle dark mode" title="Toggle dark mode">' +
            '<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
            '<svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
            '<span class="theme-toggle__label">Toggle dark mode</span>' +
          "</button></li>" +
      "</ul></nav>" +
    "</div></header>";

  var FOOTER =
    '<footer class="site-footer"><div class="site-container">' +
      '<div class="site-footer__grid">' +
        '<div><div class="footer-brand">' + logo + "</div>" +
          '<p class="site-footer__about">The Bay Area\'s nonprofit, member-governed Internet Exchange.</p></div>' +
        "<div><h4>About</h4><ul>" + items(MENUS.About) + "</ul></div>" +
        "<div><h4>Services</h4><ul>" + items(MENUS.Services) + "</ul></div>" +
        "<div><h4>Connect</h4><ul>" + items(MENUS.Connect.concat(MAIN.slice(1))) +
          '<li><a href="https://www.peeringdb.com/ix/155">PeeringDB ↗</a></li></ul></div>' +
      "</div>" +
      '<div class="site-footer__legal">' +
        "<span>&copy; " + new Date().getFullYear() +
          " San Francisco Metropolitan Internet eXchange · IRS 501(c)(12) cooperative</span>" +
        '<span>Powered by <a href="https://github.com/alice-lg/alice-lg">Alice</a> · ' +
          '<a href="' + SITE + '/privacy/">Privacy Policy</a></span>' +
      "</div>" +
    "</div></footer>";

  var app = document.getElementById("app");
  app.tabIndex = -1; // Target of the skip link
  app.insertAdjacentHTML("beforebegin", HEADER);
  app.insertAdjacentHTML("afterend", FOOTER);

  function icon(rel, file, attrs) {
    var link = document.createElement("link");
    link.rel = rel;
    link.href = THEME_DIR + "img/" + file;
    Object.assign(link, attrs);
    document.head.appendChild(link);
  }
  document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]')
    .forEach(function (link) { link.remove(); });
  icon("icon", "favicon-32x32.png", { type: "image/png" });
  icon("icon", "favicon.svg", { type: "image/svg+xml" });
  icon("apple-touch-icon", "apple-touch-icon.png");

  /* ----- Navigation ----- */

  var nav = document.getElementById("site-nav");
  var navToggle = document.querySelector(".nav-toggle");
  var menus = nav.querySelectorAll(".has-menu");

  function openMenu(item) {
    menus.forEach(function (other) {
      other.classList.toggle("is-open", other === item);
      other.firstElementChild.setAttribute("aria-expanded", String(other === item));
    });
  }

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  menus.forEach(function (item) {
    var button = item.firstElementChild;
    var links = Array.from(item.querySelectorAll("a"));
    button.addEventListener("click", function () {
      openMenu(item.classList.contains("is-open") ? null : item);
    });
    item.addEventListener("keydown", function (e) {
      var i = links.indexOf(document.activeElement);
      if (e.key === "Escape") {
        openMenu(null);
        button.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        openMenu(item);
        links[Math.min(i + 1, links.length - 1)].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        (links[i - 1] || button).focus();
      }
    });
    item.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !item.contains(e.relatedTarget)) {
        openMenu(null);
      }
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-menu")) {
      openMenu(null);
    }
  });

  document.querySelector(".theme-toggle button").addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    html.setAttribute("data-theme", next);
    saveTheme(next);
    showTheme();
  });
  prefersDark.addEventListener("change", showTheme);
  window.addEventListener("pageshow", syncTheme);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      syncTheme();
    }
  });
  showTheme();

  /* ----- Current page -----
     Alice does not mark the current route server and never changes the document
     title. Every navigation re-renders the page, so follow the DOM. */

  var RELATED_KEY = "sfmix-related-neighbors";

  function showPage() {
    var related = app.querySelector(".card-related-peers h2");
    if (related && !related.hasAttribute("aria-expanded")) {
      related.setAttribute("role", "button");
      related.tabIndex = 0;
      related.setAttribute("aria-expanded",
        String(sessionStorage.getItem(RELATED_KEY) === "open"));
    }

    app.querySelectorAll(".page-sidebar a").forEach(function (link) {
      var path = link.pathname;
      var here = path === "/" ?
        /^\/(search)?$/.test(location.pathname) :
        (location.pathname + "/").startsWith(path + "/");
      if (!here) {
        link.removeAttribute("aria-current");
      } else if (!link.hasAttribute("aria-current")) {
        link.setAttribute("aria-current", "page");
      }
    });

    var header = app.querySelector(".page-header");
    var page = header ? header.textContent.split("»").reverse() : [];
    var title = page.concat("Route Browser", "SFMIX")
      .map(function (part) { return part.trim(); })
      .filter(Boolean)
      .join(" | ");
    if (document.title !== title) {
      document.title = title;
    }
  }

  /* ----- Table cells with their column -----
     On narrow screens every row of a table is a block, without the header
     (style.css). Each cell gets the name of its column, to show as a label,
     and in the neighbors table the column key, to lay out the block. */

  function labelCells() {
    app.querySelectorAll("table.table").forEach(function (table) {
      var heads = table.querySelectorAll("thead th");
      if (!heads.length) {
        return;
      }
      table.querySelectorAll("tbody td").forEach(function (td) {
        var th = heads[td.cellIndex];
        var label = th ? th.textContent.trim() : "";
        if (td.getAttribute("data-label") !== label) {
          td.setAttribute("data-label", label);
        }
        var col = th && Array.from(th.classList).filter(function (c) {
          return /^col-neighbor-/.test(c) && !/-(attr|active)$/.test(c);
        })[0];
        if (col && td.getAttribute("data-col") !== col.slice(13)) {
          td.setAttribute("data-col", col.slice(13));
        }
      });
    });
  }

  // Links to related neighbors load a new page, so remember if the list is open
  function toggleRelated(e) {
    var related = e.target.closest(".card-related-peers h2");
    if (!related || (e.type === "keydown" && e.key !== "Enter" && e.key !== " ")) {
      return;
    }
    e.preventDefault();
    var open = related.getAttribute("aria-expanded") !== "true";
    related.setAttribute("aria-expanded", String(open));
    sessionStorage.setItem(RELATED_KEY, open ? "open" : "closed");
  }
  app.addEventListener("click", toggleRelated);
  app.addEventListener("keydown", toggleRelated);

  /* ----- Checksums -----
     A click on a checksum in the snapshot files copies it. */

  var copyStatus = document.createElement("div");
  copyStatus.className = "sr-only";
  copyStatus.setAttribute("role", "status");
  document.body.appendChild(copyStatus);
  var copied = null;
  var copiedTimer;

  function prepareChecksums() {
    app.querySelectorAll(".checksum:not([role])").forEach(function (sum) {
      sum.setAttribute("role", "button");
      sum.tabIndex = 0;
      sum.title = "Copy to clipboard";
    });
  }

  function showCopied(sum) {
    clearTimeout(copiedTimer);
    copied?.removeAttribute("data-copied");
    copied = sum;
    sum?.setAttribute("data-copied", "");
    copyStatus.textContent = sum ? "Checksum copied" : "";
    if (sum) {
      copiedTimer = setTimeout(showCopied, 1500, null);
    }
  }

  function copyChecksum(e) {
    var sum = e.target.closest(".checksum");
    if (!sum || (e.type === "keydown" && e.key !== "Enter" && e.key !== " ")) {
      return;
    }
    e.preventDefault();
    // Selected as well, to copy by hand if the browser does not allow this
    getSelection().selectAllChildren(sum);
    navigator.clipboard?.writeText(sum.textContent).then(
      function () { getSelection().removeAllRanges(); showCopied(sum); },
      function () { showCopied(null); });
  }
  app.addEventListener("click", copyChecksum);
  app.addEventListener("keydown", copyChecksum);

  function update() {
    showPage();
    labelCells();
    prepareChecksums();
  }
  new MutationObserver(update).observe(app, { childList: true, subtree: true });
  update();
})();
