
/* =========================================================
   LOADING SCREEN
========================================================= */

(function () {
  var html = document.documentElement;
  var loader = document.getElementById("loader");

  if (!loader || !html.classList.contains("loading")) {
    return;
  }

  var bar = document.getElementById("ldbar");
  var pct = document.getElementById("ldpct");
  var txt = document.getElementById("ldtxt");

  var rm = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var MIN = 1200;
  var MAX = 5000;
  var startTime = Date.now();

  var goal = 20;
  var shown = 0;
  var done = false;
  var fontsOk = false;
  var loadOk = false;
  var iv = null;

  function finish() {
    if (done) return;

    done = true;

    if (iv) {
      clearInterval(iv);
    }

    html.classList.remove("loading");
    html.classList.add("ready");

    loader.setAttribute("aria-busy", "false");

    setTimeout(function () {
      if (loader.parentNode) {
        loader.remove();
      }
    }, 1100);
  }

  function milestones() {
    goal = 20 + (fontsOk ? 40 : 0) + (loadOk ? 40 : 0);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      fontsOk = true;
      milestones();
    });
  } else {
    fontsOk = true;
  }

  if (document.readyState === "complete") {
    loadOk = true;
  } else {
    window.addEventListener("load", function () {
      loadOk = true;
      milestones();
    });
  }

  milestones();

  if (rm) {
    finish();
    return;
  }

  iv = setInterval(function () {
    var elapsed = Date.now() - startTime;
    var cap = Math.min(100, (elapsed / MIN) * 100);

    var target = elapsed > MAX
      ? 100
      : Math.min(goal, cap);

    if (!(fontsOk && loadOk) && elapsed <= MAX) {
      target = Math.min(target, 92);
    }

    shown += (target - shown) * 0.14;

    if (target - shown < 0.4) {
      shown = target;
    }

    var value = Math.round(shown);

    if (pct) {
      pct.innerHTML = value + "<sup>%</sup>";
    }

    if (bar) {
      bar.style.setProperty("--lp", shown / 100);
    }

    if (txt) {
      txt.textContent =
        value < 35
          ? "Loading portfolio"
          : value < 85
          ? "Getting things ready"
          : value < 100
          ? "Almost there"
          : "Welcome";
    }

    if (shown >= 100) {
      setTimeout(finish, 250);
    }
  }, 30);

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      finish();
    }
  });
})();


/* =========================================================
   DARK / LIGHT THEME
========================================================= */

(function () {
  var html = document.documentElement;

  // Updated button ID from your HTML
  var button = document.getElementById("themeToggle");

  // Support the old ID too, if it still exists
  if (!button) {
    button = document.getElementById("theme");
  }

  var theme = null;

  try {
    theme = localStorage.getItem("theme");
  } catch (error) {
    theme = null;
  }

  function getTheme() {
    return html.dataset.theme === "dark"
      ? "dark"
      : "light";
  }

  function updateButton() {
    if (!button) return;

    var isDark = getTheme() === "dark";

    button.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    button.setAttribute(
      "title",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  // Use saved theme, or follow the device preference
  if (theme === "dark" || theme === "light") {
    html.dataset.theme = theme;
  } else {
    var systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    html.dataset.theme = systemDark ? "dark" : "light";
  }

  updateButton();

  if (button) {
    button.addEventListener("click", function () {
      var nextTheme = getTheme() === "dark"
        ? "light"
        : "dark";

      html.dataset.theme = nextTheme;

      updateButton();

      try {
        localStorage.setItem("theme", nextTheme);
      } catch (error) {
        // Theme still works if storage is unavailable
      }
    });
  }

  // Update theme color on mobile browsers
  var themeColor = document.querySelector(
    'meta[name="theme-color"]'
  );

  function updateThemeColor() {
    if (!themeColor) return;

    themeColor.setAttribute(
      "content",
      getTheme() === "dark" ? "#080808" : "#ffffff"
    );
  }

  updateThemeColor();

  if (button) {
    button.addEventListener("click", updateThemeColor);
  }
})();


/* =========================================================
   SCROLL REVEAL + RIPPLE EFFECT
========================================================= */

(function () {
  var html = document.documentElement;

  var elements = document.querySelectorAll(
    "section h2, .about, .grid, .do, .cta"
  );

  if ("IntersectionObserver" in window) {
    html.classList.add("js");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15
      }
    );

    elements.forEach(function (element) {
      element.classList.add("rv");
      observer.observe(element);
    });
  }

  document.addEventListener("click", function (event) {
    var target = event.target.closest(
      ".btn, .card, .tbtn"
    );

    if (!target) return;

    var rect = target.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);

    var ripple = document.createElement("span");

    ripple.className = "rip";

    ripple.style.cssText =
      "width:" + size + "px;" +
      "height:" + size + "px;" +
      "left:" + (event.clientX - rect.left - size / 2) + "px;" +
      "top:" + (event.clientY - rect.top - size / 2) + "px;";

    target.appendChild(ripple);

    setTimeout(function () {
      ripple.remove();
    }, 700);
  });
})();


