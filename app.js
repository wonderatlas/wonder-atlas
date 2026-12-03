// Wonder Atlas — client-side search + category filter. No dependencies, no tracking.
(function () {
  "use strict";
  var input = document.getElementById("search-input");
  var form = document.getElementById("search-form");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var sections = Array.prototype.slice.call(document.querySelectorAll(".category"));
  var count = document.getElementById("result-count");
  var noResults = document.getElementById("no-results");
  var activeCategory = "all";

  function apply() {
    var q = (input.value || "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var matchesCategory = activeCategory === "all" || card.getAttribute("data-category") === activeCategory;
      var matchesSearch = !q || (card.getAttribute("data-search") || "").indexOf(q) !== -1 ||
        card.textContent.toLowerCase().indexOf(q) !== -1;
      var show = matchesCategory && matchesSearch;
      card.hidden = !show;
      if (show) visible++;
    });
    sections.forEach(function (section) {
      var anyVisible = Array.prototype.some.call(section.querySelectorAll(".card"), function (c) { return !c.hidden; });
      section.hidden = !anyVisible;
    });
    count.textContent = visible === cards.length
      ? "Showing all " + cards.length + " solutions."
      : "Showing " + visible + " of " + cards.length + " solutions.";
    noResults.hidden = visible !== 0;
  }

  if (form) {
    form.addEventListener("submit", function (e) { e.preventDefault(); apply(); });
  }
  if (input) {
    input.addEventListener("input", apply);
  }
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      activeCategory = btn.getAttribute("data-filter");
      apply();
    });
  });
  apply();
})();
