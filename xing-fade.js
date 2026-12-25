// Shared by the portfolio router and the standalone Workflow document.
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const url = new URL(location.href);
  let curtain;

  function cover(light = false) {
    curtain = document.createElement("div");
    curtain.id = "xing-fade";
    curtain.setAttribute("aria-hidden", "true");
    curtain.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#121212;pointer-events:auto";
    if (light) curtain.style.background = "#f5f5f3";
    document.documentElement.append(curtain);
    return curtain;
  }

  function clear() {
    curtain?.remove();
    curtain = undefined;
  }

  function enter(page) {
    const layer = curtain;
    const deadline = performance.now() + 2400;
    let canvasReadyAt;
    function ready() {
      if (page === "creative") {
        const img = document.querySelector('[data-brand="xing-creative"] .shein-photo img');
        return img?.complete;
      }
      if (page === "plus") {
        const frame = document.querySelector(".gallery-stage iframe");
        const doc = frame?.contentDocument;
        if (doc?.readyState !== "complete" || !doc.querySelector("canvas")) return false;
        // The gallery fades its own textures in after mounting the canvas.
        canvasReadyAt ??= performance.now();
        return performance.now() - canvasReadyAt >= 160;
      }
      return document.querySelector("#plane section") && document.readyState === "complete";
    }
    // Allow the new canvas, decoded image and fonts to paint under full cover.
    function check() {
      if (layer !== curtain) return;
      if (performance.now() < deadline && (!ready() || document.fonts.status === "loading")) {
        requestAnimationFrame(check);
        return;
      }
      requestAnimationFrame(() => {
        if (layer !== curtain) return;
        layer.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 320, easing: "ease-out", fill: "forwards",
        }).finished.then(clear);
      });
    }
    requestAnimationFrame(check);
  }

  window.xingFade = (page, navigate) => {
    if (curtain) return;
    // Router switches keep the document. Workflow switches carry the fade
    // across one navigation, without editing saved links or history entries.
    const go = () => {
      if (typeof navigate === "function") {
        navigate();
        if (curtain) enter(page);
      } else {
        const next = new URL(navigate, location.href);
        if (curtain) next.searchParams.set("xing-fade", page);
        location.assign(next.href);
        const pending = curtain;
        if (pending) setTimeout(() => { if (curtain === pending) clear(); }, 4000);
      }
    };
    if (reduced.matches || !Element.prototype.animate) return go();
    const layer = cover(typeof navigate === "function" && document.documentElement.dataset.indexTheme === "light");
    layer.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 200, easing: "ease-in", fill: "forwards",
    }).finished.then(go);
  };

  const page = url.searchParams.get("xing-fade");
  if (["creative", "plus", "workflow"].includes(page)) {
    url.searchParams.delete("xing-fade");
    history.replaceState(history.state, "", url);
    if (!reduced.matches && Element.prototype.animate) {
      cover();
      enter(page);
    }
  }
  addEventListener("pageshow", event => { if (event.persisted) clear(); });
})();
