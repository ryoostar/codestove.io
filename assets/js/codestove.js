/* CodeStove script: masthead shadow once the page is scrolled.
   All motion (stove lighting up, process line) is CSS in _codestove.scss. */
(function () {
  "use strict";

  /* ---------- Masthead: add shadow after scrolling ---------- */
  var masthead = document.querySelector(".masthead");
  if (masthead) {
    var onScroll = function () {
      masthead.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
