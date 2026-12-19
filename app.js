// Wonder Atlas — client-side search + filters: discovery path (buttons),
// category (select), function tag (select) and free-text search.
// No dependencies, no tracking.
(function () {
  "use strict";
  var input = document.getElementById("search-input");
  var form = document.getElementById("search-form");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var categorySelect = document.getElementById("category-select");
  var functionSelect = document.getElementById("function-select");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".tag-chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var sections = Array.prototype.slice.call(document.querySelectorAll(".category"));
  var count = document.getElementById("result-count");
  var noResults = document.getElementById("no-results");
  var activePath = "all";

  function apply() {
    var q = (input.value || "").trim().toLowerCase();
    var activeCategory = categorySelect ? categorySelect.value : "all";
    var activeFunction = functionSelect ? functionSelect.value : "all";
    var visible = 0;
    cards.forEach(function (card) {
      var matchesPath = activePath === "all" || card.getAttribute("data-path") === activePath;
      var matchesCategory = activeCategory === "all" || card.getAttribute("data-category") === activeCategory;
      var functions = (card.getAttribute("data-functions") || "").split(" ");
      var matchesFunction = activeFunction === "all" || functions.indexOf(activeFunction) !== -1;
      var matchesSearch = !q || (card.getAttribute("data-search") || "").indexOf(q) !== -1 ||
        card.textContent.toLowerCase().indexOf(q) !== -1;
      var show = matchesPath && matchesCategory && matchesFunction && matchesSearch;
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
      activePath = btn.getAttribute("data-filter");
      apply();
    });
  });
  if (categorySelect) {
    categorySelect.addEventListener("change", apply);
  }
  if (functionSelect) {
    functionSelect.addEventListener("change", apply);
  }
  // Clicking a function chip on a card filters the whole catalogue by that function.
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      if (functionSelect) {
        functionSelect.value = chip.getAttribute("data-function");
      }
      apply();
      var panel = document.getElementById("search-h");
      if (panel) { panel.scrollIntoView(); }
    });
  });
  apply();
})();

// Wonder Atlas World scroll surprises: guides peek in as you scroll.
(function(){
  "use strict";
  document.documentElement.classList.add("js");
  var els=document.querySelectorAll(".guide-peek,.category,.card");
  els.forEach(function(e){e.classList.add("reveal")});
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){
    els.forEach(function(e){e.classList.add("in")});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}})},{threshold:.08});
  els.forEach(function(e){io.observe(e)});
})();
