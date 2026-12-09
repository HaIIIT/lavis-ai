export function init() {
  const revealTargets = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let observer = null;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-revealed"));
  } else {
    observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  const cards = document.querySelectorAll(".team-card");
  cards.forEach((card) => {
    const activate = () => {
      cards.forEach((item) => {
        const isCurrent = item === card;
        item.classList.toggle("selected", isCurrent);
        const btn = item.querySelector(".team-more");
        if (btn) {
          btn.setAttribute("aria-expanded", String(isCurrent));
          const span = btn.querySelector("span");
          if (span) span.textContent = isCurrent ? "Vai trò phụ trách" : "Xem vai trò";
        }
      });
    };
    card.addEventListener("click", activate);
    card.querySelector(".team-more")?.addEventListener("click", (e) => {
      e.stopPropagation();
      activate();
    });
  });

  return () => observer?.disconnect();
}
