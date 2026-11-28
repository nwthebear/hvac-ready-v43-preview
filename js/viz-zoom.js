/* v74: tap-to-zoom for lesson diagrams (.teach-viz) and photos ([data-zoom]).
   Opens a full-screen viewer that respects safe areas; −/+ buttons and double-tap zoom, drag to pan. */
(function () {
  const A = window.App;
  const es = () => !!(A && A.S && A.S.lang === "es");
  let ov = null, z = 1;
  function setZ(n) {
    z = Math.max(1, Math.min(4, n));
    if (!ov) return;
    const stage = ov.querySelector(".vz-stage"), inner = ov.querySelector(".vz-inner");
    const cx = (stage.scrollLeft + stage.clientWidth / 2) / (inner.offsetWidth || 1);
    const cy = (stage.scrollTop + stage.clientHeight / 2) / (inner.offsetHeight || 1);
    inner.style.width = (z * 100) + "%";
    ov.querySelector(".vz-pct").textContent = Math.round(z * 100) + "%";
    requestAnimationFrame(() => { stage.scrollLeft = cx * inner.offsetWidth - stage.clientWidth / 2; stage.scrollTop = cy * inner.offsetHeight - stage.clientHeight / 2; });
  }
  function close() {
    if (!ov) return;
    ov.remove(); ov = null; document.body.classList.remove("vz-open");
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) { if (e.key === "Escape") close(); if (e.key === "+" || e.key === "=") setZ(z + .5); if (e.key === "-") setZ(z - .5); }
  function open(src) {
    close();
    const title = (src.querySelector("svg") && src.querySelector("svg").getAttribute("aria-label")) || (src.querySelector("img") && src.querySelector("img").alt) || "";
    ov = document.createElement("div");
    ov.className = "vz-ov";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", title);
    const content = src.querySelector("svg") ? src.querySelector("svg").outerHTML : (src.querySelector("img") ? `<img src="${src.querySelector("img").getAttribute("src")}" alt="">` : "");
    const credit = src.querySelector(".credit") ? `<p class="vz-credit">${src.querySelector(".credit").textContent}</p>` : "";
    ov.innerHTML = `<div class="vz-top"><b class="vz-title"></b><button type="button" class="vz-x" aria-label="${es() ? "Cerrar" : "Close"}">×</button></div>
      <div class="vz-stage"><div class="vz-inner">${content}</div></div>${credit}
      <div class="vz-bar"><button type="button" class="vz-out" aria-label="${es() ? "Alejar" : "Zoom out"}">−</button><span class="vz-pct">100%</span><button type="button" class="vz-in" aria-label="${es() ? "Acercar" : "Zoom in"}">+</button><button type="button" class="vz-fit">${es() ? "Ajustar" : "Fit"}</button></div>`;
    ov.querySelector(".vz-title").textContent = title;
    document.body.appendChild(ov);
    document.body.classList.add("vz-open");
    z = 1;
    ov.querySelector(".vz-x").onclick = close;
    ov.querySelector(".vz-in").onclick = () => setZ(z + .5);
    ov.querySelector(".vz-out").onclick = () => setZ(z - .5);
    ov.querySelector(".vz-fit").onclick = () => setZ(1);
    const stage = ov.querySelector(".vz-stage");
    let last = 0, drag = null;
    stage.addEventListener("click", e => { const now = Date.now(); if (now - last < 320) { setZ(z > 1 ? 1 : 2.5); last = 0; } else last = now; });
    stage.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || z === 1) return; drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener("pointermove", e => { if (!drag) return; stage.scrollLeft = drag.l - (e.clientX - drag.x); stage.scrollTop = drag.t - (e.clientY - drag.y); });
    stage.addEventListener("pointerup", () => { drag = null; });
    document.addEventListener("keydown", onKey);
    try { window.Sound && Sound.sfx && Sound.sfx("click"); } catch (e) {}
  }
  document.addEventListener("click", e => {
    if (ov && ov.contains(e.target)) return;
    const el = e.target.closest && e.target.closest(".teach-viz, [data-zoom]");
    if (!el || e.target.closest("a, button")) return;
    e.preventDefault();
    open(el);
  });
  window.addEventListener("hashchange", close);
  if (A) A.vizZoomClose = close;
})();
