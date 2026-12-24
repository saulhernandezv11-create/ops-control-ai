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

// ES / EN toggle: every element with data-en swaps its text.
(function () {
  var btn = document.getElementById("lang-toggle");
  var nodes = document.querySelectorAll("[data-en]");
  nodes.forEach(function (n) { n.setAttribute("data-es", n.textContent.trim()); });
  function apply(lang) {
    nodes.forEach(function (n) { n.textContent = n.getAttribute(lang === "en" ? "data-en" : "data-es"); });
    document.documentElement.lang = lang;
    if (btn) btn.textContent = lang === "en" ? "ES" : "EN";
    try { localStorage.setItem("bison-lang", lang); } catch (e) {}
  }
  var saved = "es";
  try { saved = localStorage.getItem("bison-lang") || "es"; } catch (e) {}
  if (saved === "en") apply("en");
  if (btn) btn.addEventListener("click", function () { apply(document.documentElement.lang === "en" ? "es" : "en"); });
})();

// Fade-in on scroll
(function () {
  var els = document.querySelectorAll(".fade");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();
