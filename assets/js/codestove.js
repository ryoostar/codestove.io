/* CodeStove motion scripts
   - Masthead shadow once the page is scrolled
   - Hero rolling keyword: one full turn, then it settles on the first item
   Everything else (photo reveal, process line) is CSS in _codestove.scss.
   Respects prefers-reduced-motion. */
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

  /* ---------- Hero rolling keyword ---------- */
  var track = document.querySelector(".cs-roll__track");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!track || reduceMotion) return;

  var count = track.children.length;
  if (count < 2) return;

  // Clone the first item to the end so the last step lands on it again.
  track.appendChild(track.children[0].cloneNode(true));

  var INTERVAL = 2200; // ms between keywords
  var index = 0;

  var timer = window.setInterval(function () {
    index += 1;
    // Percentages of the track's own height stay correct when the viewport resizes.
    track.style.transform = "translateY(-" + (index * 100) / (count + 1) + "%)";
    if (index === count) window.clearInterval(timer);
  }, INTERVAL);
})();
