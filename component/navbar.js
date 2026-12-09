export function initNavbar() {
  const header = document.getElementById("site-navbar");
  const toggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  const updateScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  if (!toggle || !navLinks) return;

  const setOpen = (isOpen) => {
    navLinks.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng");
    toggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  };

  toggle.addEventListener("click", () => {
    const isOpen = !navLinks.classList.contains("open");
    setOpen(isOpen);
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}
