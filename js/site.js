(() => {
  const menu = document.querySelector("[data-menu]");
  const drawer = document.querySelector("[data-drawer]");
  const closeBtn = document.querySelector("[data-drawer-close]");
  if (menu && drawer) {
    const toggle = () => {
      const open = drawer.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
    };
    menu.addEventListener("click", toggle);
    closeBtn?.addEventListener("click", toggle);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      drawer.classList.remove("is-open");
      menu.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    }));
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  const photo = document.querySelector(".hero__photo");
  if (photo) {
    const photoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting));
    }, { threshold: 0.05 });
    photoObserver.observe(photo);
  }

  const targets = [
    [".about", "0ms"],
    [".maptease", "0ms"],
    [".stories > header", "0ms"],
    [".story", "0ms"],
    [".pass", "0ms"]
  ];
  targets.forEach(([selector, delay]) => document.querySelectorAll(selector).forEach((el) => {
    el.dataset.reveal = "";
    el.style.setProperty("--delay", delay);
  }));
  document.querySelectorAll(".story__media").forEach((el) => { el.dataset.revealImage = ""; });
  document.querySelectorAll(".pass > img").forEach((el) => { el.dataset.revealImage = ""; });
  document.documentElement.classList.add("motion-ready");

  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });
  document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
})();
