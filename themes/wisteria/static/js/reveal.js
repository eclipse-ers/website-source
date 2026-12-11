/*
 * Scroll reveal: elements with the "reveal" class stay hidden until they
 * scroll into view, then fade/slide in (see css/reveal.css). Scrolling them
 * back out of view hides them again, so they re-animate on the way back.
 *
 * Progressive enhancement: the hidden state only applies once this script
 * adds "reveal-enabled" to <html>, so without JS (or with
 * prefers-reduced-motion) images simply display normally.
 */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Runs from <head>, so this is set before the page first paints (no flash).
  document.documentElement.classList.add('reveal-enabled');

  function init() {
    // Reveal once the element is a little way into the viewport
    // (the bottom margin delays it until it clears the bottom 10%).
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
        }
      });
    }, {
      rootMargin: '0px 0px -10% 0px'
    });

    // Hide again only when the element is completely off screen, so
    // scrolling back re-animates it without it vanishing while visible.
    var hideObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          entry.target.classList.remove('is-revealed');
        }
      });
    });

    var elements = document.querySelectorAll('.reveal');
    for (var i = 0; i < elements.length; i++) {
      revealObserver.observe(elements[i]);
      hideObserver.observe(elements[i]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
