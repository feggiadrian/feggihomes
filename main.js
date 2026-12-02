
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

  var reducedMotion = matchMedia(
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
  var interval = null;

  function finish() {
    if (done) return;

    done = true;

    if (interval) {
      clearInterval(interval);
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

  function updateMilestones() {
    goal = 20 + (fontsOk ? 40 : 0) + (loadOk ? 40 : 0);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      fontsOk = true;
      updateMilestones();
    });
  } else {
    fontsOk = true;
  }

  if (document.readyState === "complete") {
    loadOk = true;
  } else {
    window.addEventListener("load", function () {
      loadOk = true;
      updateMilestones();
    });
  }

  updateMilestones();

  if (reducedMotion) {
    finish();
    return;
  }

  interval = setInterval(function () {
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
   BLACK AND WHITE THEME TOGGLE
========================================================= */
(function () {
  var html = document.documentElement;

  // IMPORTANT: Updated from "theme" to "themeToggle"
  var button = document.getElementById("themeToggle");

  var savedTheme = null;

  try {
    savedTheme = localStorage.getItem("theme");
  } catch (error) {}

  // Use saved theme if available; otherwise light mode
  if (savedTheme === "dark" || savedTheme === "light") {
    html.setAttribute("data-theme", savedTheme);
  } else {
    html.setAttribute("data-theme", "light");
  }

  function isDark() {
    return html.getAttribute("data-theme") === "dark";
  }

  function updateThemeLabel() {
    if (!button) return;

    var label = isDark()
      ? "Switch to light mode"
      : "Switch to dark mode";

    // Do not use textContent here.
    // It would remove the sun and moon SVG icons.
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  updateThemeLabel();

  // If the button is missing, stop safely
  if (!button) {
    console.warn("Theme button #themeToggle was not found.");
    return;
  }

  button.addEventListener("click", function () {
    var newTheme = isDark() ? "light" : "dark";

    html.setAttribute("data-theme", newTheme);

    updateThemeLabel();

    try {
      localStorage.setItem("theme", newTheme);
    } catch (error) {}
  });
})();


/* =========================================================
   SCROLL REVEAL AND RIPPLE EFFECT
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
    var target = event.target;

    if (!target || !target.closest) {
      return;
    }

    var element = target.closest(".btn, .card, .tbtn");

    if (!element) {
      return;
    }

    var rect = element.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);

    var ripple = document.createElement("span");

    ripple.className = "rip";

    ripple.style.cssText =
      "width:" + size + "px;" +
      "height:" + size + "px;" +
      "left:" + (event.clientX - rect.left - size / 2) + "px;" +
      "top:" + (event.clientY - rect.top - size / 2) + "px;";

    element.appendChild(ripple);

    setTimeout(function () {
      ripple.remove();
    }, 700);
  });
})();


/* =========================================================
   PROJECT MOCKUP DESIGNS
   Monochrome: black, white, and gray only
========================================================= */
(function () {
  var scale = "calc(var(--s,1)*";

  var mockups = {
    sika:
      '<div class="bk">' +
        '<i style="height:' + scale + '90px);background:currentColor"></i>' +
        '<i style="height:' + scale + '120px);background:var(--muted)"></i>' +
        '<i style="height:' + scale + '100px);background:currentColor"></i>' +
        '<i style="height:' + scale + '110px);background:var(--muted)"></i>' +
      '</div>' +
      '<b></b>' +
      '<b style="width:60%"></b>',

    gatz:
      '<div class="br">' +
        '<s></s>' +
        '<s></s>' +
        '<s></s>' +
      '</div>' +
      '<b style="height:' + scale + '22px);width:70%"></b>' +
      '<b style="width:90%"></b>' +
      '<b style="width:50%"></b>' +
      '<em></em>',

    learn:
      '<b style="width:45%"></b>' +
      '<div class="pg"><u></u></div>' +
      '<div class="tl">' +
        '<i></i>' +
        '<i></i>' +
        '<i></i>' +
        '<i></i>' +
      '</div>'
  };


  /* =========================================================
     PROJECT CASE STUDY CONTENT
  ========================================================= */
  var projects = {
    "sika-book": {
      n: "Sika Book",
      t: "Mobile app",
      m: "sika",

      i: "A reading app I built to make finding, saving and finishing books simple.",

      a: "Readers lose track of what to read next, and many book apps bury the text under busy screens.",

      b: "I planned the app structure and components first, then built the screens in React with fast search, a saved-books shelf and a clean, distraction-free reading view.",

      c: "A working app where finding a book takes a few taps and the reader keeps the text front and center."
    },

    "gatzweb": {
      n: "Gatzweb",
      t: "Website",
      m: "gatz",

      i: "A fast, responsive business website built to turn visitors into inquiries.",

      a: "Visitors could not tell what the business offered or how to get in touch within the first few seconds.",

      b: "I rebuilt the page structure around one goal, getting an inquiry, then coded a responsive layout with semantic HTML, clean CSS and a single clear call to action.",

      c: "A fast, mobile-friendly site that guides first-time visitors from landing to contact."
    },

    "learning-app": {
      n: "Learning App",
      t: "Mobile app",
      m: "learn",

      i: "A learning app with bite-size lessons, visible progress and gentle nudges that bring learners back.",

      a: "Learners start strong, then drift away because lessons feel long and progress is hard to see.",

      b: "I broke lessons into short steps, built a progress view that shows how far they have come, and added gentle reminders to bring them back.",

      c: "A working app that makes daily learning feel quick and rewarding."
    }
  };


  /* =========================================================
     INITIALIZE PROJECT ELEMENTS
  ========================================================= */
  var projectKeys = Object.keys(projects);

  var home = document.getElementById("top");
  var caseStudy = document.getElementById("case");

  // Scrolling technology marquee
  var marquee = document.getElementById("mqi");

  if (marquee) {
    var technologies = [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Git",
      "Responsive design",
      "APIs"
    ];

    var marqueeContent = "";

    for (var loop = 0; loop < 2; loop++) {
      technologies.forEach(function (technology) {
        marqueeContent += "<span>" + technology + "</span>";
      });
    }

    marquee.innerHTML = marqueeContent;
  }

  // Project card mockups
  document.querySelectorAll("[data-m]").forEach(function (element) {
    var type = element.dataset.m;

    if (mockups[type]) {
      element.innerHTML = mockups[type];
    }
  });

  // Card mouse-follow effect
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


  /* =========================================================
     CASE STUDY ROUTING
  ========================================================= */
  function route() {
    if (!home || !caseStudy) {
      return;
    }

    var hash = location.hash.slice(1);
    var project = projects[hash];

    if (project) {
      var nextKey =
        projectKeys[
          (projectKeys.indexOf(hash) + 1) % projectKeys.length
        ];

      caseStudy.innerHTML =
        '<div class="wrap">' +

          '<a class="back" href="#work">← All projects</a>' +

          '<h1>' + project.n + '</h1>' +

          '<p class="lead">' + project.i + '</p>' +

          '<ul class="facts">' +
            '<li><span>Role</span>Web Developer</li>' +
            '<li><span>Type</span>' + project.t + '</li>' +
            '<li><span>Tools</span>React, JavaScript, Tailwind CSS</li>' +
          '</ul>' +

          '<div class="mk big"></div>' +

          '<div class="do">' +

            '<div>' +
              '<h3>The problem</h3>' +
              '<p>' + project.a + '</p>' +
            '</div>' +

            '<div>' +
              '<h3>My approach</h3>' +
              '<p>' + project.b + '</p>' +
            '</div>' +

            '<div>' +
              '<h3>The result</h3>' +
              '<p>' + project.c + '</p>' +
            '</div>' +

          '</div>' +

          '<a class="next" href="#' + nextKey + '">' +
            '<small>Next project</small>' +
            projects[nextKey].n + ' ↗' +
          '</a>' +

        '</div>';

      var bigMockup = caseStudy.querySelector(".mk");

      if (bigMockup && mockups[project.m]) {
        bigMockup.innerHTML = mockups[project.m];
      }

      home.hidden = true;
      caseStudy.hidden = false;

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

      document.title = project.n + " — Feggi Samson";

    } else {
      var wasHidden = home.hidden;

      home.hidden = false;
      caseStudy.hidden = true;

      document.title = "Feggi Samson — Web Developer";

      var target = hash ? document.getElementById(hash) : null;

      if (target && wasHidden) {
        target.scrollIntoView({
          behavior: "instant"
        });
      }
    }
  }


  /* =========================================================
     PAGE TRANSITION
  ========================================================= */
  var wipe = document.getElementById("wipe");
  var busy = false;

  var reducedMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function go() {
    var hash = location.hash.slice(1);
    var isProject = !!projects[hash];

    if (
      reducedMotion.matches ||
      busy ||
      !wipe ||
      !caseStudy ||
      !(isProject || !caseStudy.hidden)
    ) {
      route();
      updateProgress();
      return;
    }

    busy = true;

    wipe.className = "wipe in";

    setTimeout(function () {
      route();
      updateProgress();

      wipe.className = "wipe out";

      setTimeout(function () {
        wipe.className = "wipe";
        busy = false;
      }, 600);

    }, 580);
  }


  /* =========================================================
     SCROLL PROGRESS BAR
  ========================================================= */
  var progress = document.getElementById("prog");

  function updateProgress() {
    if (!progress) {
      return;
    }

    var maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    var value =
      maxScroll > 0
        ? Math.min(1, window.scrollY / maxScroll)
        : 0;

    progress.style.setProperty("--p", value);
  }


  /* =========================================================
     INITIAL PAGE SETUP
  ========================================================= */
  window.addEventListener("hashchange", go);

  route();

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  window.addEventListener("resize", updateProgress);

  updateProgress();


  /* =========================================================
     FOOTER BIG NAME ANIMATION
  ========================================================= */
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


  /* =========================================================
     HERO HEADING ANIMATION
  ========================================================= */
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

    heroHeading.innerHTML = Array.prototype.map.call(
      heroHeading.childNodes,
      function (node) {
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
      }
    ).join("");
  }

})();