/* =========================================================
   PROJECT VISUALS + CASE STUDIES
========================================================= */

(function () {
  var scale = "calc(var(--s,1)*";

  // Monochrome project illustrations
  var illustrations = {
    sika:
      '<div class="bk">' +
        '<i style="height:' + scale + '90px);background:currentColor"></i>' +
        '<i style="height:' + scale + '120px);background:currentColor"></i>' +
        '<i style="height:' + scale + '100px);background:var(--muted)"></i>' +
        '<i style="height:' + scale + '110px);background:currentColor"></i>' +
      '</div>' +
      '<b></b>' +
      '<b style="width:60%"></b>',

    gatz:
      '<div class="br">' +
        '<s></s><s></s><s></s>' +
      '</div>' +
      '<b style="height:' + scale + '22px);width:70%"></b>' +
      '<b style="width:90%"></b>' +
      '<b style="width:50%"></b>' +
      '<em></em>',

    learn:
      '<b style="width:45%"></b>' +
      '<div class="pg"><u></u></div>' +
      '<div class="tl">' +
        '<i></i><i></i><i></i><i></i>' +
      '</div>'
  };

  var projects = {
    "sika-book": {
      name: "Sika Book",
      type: "Mobile app",
      visual: "sika",
      intro:
        "A reading app I built to make finding, saving and finishing books simple.",
      problem:
        "Readers lose track of what to read next, and many book apps bury the text under busy screens.",
      approach:
        "I planned the app structure and components first, then built the screens in React with fast search, a saved-books shelf and a clean, distraction-free reading view.",
      result:
        "A working app where finding a book takes a few taps and the reader keeps the text front and center."
    },

    "gatzweb": {
      name: "Gatzweb",
      type: "Website",
      visual: "gatz",
      intro:
        "A fast, responsive business website built to turn visitors into inquiries.",
      problem:
        "Visitors could not tell what the business offered or how to get in touch within the first few seconds.",
      approach:
        "I rebuilt the page structure around one goal, getting an inquiry, then coded a responsive layout with semantic HTML, clean CSS and a single clear call to action.",
      result:
        "A fast, mobile-friendly site that guides first-time visitors from landing to contact."
    },

    "learning-app": {
      name: "Learning App",
      type: "Mobile app",
      visual: "learn",
      intro:
        "A learning app with bite-size lessons, visible progress and gentle nudges that bring learners back.",
      problem:
        "Learners start strong, then drift away because lessons feel long and progress is hard to see.",
      approach:
        "I broke lessons into short steps, built a progress view that shows how far they have come, and added gentle reminders to bring them back.",
      result:
        "A working app that makes daily learning feel quick and rewarding."
    }
  };

  var projectIds = Object.keys(projects);

  var home = document.getElementById("top");
  var caseStudy = document.getElementById("case");

  var marquee = document.getElementById("mqi");

  var skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Git",
    "Responsive design",
    "APIs"
  ];

  // Scrolling skill marquee
  if (marquee) {
    var marqueeContent = "";

    for (var i = 0; i < 2; i++) {
      skills.forEach(function (skill) {
        marqueeContent += "<span>" + skill + "</span>";
      });
    }

    marquee.innerHTML = marqueeContent;
  }

  // Add project illustrations
  document.querySelectorAll("[data-m]").forEach(function (element) {
    var key = element.dataset.m;

    if (illustrations[key]) {
      element.innerHTML = illustrations[key];
    }
  });

  // Project card pointer effect
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      var rect = card.getBoundingClientRect();

      card.style.setProperty(
        "--x",
        event.clientX - rect.left + "px"
      );

      card.style.setProperty(
        "--y",
        event.clientY - rect.top + "px"
      );
    });
  });

  function renderCaseStudy(id) {
    var project = projects[id];

    if (!project || !caseStudy || !home) {
      return;
    }

    var currentIndex = projectIds.indexOf(id);

    var nextId =
      projectIds[(currentIndex + 1) % projectIds.length];

    var nextProject = projects[nextId];

    caseStudy.innerHTML =
      '<div class="wrap">' +

        '<a class="back" href="#work">' +
          '← All projects' +
        '</a>' +

        '<h1>' + project.name + '</h1>' +

        '<p class="lead">' +
          project.intro +
        '</p>' +

        '<ul class="facts">' +
          '<li><span>Role</span>Web Developer</li>' +
          '<li><span>Type</span>' + project.type + '</li>' +
          '<li><span>Tools</span>React, JavaScript, Tailwind CSS</li>' +
        '</ul>' +

        '<div class="mk big"></div>' +

        '<div class="do">' +

          '<div>' +
            '<h3>The problem</h3>' +
            '<p>' + project.problem + '</p>' +
          '</div>' +

          '<div>' +
            '<h3>My approach</h3>' +
            '<p>' + project.approach + '</p>' +
          '</div>' +

          '<div>' +
            '<h3>The result</h3>' +
            '<p>' + project.result + '</p>' +
          '</div>' +

        '</div>' +

        '<a class="next" href="#' + nextId + '">' +
          '<small>Next project</small>' +
          nextProject.name + ' ↗' +
        '</a>' +

      '</div>';

    var visual = caseStudy.querySelector(".mk");

    if (visual) {
      visual.innerHTML = illustrations[project.visual];
    }

    home.hidden = true;
    caseStudy.hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    document.title =
      project.name + " — Feggi Samson";
  }

  function route() {
    var hash = location.hash.slice(1);
    var project = projects[hash];

    if (project) {
      renderCaseStudy(hash);
    } else {
      if (!home || !caseStudy) return;

      var wasHidden = home.hidden;

      home.hidden = false;
      caseStudy.hidden = true;

      document.title = "Feggi Samson — Web Developer";

      var target = hash
        ? document.getElementById(hash)
        : null;

      if (target && wasHidden) {
        target.scrollIntoView({
          behavior: "auto"
        });
      }
    }
  }

  // Page transition
  var wipe = document.getElementById("wipe");
  var busy = false;

  var reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function go() {
    var hash = location.hash.slice(1);
    var isProject = !!projects[hash];

    if (
      reducedMotion.matches ||
      busy ||
      !(isProject || (caseStudy && !caseStudy.hidden))
    ) {
      route();
      updateProgress();
      return;
    }

    busy = true;

    if (wipe) {
      wipe.className = "wipe in";
    }

    setTimeout(function () {
      route();
      updateProgress();

      if (wipe) {
        wipe.className = "wipe out";
      }

      setTimeout(function () {
        if (wipe) {
          wipe.className = "wipe";
        }

        busy = false;
      }, 600);
    }, 580);
  }

  // Scroll progress bar
  var progress = document.getElementById("prog");

  function updateProgress() {
    if (!progress) return;

    var maxScroll =
      document.documentElement.scrollHeight -
      window.innerHeight;

    var value = maxScroll > 0
      ? Math.min(1, window.scrollY / maxScroll)
      : 0;

    progress.style.setProperty("--p", value);
  }

  window.addEventListener("hashchange", go);

  route();

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  window.addEventListener("resize", updateProgress);

  updateProgress();

  // Footer name animation
  var bigName = document.getElementById("bn");

  if (bigName) {
    bigName.innerHTML = bigName.textContent
      .split("")
      .map(function (character) {
        return (
          "<span>" +
          (character === " " ? "&nbsp;" : character) +
          "</span>"
        );
      })
      .join("");
  }

  // Hero heading animation
  var heroHeading = document.querySelector(".hero h1");

  if (heroHeading) {
    var wordIndex = 0;

    function splitWords(text) {
      return text
        .split(/\s+/)
        .filter(Boolean)
        .map(function (word) {
          return (
            '<span class="w">' +
              '<span style="--i:' + wordIndex++ + '">' +
                word +
              '</span>' +
            '</span>'
          );
        })
        .join(" ");
    }

    heroHeading.setAttribute(
      "aria-label",
      heroHeading.textContent.trim()
    );

    heroHeading.innerHTML = Array.prototype.map
      .call(heroHeading.childNodes, function (node) {
        var text = node.textContent;

        if (node.nodeType === 3) {
          return (
            (/^\s/.test(text) ? " " : "") +
            splitWords(text) +
            (/\s$/.test(text) ? " " : "")
          );
        }

        if (node.nodeType === 1 && node.tagName === "EM") {
          return "<em>" + splitWords(text) + "</em>";
        }

        return text;
      })
      .join("");
  }
})();
