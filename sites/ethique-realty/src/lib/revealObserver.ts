let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const kids = el.querySelectorAll<HTMLElement>("[data-stagger-item]");
        kids.forEach((kid, index) => {
          kid.style.setProperty("--d", `${Math.min(index, 8) * 60}ms`);
        });
        el.classList.add("is-in");
        observer?.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
  );
  return observer;
}

/** One observer for the page. Transform and opacity only, and only when motion is allowed. */
export function observeReveal(el: HTMLElement) {
  if (!document.documentElement.classList.contains("motion")) {
    el.classList.add("is-in");
    return () => {};
  }
  const io = getObserver();
  io.observe(el);
  return () => io.unobserve(el);
}
