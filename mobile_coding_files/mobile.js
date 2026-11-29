(function () {
  "use strict";

  const mobile = window.matchMedia("(max-width: 740px)");
  const panels = {
    notes: document.getElementById("notes-panel"),
    terminal: document.getElementById("terminal-panel")
  };
  const toggles = [...document.querySelectorAll("[data-drawer-toggle]")];
  const scrim = document.querySelector(".drawer-scrim");
  const phone = document.querySelector(".phone-column");
  let openName = null;

  function syncLabels() {
    const chinese = document.documentElement.lang === "zh-CN";
    const names = chinese
      ? { notes: ["打开调查笔记", "笔记", "关闭调查笔记"], terminal: ["打开调查终端", "终端", "关闭调查终端"] }
      : { notes: ["Open investigation notes", "NOTES", "Close investigation notes"], terminal: ["Open investigation terminal", "CASE", "Close investigation terminal"] };
    for (const toggle of toggles) {
      const name = toggle.dataset.drawerToggle;
      toggle.setAttribute("aria-label", names[name][0]);
      toggle.querySelector("small").textContent = names[name][1];
      panels[name].querySelector(".drawer-close").setAttribute("aria-label", names[name][2]);
    }
  }

  function setOpen(name, focus = true) {
    const previous = openName;
    openName = mobile.matches ? name : null;
    for (const [key, panel] of Object.entries(panels)) {
      const shown = !mobile.matches || openName === key;
      panel.classList.toggle("is-open", mobile.matches && openName === key);
      panel.inert = !shown;
      if (mobile.matches) panel.setAttribute("aria-hidden", String(!shown));
      else panel.removeAttribute("aria-hidden");
    }
    for (const toggle of toggles) {
      toggle.setAttribute("aria-expanded", String(mobile.matches && openName === toggle.dataset.drawerToggle));
    }
    scrim.hidden = !mobile.matches || !openName;
    phone.inert = mobile.matches && !!openName;
    document.body.classList.toggle("drawer-open", mobile.matches && !!openName);
    if (!focus || !mobile.matches) return;
    if (openName === "terminal") {
      const target = panels.terminal.querySelector(".terminal-answer input") || panels.terminal.querySelector(".drawer-close");
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    } else if (openName) {
      panels[openName].querySelector(".drawer-close").focus({ preventScroll: true });
    } else {
      document.querySelector('[data-drawer-toggle="' + previous + '"]')?.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", event => {
    const toggle = event.target.closest("[data-drawer-toggle]");
    if (toggle && mobile.matches) {
      setOpen(openName === toggle.dataset.drawerToggle ? null : toggle.dataset.drawerToggle);
      return;
    }
    if (event.target.closest("[data-drawer-close]") && mobile.matches && openName) {
      setOpen(null);
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mobile.matches && openName && !document.querySelector("#modal-root .modal-backdrop")) {
      event.preventDefault();
      event.stopImmediatePropagation();
      setOpen(null);
    }
  }, true);

  document.addEventListener("submit", event => {
    if (event.target.matches('form[data-form="ssh"]') && mobile.matches) {
      requestAnimationFrame(() => {
        if (document.getElementById("ssh-gate").hidden) setOpen("terminal");
      });
    }
    if (mobile.matches && event.target.matches(".terminal-answer") && openName === "terminal") {
      requestAnimationFrame(() => {
        panels.terminal.querySelector(".terminal-answer input")?.scrollIntoView({ block: "center" });
      });
    }
  });

  mobile.addEventListener("change", () => setOpen(null, false));
  new MutationObserver(syncLabels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  syncLabels();
  setOpen(null, false);
})();
