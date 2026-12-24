// One place for the links between the two sites and the contact address.
// Change these when the Bison domains are decided.
var BISON_LINKS = {
  group: "https://opscontrolai-landing.vercel.app",
  solutions: "https://www.opscontrolai.com",
  email: "saul.hernandezv11@gmail.com",
};

document.querySelectorAll("[data-link]").forEach(function (el) {
  var kind = el.getAttribute("data-link");
  if (kind === "email") {
    var subject = el.getAttribute("data-subject") || "Bison";
    el.href = "mailto:" + BISON_LINKS.email + "?subject=" + encodeURIComponent(subject);
  } else if (BISON_LINKS[kind]) {
    el.href = BISON_LINKS[kind];
  }
});

// Photos: load each data-img in the background and show it only once it loaded,
// so a missing photo leaves the brand gradient instead of an empty box.
document.querySelectorAll("[data-img]").forEach(function (el) {
  var src = "img/" + el.getAttribute("data-img") + ".jpg";
  var probe = new Image();
  probe.onload = function () { el.style.backgroundImage = "url('" + src + "')"; };
  probe.src = src;
});

// Technology marquee: duplicate the items so the loop is seamless.
document.querySelectorAll(".marquee-track").forEach(function (track) {
  Array.prototype.slice.call(track.children).forEach(function (item) {
    var copy = item.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.appendChild(copy);
  });
});

var currentLang = "es";

// Rotating word in the hero
(function () {
  var el = document.querySelector(".rotator");
  if (!el) return;
  var i = 0;
  function words() { return (el.getAttribute(currentLang === "en" ? "data-words-en" : "data-words") || "").split("|"); }
  function show() {
    var w = words();
    el.innerHTML = "";
    var span = document.createElement("span");
    span.textContent = w[i % w.length];
    el.appendChild(span);
  }
  show();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(function () { i++; show(); }, 2600);
  }
  window.__refreshRotator = show;
})();

// ES / EN toggle: every element with data-en swaps its text.
(function () {
  var btn = document.getElementById("lang-toggle");
  var nodes = document.querySelectorAll("[data-en]");
  nodes.forEach(function (n) { n.setAttribute("data-es", n.textContent.trim()); });
  function apply(lang) {
    currentLang = lang;
    nodes.forEach(function (n) { n.textContent = n.getAttribute(lang === "en" ? "data-en" : "data-es"); });
    document.documentElement.lang = lang;
    if (btn) btn.textContent = lang === "en" ? "ES" : "EN";
    if (window.__refreshRotator) window.__refreshRotator();
    try { localStorage.setItem("bison-lang", lang); } catch (e) {}
  }
  var saved = "es";
  try { saved = localStorage.getItem("bison-lang") || "es"; } catch (e) {}
  if (saved === "en") apply("en");
  if (btn) btn.addEventListener("click", function () { apply(currentLang === "en" ? "es" : "en"); });
})();

// Header shadow and scroll progress bar
(function () {
  var header = document.querySelector(".site-header");
  var bar = document.getElementById("progress");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 20);
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

// Reveal on scroll, with a small stagger inside each group
(function () {
  var els = document.querySelectorAll(".reveal");
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    group.querySelectorAll(".reveal").forEach(function (el, i) { el.style.setProperty("--d", (i * 0.09) + "s"); });
  });
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();

// Subtle parallax on elements with data-parallax (speed factor)
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els = document.querySelectorAll("[data-parallax]");
  if (!els.length) return;
  function tick() {
    els.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
      el.style.transform = "translate3d(0," + (r.top * -speed).toFixed(1) + "px,0)";
    });
  }
  window.addEventListener("scroll", function () { window.requestAnimationFrame(tick); }, { passive: true });
  tick();
})();
