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
    }));
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) e.target.classList.add("is-in");
    }, { threshold: 0.12 });
    document.querySelectorAll(".about, .places, .maptease, .stories, .story, .pass, .sheet").forEach((el) => {
      el.classList.add("rise");
      io.observe(el);
    });
  }
})();
