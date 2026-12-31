// Measure the real content after name changes, card reveals, rotation and folding.
// Never lock scrolling. Large text, keyboard input and unusually long lists take priority.
(() => {
  "use strict";
  const app = document.getElementById("boiApp");
  const chooser = document.getElementById("boiPlayChooser");
  const view = window.visualViewport;
  let frame, current, previous;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(fit);
  }
  const sizes = window.ResizeObserver && new ResizeObserver(() => {
    if (current && previous !== dimensions(current)) schedule();
  });
  function dimensions(node) {
    return [node.offsetWidth,node.offsetHeight,innerWidth,innerHeight].join("/");
  }
  function fit() {
    frame = 0;
    if (view && Math.abs(view.scale - 1) > .02) return;
    const next = chooser && !chooser.hidden ? chooser : app.querySelector(".screen.active");
    if (next !== current) {
      sizes?.disconnect();
      if (current) { delete current.dataset.fit; current.style.removeProperty("zoom"); }
      current = next;
      if (current) sizes?.observe(current);
    }
    if (!current || current.id === "tv") return;
    const el = current;
    const editing = document.activeElement?.matches("input,textarea,[contenteditable=true]");
    if (editing && previous) return;
    const css = getComputedStyle(document.body);
    const h = Math.floor(Math.min(innerHeight,view?.height || innerHeight));
    const room = h - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom) - 6;
    if (room < 100) return;
    document.documentElement.style.setProperty("--available",room+"px");
    el.dataset.measuring = "";
    el.style.removeProperty("zoom");
    delete el.dataset.fit;
    const fits = () => el.getBoundingClientRect().height <= room + .5;
    if (!fits()) {
      el.dataset.fit = "compact";
      if (!fits()) el.dataset.fit = "tight";
      // A small final adjustment is preferable to tiny buttons or clipped text.
      if (!fits() && CSS.supports("zoom","0.95") &&
          !Array.from(el.querySelectorAll("input")).some(field => field.offsetHeight) &&
          parseFloat(getComputedStyle(document.documentElement).fontSize) <= 16) {
        for (const scale of [.96,.92,.88,.84]) {
          el.style.zoom = String(scale);
          if (fits()) break;
        }
        if (!fits()) el.style.removeProperty("zoom");
      }
    }
    previous = dimensions(el);
    delete el.dataset.measuring;
  }
  new MutationObserver(records => {
    // The timer bars and swipe gestures update inline styles every frame.
    if (records.some(r => {
      if (r.type === "childList") return !r.target.closest?.('[role="timer"],#timerDisplay,#kClock,#swipeTimerDisplay');
      if (r.attributeName !== "style") return true;
      if (r.target === document.body) {
        const space = /--coach-space:\s*([^;]+)/;
        return space.exec(r.oldValue)?.[1] !== space.exec(r.target.style.cssText)?.[1];
      }
      return r.target !== current && /display\s*:/.test((r.oldValue||"")+";"+r.target.style.cssText);
    })) schedule();
  }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeOldValue:true,
    attributeFilter:["hidden","class","open","data-stage","data-phase","style"]});
  for (const target of [window,view].filter(Boolean)) target.addEventListener("resize",schedule);
  window.addEventListener("pageshow",schedule);
  document.addEventListener("focusout",schedule);
  document.addEventListener("load",schedule,true);
  document.fonts?.ready.then(schedule);
  schedule();
})();
