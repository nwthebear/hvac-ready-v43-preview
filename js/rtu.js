/* v75 Rooftop Units hub (#/rtu): course map, scenario quizzes, wiring trainer entry, video library, sources.
   Also wires RTU content into Learn, Match My Path modules, Review, XP and Credits. */
(function () {
  const A = window.App, S = A.S, esc = A.esc, V = A.views, R = window.RTU;
  if (!A || !R) return;
  const L = (en, es) => (S.lang === "es" ? es : en);
  const $ = s => document.querySelector(s);

  R.groups = [
    { id: "how", title: ["How the unit works", "Cómo funciona la unidad"], ids: ["rtu-system", "rtu-airflow", "rtu-refrig", "rtu-gas", "rtu-flame", "rtu-safeties"] },
    { id: "ctl", title: ["Controls, boards and wiring", "Controles, tarjetas y cableado"], ids: ["rtu-controls", "rtu-wiring", "rtu-econ"] },
    { id: "dx", title: ["Diagnose like a pro", "Diagnostica como profesional"], ids: ["rtu-diag", "rtu-calls-heat", "rtu-calls-cool", "rtu-calls-ctrl"] }
  ];
  R.sources = [
    ["Carrier 48TC 04–07 Installation Instructions (WeatherMaker gas/electric RTU)", "https://www.shareddocs.com/hvac/docs/1009/Public/05/48TC-16SI.pdf"],
    ["Carrier 48TC 07–16 Installation Instructions", "https://www.shareddocs.com/hvac/docs/1005/Public/05/48TC-7-16-02SI.pdf"],
    ["Honeywell JADE W7220 Economizer Module, Installation Instructions 63-2700", "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/63-2700.pdf"],
    ["Honeywell JADE W7220 wiring and troubleshooting 62-0331", "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/62-0331.pdf"],
    ["California Energy Commission: Building Energy Efficiency Standards (Title 24, economizer FDD)", "https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards"],
    ["NFPA 70E: Standard for Electrical Safety in the Workplace", "https://www.nfpa.org/codes-and-standards/nfpa-70e-standard-development/70e"],
    ["Carrier commercial product documents", "https://www.carrier.com/us/en/product-documents/"],
    ["Trane commercial HVAC", "https://www.trane.com/commercial/north-america/us/en.html"],
    ["Lennox Commercial (Prodigy controls)", "https://www.lennoxcommercial.com/"],
    ["Johnson Controls / York commercial", "https://www.york.com/commercial"],
    ["Belimo ZIP Economizer", "https://www.belimo.com/"],
    ["HVAC School (teaching style and field practice)", "https://hvacrschool.com/"]
  ];

  const doneN = ids => ids.filter(id => A.isDone("guide:" + id)).length;
  const lessonRow = id => { const g = LESSONS[id]; if (!g) return ""; const d = A.isDone("guide:" + id);
    return `<a class="list-card rtu-lesson ${d ? "done" : ""}" href="#/guide/${id}"><span class="lc-ico rtu-emoji" aria-hidden="true">${g.icon || "📘"}</span><span class="grow"><b>${esc(tx(g.title))}</b><span class="sm muted block">${g.minutes} ${L("min", "min")} · ${(g.teach.steps || []).filter(s => s.case).length ? L("service calls inside", "con llamadas de servicio") : L("how and why", "cómo y por qué")}${S.lang === "es" ? " · EN" : ""}</span></span>${d ? ico("check", 18, "ok") : ico("arrow", 18)}</a>`; };

  R.startQuiz = topic => {
    const bank = window.RTU_QUIZ || [];
    const qs = topic === "all" ? bank : bank.filter(q => q.topic === topic);
    const t = (R.quizTopics.find(x => x[0] === topic) || [0, 0, "Rooftop Units", "Unidades de techo"]);
    A.startQuiz({ key: "rtu:" + topic, title: (topic === "all" ? L("RTU service calls", "Llamadas RTU") : L(t[2], t[3])), questions: qs, take: topic === "all" ? 15 : 10, timer: false });
  };

  V.rtu = () => {
    const all = R.order, done = doneN(all), pct = Math.round(done / all.length * 100), bank = window.RTU_QUIZ || [];
    const best = k => (S.quiz["rtu:" + k] || {}).best;
    const wired = Object.keys(S.rtuWire || {}).length, chN = (R.wireChallenges || []).length;
    const extraVids = ["yorkLite", "yorkSmart", "carrierStart", "jadeBasic", "yorkEcon", "ecoBlue", "carrierNoHeat", "yorkNoHeat", "rtuWorks", "rtuTrouble"].map(k => R.videos[k]).filter(Boolean);
    return `<main class="page rtu-hub">${A.head(L("Rooftop Units", "Unidades de techo"), "#/library")}
      <section class="card rtu-hero"><div class="eyebrow">${L("Advanced · Commercial", "Avanzado · Comercial")}</div>
        <h2>${L("Packaged rooftop units, the whole system", "Unidades paquete de techo, el sistema completo")}</h2>
        <p>${L("How every piece works, why it's there, and how it ties into the rest of the unit. Then the service calls you'll actually run: no heat on lockout, rollouts, pressure switches, contactors, frozen coils, economizers, thermostat wiring mistakes.", "Cómo funciona cada pieza, por qué está ahí y cómo se conecta con el resto. Luego las llamadas de servicio reales.")}</p>
        <div class="rtu-prog"><span class="mini-bar"><span style="width:${pct}%"></span></span><b class="sm">${done}/${all.length} ${L("lessons", "lecciones")}</b></div>
        <p class="sm muted">${L("Brands covered: Carrier/Bryant/ICP, Trane/American Standard, Lennox, York/JCI, Rheem/Ruud, Daikin and the economizer makers (Honeywell JADE, Belimo ZIP). Diagrams are generic and labeled typical: always follow the unit's own IOM and wiring diagram.", "Diagramas genéricos y típicos: sigue siempre el manual y el diagrama de la unidad.")}</p>
        ${S.lang === "es" ? `<p class="sm note">Este curso está en inglés por ahora.</p>` : ""}</section>
      <a class="list-card rtu-tool" href="#/rtu/wire"><span class="lc-ico rtu-emoji" aria-hidden="true">🔌</span><span class="grow"><b>${L("Thermostat-to-board wiring trainer", "Entrenador de cableado termostato-tarjeta")}</b><span class="sm muted block">${L("Residential (furnace + AC, heat pump) and commercial (RTU, economizer, DCV, remote sensor). Land each wire, check it, then run calls and watch the equipment respond.", "Residencial y comercial: conecta, revisa y prueba llamadas.")} · ${wired}/${chN} ${L("challenges", "retos")}</span></span>${ico("arrow", 18)}</a>
      ${R.groups.map(g => `<h3 class="sec-h">${esc(L(g.title[0], g.title[1]))} <span class="muted sm">${doneN(g.ids)}/${g.ids.length}</span></h3><div class="card-list">${g.ids.map(lessonRow).join("")}</div>`).join("")}
      <h3 class="sec-h">${L("Scenario quizzes", "Quizzes de escenarios")} <span class="muted sm">${bank.length} ${L("service-call questions", "preguntas")}</span></h3>
      <section class="card"><p class="sm muted">${L("Every question is a call: a complaint, a reading, a decision. Misses go to your Review queue; passes earn XP.", "Cada pregunta es una llamada. Los errores van a Repaso; aprobar da XP.")}</p>
        <button class="btn primary big full" data-rq="all">${ico("play", 18)} ${L("Mixed service calls (15)", "Llamadas mixtas (15)")}${best("all") != null ? ` · ${best("all")}%` : ""}</button>
        <div class="rtu-qgrid">${R.quizTopics.map(([k, i, en, es]) => `<button class="btn rtu-qbtn" data-rq="${k}"><span aria-hidden="true">${i}</span> ${esc(L(en, es))}<small>${bank.filter(q => q.topic === k).length} ${L("Qs", "preg.")}${best(k) != null ? " · " + best(k) + "%" : ""}</small></button>`).join("")}</div></section>
      <h3 class="sec-h">${L("More videos", "Más videos")}</h3>
      <div class="rtu-vids">${extraVids.map(v => `<a class="rtu-vid" href="${esc(v.url)}" target="_blank" rel="noopener"><img src="img/video/${esc(v.id)}.jpg" alt="" loading="lazy" width="480" height="270"><span><b>${esc(v.title)}</b><small>${esc(v.channel)} ↗</small></span></a>`).join("")}</div>
      <h3 class="sec-h">${L("Sources", "Fuentes")}</h3>
      <section class="card"><ul class="sources sm">${R.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
        <p class="sm muted">${L("Videos belong to their creators and play from YouTube. Diagrams, lessons and questions are original HVAC Ready material, not manufacturer training.", "Los videos pertenecen a sus creadores. Diagramas, lecciones y preguntas son originales.")} <a href="#/credits">${L("All credits", "Todos los créditos")}</a></p></section>
    </main>`;
  };
  A.bind.rtu = () => { document.querySelectorAll("[data-rq]").forEach(b => b.onclick = () => R.startQuiz(b.dataset.rq)); };

  /* Learn: an "advanced / commercial" group with a hub link */
  const GG = window.GUIDE_GROUPS || (window.GUIDE_GROUPS = []);
  if (!GG.find(g => g.id === "rtu")) GG.push({ id: "rtu", title: { en: "Rooftop Units · advanced / commercial", es: "Unidades de techo · avanzado / comercial" }, track: "#/rtu", trackLabel: { en: "Open the Rooftop Units course + wiring trainer", es: "Abrir el curso de unidades de techo" }, guides: ["rtu-system", "rtu-diag", "rtu-calls-heat", "rtu-calls-cool", "rtu-calls-ctrl"] });
  Object.assign(window.CONTENT_ICON || (window.CONTENT_ICON = {}), Object.fromEntries(R.order.map(id => [id, /heat|gas|flame/.test(id) ? "flame" : /cool|refrig/.test(id) ? "cycle" : /wiring|controls|diag/.test(id) ? "bolt" : /air|econ/.test(id) ? "cycle" : "box"])));

  /* Match My Path: commercial modules link the RTU lessons */
  const ML = window.MODULE_LINKS;
  if (ML) {
    const add = (id, ...g) => { ML[id] = (ML[id] || []).concat(g.filter(x => !(ML[id] || []).some(l => l[1] === x)).map(x => ["guide", x])); };
    add("PATH-COMM-SVC-PM-01", "rtu-system", "rtu-airflow");
    add("PATH-COMM-SVC-BELTS-01", "rtu-airflow");
    add("PATH-COMM-SVC-RTU-01", "rtu-refrig", "rtu-gas", "rtu-flame", "rtu-safeties", "rtu-controls", "rtu-econ");
    add("PATH-COMM-ELEC-3PH-01", "rtu-diag");
    add("PATH-COMM-BAS-READ-01", "rtu-wiring");
    add("PATH-COMM-SVC-TROUBLE-01", "rtu-diag", "rtu-calls-heat", "rtu-calls-cool", "rtu-calls-ctrl");
    add("PATH-COMM-INS-STARTUP-01", "rtu-wiring", "rtu-econ");
    add("PATH-COMM-INS-RTU-01", "rtu-system", "rtu-wiring");
  }

  /* XP: first pass of each RTU quiz earns a boost */
  if (window.XP_RULES) XP_RULES.rtuPass = XP_RULES.rtuPass || 150;

  /* Credits: RTU sources and video creators */
  const _cr = V.credits;
  if (_cr) V.credits = (...a) => {
    const vids = Object.values(R.videos);
    const block = `<h3 class="sec-h">${L("Rooftop Units course", "Curso de unidades de techo")}</h3><section class="card"><ul class="sources sm">${R.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
      <p class="sm"><b>${L("Videos (embedded from YouTube, thumbnails © their creators)", "Videos (de YouTube, miniaturas © sus creadores)")}</b></p><ul class="sources sm">${vids.map(v => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.title)}</a> <span class="muted">· ${esc(v.channel)}</span></li>`).join("")}</ul>
      <p class="sm"><b>${L("Photo", "Foto")}</b>: <a href="https://commons.wikimedia.org/wiki/File:Control_circuit_in_household_HVAC_unit.jpg" target="_blank" rel="noopener">Control circuit in household HVAC unit</a> · Idahoprogrammer · CC BY-SA 4.0 (${L("resized", "redimensionada")})</p>
      <p class="sm muted">${L("RTU diagrams and the wiring trainer are original HVAC Ready drawings: generic, labeled typical, not copies of any manufacturer's artwork.", "Diagramas y entrenador originales de HVAC Ready.")}</p></section>`;
    return _cr(...a).replace(/<\/main>\s*$/, block + "</main>");
  };
})();
