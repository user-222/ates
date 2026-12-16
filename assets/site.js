{
  const top = document.getElementById("top");
  const onScroll = () => top && top.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  for (const el of document.querySelectorAll(".year")) el.textContent = new Date().getFullYear();

  // Phone menu button: opens and closes the stacked list of links
  const menuBtn = document.querySelector(".menu-btn");
  if (top && menuBtn) {
    const setOpen = open => {
      top.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
    };
    menuBtn.addEventListener("click", () => setOpen(!top.classList.contains("open")));
    document.getElementById("site-nav")?.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && top.classList.contains("open")) { setOpen(false); menuBtn.focus(); } });
    window.matchMedia("(min-width: 1021px)").addEventListener("change", e => { if (e.matches) setOpen(false); });
  }

  // Courses menu: close when clicking elsewhere or pressing Escape
  const menu = document.querySelector(".menu");
  if (menu) {
    document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
  }
}
