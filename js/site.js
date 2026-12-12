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

  const name = document.querySelector("[data-wordmark]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (name && !reduce) {
    const onScroll = () => {
      const y = Math.min(window.scrollY / window.innerHeight, 1);
      name.style.transform = `scale(${1 - y * 0.06})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (!reduce) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) e.target.classList.add("is-in");
    }, { threshold: 0.16 });
    document.querySelectorAll(".about, .gallery, .sheet, .stories, .cta, .visit, .story, .about__mosaic").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }
})();
