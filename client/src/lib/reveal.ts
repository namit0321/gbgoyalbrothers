// Fades sections in as they scroll into view. Elements opt in with a
// data-reveal attribute; the CSS only hides them once this has run, so the
// page still shows in full without scripts.
export function startReveal() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");

  const seen = new WeakSet<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  const watch = (root: ParentNode) => {
    root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      io.observe(el);
    });
  };

  watch(document);
  // Pages change without a reload, so keep watching for new sections
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      watch(document);
    });
  }).observe(document.body, {
    childList: true,
    subtree: true,
  });
}
