{
  const top = document.getElementById("top");
  const onScroll = () => top && top.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  for (const el of document.querySelectorAll(".year")) el.textContent = new Date().getFullYear();

  // Courses menu: close when clicking elsewhere or pressing Escape
  const menu = document.querySelector(".menu");
  if (menu) {
    document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
  }
}
