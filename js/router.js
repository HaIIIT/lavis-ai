import { loadHTML, loadPageStyle, runPageScript } from "./loader.js";

const routes = {
  "/": "product",
  "/trang-chu": "product",
  "/san-pham": "product",
  "/giai-phap": "product",
  "/cong-nghe": "product",
  "/lien-he": "product",
  "/gioi-thieu": "about",
  "/chinh-sach-bao-mat": "privacy",
  "/dieu-khoan": "terms",
};

const pageConfig = {
  product: {
    html: "/html/product.html",
    css: "/css/product.css",
    js: "/js/product.js",
    title: "LAVIS AI — Giải pháp công nghệ xanh trong canh tác xà lách thủy canh",
  },
  about: {
    html: "/html/about.html",
    css: "/css/about.css",
    js: "/js/about.js",
    title: "Về LAVIS AI — Lettuce AI Vision System",
  },
  privacy: {
    html: "/html/privacy.html",
    css: "/css/legal.css",
    js: "/js/legal.js",
    title: "Chính sách bảo mật — LAVIS AI",
  },
  terms: {
    html: "/html/terms.html",
    css: "/css/legal.css",
    js: "/js/legal.js",
    title: "Điều khoản website — LAVIS AI",
  },
  notFound: {
    html: "/html/not-found.html",
    css: "/css/legal.css",
    js: "/js/legal.js",
    title: "Không tìm thấy trang — LAVIS AI",
  },
};

const pathToNavTarget = {
  "/": "home",
  "/trang-chu": "home",
  "/giai-phap": "solutions",
  "/san-pham": "san-pham",
  "/cong-nghe": "cong-nghe",
  "/gioi-thieu": "about",
  "/lien-he": "lien-he",
};

export function getRouteKey(pathname) {
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return routes[cleanPath] || "notFound";
}

function updateActiveNav(pathname, activeKey) {
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const target = pathToNavTarget[cleanPath] || (activeKey === "about" ? "about" : "");

  document.querySelectorAll("[data-nav-target]").forEach((el) => {
    el.classList.toggle("active", Boolean(target) && el.dataset.navTarget === target);
  });
}

function resolveHashForPath(pathname, hash) {
  if (hash) return hash;
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (cleanPath === "/lien-he") return "#lien-he";
  if (cleanPath === "/cong-nghe") return "#cong-nghe";
  if (cleanPath === "/giai-phap") return "#solutions";
  if (cleanPath === "/san-pham") return "#san-pham";
  return "";
}

function handleHashScroll(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const target = document.querySelector(hash);
  if (target) target.scrollIntoView({ behavior: "smooth" });
}

export async function renderRoute(
  pathname = window.location.pathname,
  hash = window.location.hash,
) {
  const key = getRouteKey(pathname);
  const cfg = pageConfig[key];
  const resolvedHash = resolveHashForPath(pathname, hash);

  document.title = cfg.title;
  loadPageStyle(cfg.css);

  try {
    await loadHTML("#app", cfg.html);
    await runPageScript(cfg.js);
    updateActiveNav(pathname, key);

    if (window.lucide) window.lucide.createIcons();

    requestAnimationFrame(() => handleHashScroll(resolvedHash));
  } catch (err) {
    const app = document.getElementById("app");
    if (app) {
      app.innerHTML = `
        <div class="container">
          <div class="error-box">
            <strong>Không thể tải trang.</strong>
            Vui lòng chạy dự án qua Live Server hoặc local web server.
          </div>
        </div>`;
    }
    console.error(err);
  }
}

export function navigateTo(url) {
  const targetUrl = new URL(url, window.location.origin);
  const currentKey = getRouteKey(window.location.pathname);
  const nextKey = getRouteKey(targetUrl.pathname);

  if (targetUrl.pathname !== window.location.pathname) {
    window.history.pushState(
      {},
      "",
      targetUrl.pathname + targetUrl.search + targetUrl.hash,
    );

    if (currentKey === nextKey && nextKey === "product") {
      updateActiveNav(targetUrl.pathname, nextKey);
      const resolvedHash = resolveHashForPath(targetUrl.pathname, targetUrl.hash);
      handleHashScroll(resolvedHash);
    } else {
      renderRoute(targetUrl.pathname, targetUrl.hash);
    }
  } else if (targetUrl.hash) {
    window.history.pushState(
      {},
      "",
      targetUrl.pathname + targetUrl.search + targetUrl.hash,
    );
    handleHashScroll(targetUrl.hash);
  } else {
    window.history.pushState({}, "", targetUrl.pathname);
    const resolvedHash = resolveHashForPath(targetUrl.pathname, "");
    handleHashScroll(resolvedHash);
  }
}

export function initRouter() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-link]");
    if (!link) return;

    e.preventDefault();
    navigateTo(link.getAttribute("href"));
  });

  window.addEventListener("popstate", () => {
    renderRoute(window.location.pathname, window.location.hash);
  });

  renderRoute(window.location.pathname, window.location.hash);
}
