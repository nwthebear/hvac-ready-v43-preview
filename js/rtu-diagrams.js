/* v74 Rooftop Units: generic, labeled "typical" teaching diagrams (SVG). Not copies of any brand's artwork.
   Registered on window.TeachViz so lesson steps can use { visual: "rtuCutaway" } and get tap-to-zoom. */
(function () {
  const V = window.TeachViz = window.TeachViz || {};
  const reduced = () => !!(window.App && App.reduced && App.reduced());
  const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const css = (extra) => `<style>
    .rt { font-family: ${FONT}; }
    .rt-t { fill: #E9E1CF; font-size: 24px; font-weight: 800; }
    .rt-s { fill: #9E9585; font-size: 17px; font-style: italic; }
    .rt-h { fill: #FF9442; font-size: 21px; font-weight: 800; }
    .rt-l { fill: #E9E1CF; font-size: 19px; font-weight: 700; }
    .rt-p { fill: #C9BBA4; font-size: 18px; }
    .rt-m { fill: #C9BBA4; font-size: 16px; }
    .rt-mono { fill: #E9E1CF; font-size: 18px; font-weight: 800; font-family: ui-monospace, Menlo, monospace; }
    .rt-num { fill: #141517; font-size: 17px; font-weight: 900; }
    ${extra || ""}
  </style>`;
  const head = (w, h, title, sub, extraCss) => `<svg class="rt" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${css(extraCss)}
    <defs>
      <marker id="rtArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E9E1CF"/></marker>
      <marker id="rtArrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6FB7E8"/></marker>
      <marker id="rtArrO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#FF9442"/></marker>
      <marker id="rtArrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8DB255"/></marker>
    </defs>
    <rect width="${w}" height="${h}" rx="16" fill="#15171c"/>
    <text class="rt-t" x="24" y="36">${title}</text>
    <text class="rt-s" x="24" y="60">${sub}</text>`;
  const num = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="14" fill="${c || "#FF9442"}"/><text class="rt-num" x="${x}" y="${y + 6}" text-anchor="middle">${n}</text>`;
  const anim = () => !reduced();
  /* Class styles beat presentation attributes, so move per-text fill/font-size into inline style. */
  const fix = svg => svg.replace(/<text([^>]*)>/g, (m, at) => {
    let st = "";
    at = at.replace(/\s(fill|font-size)="([^"]+)"/g, (_, k, v) => { st += k + ":" + v + (k === "font-size" && /^\d+$/.test(v) ? "px" : "") + ";"; return ""; });
    return st ? `<text${at} style="${st}">` : m;
  });

  /* 1. RTU cutaway */
  V.rtuCutaway = () => {
    const a = anim();
    const flow = a ? `@keyframes rtFlow { to { stroke-dashoffset: -40; } } .rt-flow { stroke-dasharray: 14 10; animation: rtFlow 1.4s linear infinite; }
      @keyframes rtSpin { to { transform: rotate(360deg); } } .rt-spin { animation: rtSpin 2.4s linear infinite; transform-box: fill-box; transform-origin: center; }` : ".rt-flow { stroke-dasharray: 14 10; }";
    const legend = [["Outdoor-air hood + damper (economizer)", "Return-air opening (from the curb)", "Filters", "Evaporator coil + drain pan", "Supply blower (belt or direct drive)", "Gas burners + heat exchanger"], ["Supply-air opening (to the curb)", "Control box: unit board / IGC", "Compressor(s)", "Condenser coil", "Condenser fan (blows up)", "Flue / vent hood"]];
    return head(720, 610, "Packaged rooftop unit: what's inside", "Typical downflow gas/electric. Section layout varies by brand.", flow) + `
      <!-- cabinet -->
      <rect x="92" y="96" width="600" height="268" rx="8" fill="#20242c" stroke="#5b616c" stroke-width="3"/>
      <line x1="470" y1="96" x2="470" y2="364" stroke="#5b616c" stroke-width="3"/>
      <!-- curb + roof -->
      <rect x="110" y="364" width="340" height="18" fill="#3a3f48"/><rect x="40" y="382" width="660" height="10" fill="#2b2f36"/>
      <!-- hood -->
      <path d="M92 110 L44 150 L44 250 L92 250 Z" fill="#2a2f38" stroke="#8b8579" stroke-width="2"/>
      ${[0, 1, 2, 3, 4].map(i => `<line x1="96" y1="${126 + i * 24}" x2="118" y2="${138 + i * 24}" stroke="#c9bba4" stroke-width="4"/>`).join("")}
      <!-- return opening -->
      <rect x="130" y="358" width="110" height="10" fill="#6FB7E8" opacity=".5"/>
      <!-- filters -->
      ${[0, 1, 2, 3].map(i => `<rect x="${170 + i * 0}" y="${110 + i * 58}" width="16" height="54" fill="#bfae8a" opacity=".85"/>`).join("")}
      <!-- evap coil -->
      <path d="M212 112 L250 356" stroke="#6FB7E8" stroke-width="16" stroke-linecap="round" opacity=".8"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${206 + i * 5.2}" y1="${126 + i * 30}" x2="${222 + i * 5.2}" y2="${126 + i * 30}" stroke="#d8eefb" stroke-width="2"/>`).join("")}
      <rect x="200" y="350" width="70" height="8" fill="#7d8796"/>
      <!-- blower -->
      <circle cx="320" cy="200" r="50" fill="#2d323b" stroke="#9aa3ae" stroke-width="3"/>
      <g class="rt-spin"><circle cx="320" cy="200" r="34" fill="none" stroke="#c9bba4" stroke-width="3" stroke-dasharray="6 6"/><circle cx="320" cy="200" r="8" fill="#c9bba4"/></g>
      <!-- heat exchanger -->
      ${[0, 1, 2, 3].map(i => `<path d="M372 ${150 + i * 34} h70 a10 10 0 0 1 0 20 h-70" fill="none" stroke="#c96a3a" stroke-width="7"/>`).join("")}
      <rect x="380" y="292" width="72" height="14" rx="3" fill="#FF9442"/>
      <!-- supply opening -->
      <rect x="320" y="358" width="120" height="10" fill="#FF9442" opacity=".55"/>
      <!-- control box -->
      <rect x="484" y="112" width="74" height="96" rx="4" fill="#1a1d23" stroke="#8DB255" stroke-width="3"/>
      <rect x="494" y="124" width="54" height="34" fill="#2f5a2a"/><circle cx="540" cy="176" r="5" fill="#9be36c"/>
      <!-- compressor -->
      <rect x="500" y="270" width="54" height="78" rx="22" fill="#3b4250" stroke="#9aa3ae" stroke-width="3"/>
      <!-- condenser coil -->
      <rect x="664" y="112" width="18" height="240" fill="#7d8796"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<line x1="664" y1="${120 + i * 22}" x2="682" y2="${120 + i * 22}" stroke="#c7ced8" stroke-width="2"/>`).join("")}
      <!-- condenser fan -->
      <rect x="560" y="84" width="96" height="14" rx="4" fill="#4b525e"/>
      <g class="rt-spin"><path d="M608 70 l-26 12 h52 z" fill="#9aa3ae"/></g>
      <path class="rt-flow" d="M608 80 V 40" stroke="#E2574A" stroke-width="4" fill="none" marker-end="url(#rtArrO)"/>
      <!-- flue -->
      <rect x="452" y="230" width="18" height="40" fill="#555"/><path class="rt-flow" d="M452 250 h-0" />
      <!-- airflow -->
      <path class="rt-flow" d="M10 200 H 150" stroke="#6FB7E8" stroke-width="5" fill="none" marker-end="url(#rtArrB)"/>
      <path class="rt-flow" d="M185 420 V 330 Q 185 300 200 290" stroke="#6FB7E8" stroke-width="5" fill="none" marker-end="url(#rtArrB)"/>
      <path class="rt-flow" d="M262 200 H 268" stroke="#c9bba4" stroke-width="5" fill="none"/>
      <path class="rt-flow" d="M372 200 Q 420 240 405 330 L 380 420" stroke="#FF9442" stroke-width="5" fill="none" marker-end="url(#rtArrO)"/>
      <!-- numbers -->
      ${num(64, 134, 1)}${num(160, 400, 2)}${num(178, 98, 3)}${num(246, 98, 4)}${num(320, 132, 5)}${num(420, 128, 6)}${num(452, 400, 7)}${num(521, 222, 8, "#8DB255")}${num(527, 360, 9, "#8DB255")}${num(700, 380, 10, "#8DB255")}${num(560, 60, 11, "#8DB255")}${num(484, 250, 12)}
      <text class="rt-m" x="18" y="190">Outdoor air</text><text class="rt-m" x="196" y="440">Return air</text><text class="rt-m" x="330" y="440" fill="#FF9442">Supply air</text>
      <!-- legend -->
      <rect x="20" y="456" width="680" height="140" rx="12" fill="#1a1e26"/>
      ${legend[0].map((t, i) => `${num(42, 476 + i * 21.5, i + 1)}<text class="rt-m" x="62" y="${482 + i * 21.5}">${t}</text>`).join("")}
      ${legend[1].map((t, i) => `${num(382, 476 + i * 21.5, i + 7, i >= 1 && i <= 4 ? "#8DB255" : "#FF9442")}<text class="rt-m" x="402" y="${482 + i * 21.5}">${t}</text>`).join("")}
    </svg>`;
  };

  /* 2. Refrigeration circuit with safeties */
  V.rtuRefrig = () => {
    const a = anim();
    const fl = a ? `@keyframes rtFlow { to { stroke-dashoffset: -40; } } .rt-rf { stroke-dasharray: 16 8; animation: rtFlow 1.6s linear infinite; }` : ".rt-rf{stroke-dasharray:16 8}";
    return head(720, 500, "RTU refrigeration circuit + its safeties", "Typical single circuit with TXV. Larger units have 2+ circuits, each with its own switches.", fl) + `
      <!-- evaporator -->
      <rect x="40" y="110" width="170" height="210" rx="12" fill="#1c2a36" stroke="#6FB7E8" stroke-width="3"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M60 ${135 + i * 26} h130" stroke="#6FB7E8" stroke-width="3" opacity=".7"/>`).join("")}
      <text class="rt-h" x="125" y="346" text-anchor="middle" fill="#6FB7E8">Evaporator</text><text class="rt-m" x="125" y="368" text-anchor="middle">absorbs heat from air</text>
      <!-- condenser -->
      <rect x="500" y="90" width="180" height="150" rx="12" fill="#33231c" stroke="#E2574A" stroke-width="3"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M520 ${112 + i * 26} h140" stroke="#E2574A" stroke-width="3" opacity=".7"/>`).join("")}
      <text class="rt-h" x="590" y="80" text-anchor="middle" fill="#E2574A">Condenser</text>
      <!-- compressor -->
      <rect x="520" y="330" width="120" height="100" rx="40" fill="#3b4250" stroke="#9aa3ae" stroke-width="3"/>
      <text class="rt-l" x="580" y="386" text-anchor="middle">Compressor</text>
      <!-- lines -->
      <path class="rt-rf" d="M640 360 H 690 V 165 H 680" stroke="#E2574A" stroke-width="7" fill="none" marker-end="url(#rtArrO)"/>
      <path class="rt-rf" d="M500 200 H 330 V 280" stroke="#d98a8a" stroke-width="6" fill="none"/>
      <path class="rt-rf" d="M330 300 V 330 H 240 V 300 H 210" stroke="#a9d3f0" stroke-width="5" fill="none" marker-end="url(#rtArrB)"/>
      <path class="rt-rf" d="M210 140 H 290 V 420 H 520" stroke="#6FB7E8" stroke-width="8" fill="none" marker-end="url(#rtArrB)"/>
      <!-- drier + TXV -->
      <rect x="318" y="244" width="24" height="40" rx="6" fill="#8b8579"/><text class="rt-m" x="352" y="262">Filter drier</text>
      <path d="M318 302 l24 0 l-12 22 z" fill="#FF9442"/><text class="rt-l" x="352" y="318">TXV</text><text class="rt-m" x="352" y="338">meters by superheat</text>
      <!-- sensing bulb -->
      <circle cx="262" cy="140" r="7" fill="#FF9442"/><path d="M262 147 V 290 H 318" stroke="#FF9442" stroke-width="2" fill="none" stroke-dasharray="4 4"/><text class="rt-m" x="250" y="282" text-anchor="end" font-size="14">bulb</text>
      <!-- switches -->
      <rect x="664" y="262" width="52" height="30" rx="6" fill="#E2574A"/><text class="rt-num" x="690" y="283" text-anchor="middle" fill="#fff">HPS</text>
      <text class="rt-m" x="656" y="283" text-anchor="end">opens on high head</text>
      <rect x="380" y="404" width="52" height="30" rx="6" fill="#6FB7E8"/><text class="rt-num" x="406" y="425" text-anchor="middle">LPS</text>
      <text class="rt-m" x="406" y="456" text-anchor="middle">opens on low suction</text>
      <rect x="44" y="384" width="160" height="30" rx="6" fill="#2d6b8f"/><text class="rt-l" x="124" y="405" text-anchor="middle">Freeze stat</text>
      <text class="rt-m" x="124" y="434" text-anchor="middle">clamped on coil</text>
      <!-- measure points -->
      ${num(300, 120, "SH", "#6FB7E8")}<text class="rt-m" x="320" y="112">Superheat: suction line</text><text class="rt-m" x="320" y="130">temp − evap saturation</text>
      ${num(420, 200, "SC", "#E2574A")}<text class="rt-m" x="340" y="160">Subcooling: cond saturation</text><text class="rt-m" x="340" y="178">− liquid line temp</text>
      <text class="rt-m" x="24" y="486">Red = hot gas/liquid · light blue = cold liquid-vapor mix · blue = cold suction vapor</text>
    </svg>`;
  };

  /* 3. Gas heat sequence timeline */
  V.rtuGasSeq = () => {
    const rows = [["Call for heat (W1)", "#E9E1CF"], ["Safeties checked", "#8DB255"], ["Inducer", "#9aa3ae"], ["Draft proven", "#8DB255"], ["Igniter (spark / HSI)", "#D9AE48"], ["Gas valve", "#FF9442"], ["Flame sensed", "#E2574A"], ["Supply blower", "#6FB7E8"]];
    const X = 250, W = 440; const x = f => X + f * W;
    const bars = [[0.02, 0.80], [0.02, 0.10], [0.10, 0.88], [0.18, 0.86], [0.22, 0.36], [0.27, 0.80], [0.36, 0.80], [0.56, 0.98]];
    const a = anim();
    const cssA = a ? `@keyframes rtSweep { from { transform: translateX(0); } to { transform: translateX(${W}px); } } .rt-cur { animation: rtSweep 7s linear infinite; }` : ".rt-cur{display:none}";
    const notes = ["1 call for heat  ·  2 board checks limit + rollout are closed", "3 inducer runs, pressure switch / Hall sensor proves draft", "4 igniter on, gas valve opens (trial for ignition)  ·  5 flame proven", "6 blower after its on-delay (Carrier 48TC: 45 s)  ·  7 call ends", "8 inducer post-purge, blower off-delay. Lose any proof: gas drops first."];
    return head(720, 610, "Gas heat sequence of operation", "Typical induced-draft RTU. Exact timings come from the unit's IOM.", cssA) + `
      ${rows.map(([l, c], i) => `<text class="rt-l" x="236" y="${108 + i * 44}" text-anchor="end" font-size="17">${l}</text>
        <rect x="${X}" y="${92 + i * 44}" width="${W}" height="22" rx="5" fill="#22262e"/>
        <rect x="${x(bars[i][0])}" y="${92 + i * 44}" width="${(bars[i][1] - bars[i][0]) * W}" height="22" rx="5" fill="${c}" opacity=".9"/>`).join("")}
      <g class="rt-cur"><line x1="${X}" y1="84" x2="${X}" y2="446" stroke="#fff" stroke-width="2" opacity=".6"/></g>
      ${[[0.02, 1], [0.10, 2], [0.18, 3], [0.27, 4], [0.36, 5], [0.56, 6], [0.80, 7], [0.96, 8]].map(([f, n]) => num(x(f), 466, n)).join("")}
      <rect x="20" y="490" width="680" height="110" rx="10" fill="#1a1e26"/>
      ${notes.map((t, i) => `<text class="rt-m" x="34" y="${512 + i * 20}">${t}</text>`).join("")}
    </svg>`;
  };

  /* 4. Flame rectification circuit */
  V.rtuFlame = () => {
    const a = anim();
    const cssA = a ? `@keyframes rtFl { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(1.12); } } .rt-fl { animation: rtFl .9s ease-in-out infinite; transform-box: fill-box; transform-origin: bottom; }
      @keyframes rtDot { to { stroke-dashoffset: -30; } } .rt-dc { stroke-dasharray: 4 11; animation: rtDot 1s linear infinite; }` : ".rt-dc{stroke-dasharray:4 11}";
    return head(720, 540, "Flame rectification: how the board proves flame", "Typical. The flame acts like a diode: AC goes out, a tiny DC current comes back.", cssA) + `
      <rect x="40" y="96" width="200" height="190" rx="12" fill="#1f3b26" stroke="#8DB255" stroke-width="3"/>
      <text class="rt-h" x="140" y="128" text-anchor="middle" fill="#8DB255">Ignition control</text>
      <text class="rt-p" x="140" y="156" text-anchor="middle">sends AC to the rod,</text><text class="rt-p" x="140" y="178" text-anchor="middle">looks for DC back</text>
      <circle cx="226" cy="216" r="9" fill="#D9AE48"/><text class="rt-l" x="212" y="222" text-anchor="end" font-size="17">FS terminal</text>
      <circle cx="40" cy="264" r="9" fill="#9aa3ae"/><text class="rt-l" x="56" y="270" font-size="17">Ground</text>
      <rect x="300" y="150" width="120" height="120" rx="14" fill="#2b2f36" stroke="#D9AE48" stroke-width="3"/>
      <rect x="314" y="166" width="92" height="40" rx="4" fill="#cfe0b0"/><text class="rt-mono" x="360" y="194" text-anchor="middle" fill="#141517">3.8 µA</text>
      <text class="rt-l" x="360" y="232" text-anchor="middle" font-size="17">DC µA</text><text class="rt-m" x="360" y="256" text-anchor="middle">in SERIES</text>
      <path d="M235 216 H 300" stroke="#D9AE48" stroke-width="5"/>
      <path d="M420 210 H 560 V 300" stroke="#D9AE48" stroke-width="5" fill="none"/>
      <path class="rt-dc" d="M560 300 V 210 H 420" stroke="#fff" stroke-width="3" fill="none"/>
      <rect x="460" y="370" width="230" height="34" rx="8" fill="#6b707a"/><text class="rt-l" x="575" y="393" text-anchor="middle" font-size="16">Burner = big ground area</text>
      <g class="rt-fl"><path d="M520 370 C 510 330 540 320 535 290 C 560 320 580 330 575 370 Z" fill="#4aa3ff" opacity=".85"/><path d="M590 370 C 585 340 605 330 600 306 C 620 330 630 345 625 370 Z" fill="#4aa3ff" opacity=".7"/></g>
      <rect x="556" y="300" width="8" height="70" fill="#d7d2c4"/><text class="rt-l" x="580" y="290" font-size="17">Flame rod</text>
      <path d="M690 387 H 706 V 480 H 22 V 264 H 31" stroke="#9aa3ae" stroke-width="5" fill="none"/>
      <path d="M100 480 v 14 m-16 0 h32 m-24 7 h16 m-9 7 h2" stroke="#9aa3ae" stroke-width="3"/>
      <text class="rt-m" x="140" y="506">Chassis ground return. Loose, rusty or painted = weak signal.</text>
      <rect x="40" y="300" width="400" height="160" rx="10" fill="#1a1e26"/>
      <text class="rt-l" x="54" y="326" font-size="17">Why it works</text>
      <text class="rt-m" x="54" y="350">Rod area is small and burner area is big, so</text>
      <text class="rt-m" x="54" y="370">the flame passes current one way better than</text>
      <text class="rt-m" x="54" y="390">the other. That one-way trickle is DC.</text>
      <text class="rt-m" x="54" y="418">Example spec (Trane Voyager II IGN): min 1.0 µA,</text>
      <text class="rt-m" x="54" y="438">typical 2–8 µA. Your unit's IOM sets the number.</text>
    </svg>`;
  };

  /* 5. Safety chains */
  V.rtuSafety = () => {
    const chain = (y, start, items, load, color) => {
      const n = items.length, gap = 470 / n;
      return `<text class="rt-mono" x="30" y="${y + 6}">${start}</text><path d="M66 ${y} H 600" stroke="${color}" stroke-width="4"/>
        ${items.map((it, i) => { const cx = 110 + i * gap; return `<rect x="${cx - 6}" y="${y - 18}" width="${Math.min(gap - 16, 100)}" height="36" rx="6" fill="#1a1e26" stroke="${color}" stroke-width="2"/>
          <path d="M${cx + 6} ${y + 6} l18 -12" stroke="#E9E1CF" stroke-width="3"/><text class="rt-m" x="${cx + Math.min(gap - 16, 100) / 2 - 6}" y="${y + 44}" text-anchor="middle">${it[0]}</text><text class="rt-m" x="${cx + Math.min(gap - 16, 100) / 2 - 6}" y="${y + 64}" text-anchor="middle" fill="#9E9585">${it[1]}</text>`; }).join("")}
        <circle cx="636" cy="${y}" r="26" fill="#1a1e26" stroke="${color}" stroke-width="3"/><text class="rt-l" x="636" y="${y + 6}" text-anchor="middle" font-size="15">${load}</text>`;
    };
    return head(720, 470, "Safeties: switches that must be closed", "Typical. Some units wire safeties in series, others feed board inputs. Read the unit diagram.") + `
      <text class="rt-h" x="30" y="104">Gas heat</text>
      ${chain(150, "W1", [["Rollout", "manual reset*"], ["High limit", "auto reset"], ["Pressure sw", "proves draft"], ["Flame proof", "µA signal"]], "GV", "#FF9442")}
      <text class="rt-h" x="30" y="264">Cooling</text>
      ${chain(310, "Y1", [["Float sw", "drain pan"], ["HPS", "high head"], ["LPS", "low suction"], ["Freeze stat", "coil temp"]], "CC", "#6FB7E8")}
      <rect x="20" y="398" width="680" height="62" rx="10" fill="#1a1e26"/>
      <text class="rt-m" x="34" y="422">GV = gas valve · CC = compressor contactor coil. Open switch = 24 V measured across it.</text>
      <text class="rt-m" x="34" y="446">*Many rollouts are manual reset; some auto-reset but the board locks out. Never jumper one.</text>
    </svg>`;
  };

  /* 6. Generic IGC / ignition board */
  V.rtuIgc = () => {
    const a = anim();
    const cssA = a ? `@keyframes rtLed { 0%,40%,100% { opacity: .25; } 10%,30% { opacity: 1; } } .rt-led { animation: rtLed 2.2s steps(1) infinite; }` : "";
    const term = (x, y, lbl, col) => `<rect x="${x}" y="${y}" width="42" height="32" rx="4" fill="${col || "#2a6bd1"}"/><circle cx="${x + 21}" cy="${y + 16}" r="7" fill="#d7d2c4"/><text class="rt-mono" x="${x + 21}" y="${y + 54}" text-anchor="middle" font-size="15">${lbl}</text>`;
    const co = (x1, y1, x2, y2, t1, t2, end) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#FF9442" stroke-width="2"/><circle cx="${x1}" cy="${y1}" r="4" fill="#FF9442"/>
      <text class="rt-l" x="${x2 + (end ? -6 : 6)}" y="${y2 - 2}" text-anchor="${end ? "end" : "start"}" font-size="17">${t1}</text><text class="rt-m" x="${x2 + (end ? -6 : 6)}" y="${y2 + 18}" text-anchor="${end ? "end" : "start"}">${t2}</text>`;
    return head(720, 520, "Gas ignition control board (generic)", "Typical terminals, not any brand's layout. Read the real board and unit diagram.", cssA) + `
      <rect x="196" y="96" width="316" height="380" rx="12" fill="#1f4a2c" stroke="#8DB255" stroke-width="3"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M210 ${116 + i * 40} h${100 + (i % 3) * 50}" stroke="#2f6b3e" stroke-width="3"/>`).join("")}
      ${["R", "C", "W1", "W2", "G"].map((t, i) => term(210 + i * 58, 112, t)).join("")}
      ${["LS", "RS", "PS"].map((t, i) => term(210 + i * 58, 202, t, "#8a5a2a")).join("")}
      <rect x="392" y="198" width="44" height="40" rx="6" fill="#111" stroke="#D9AE48" stroke-width="2"/><text class="rt-mono" x="414" y="258" text-anchor="middle" font-size="14">SPARK</text>
      <circle cx="478" cy="218" r="12" fill="#D9AE48"/><text class="rt-mono" x="478" y="258" text-anchor="middle" font-size="15">FS</text>
      ${["IND", "GV", "FAN"].map((t, i) => term(210 + i * 58, 292, t, "#6b3a8a")).join("")}
      <rect x="390" y="300" width="60" height="22" rx="10" fill="#d4c06a"/><text class="rt-m" x="420" y="346" text-anchor="middle">fuse</text>
      <circle cx="482" cy="311" r="11" fill="#3a1010"/><circle class="rt-led" cx="482" cy="311" r="11" fill="#ff4b3b"/><text class="rt-m" x="482" y="290" text-anchor="middle">LED</text>
      <rect x="214" y="380" width="66" height="54" rx="4" fill="#222" stroke="#666"/><rect x="292" y="380" width="66" height="54" rx="4" fill="#222" stroke="#666"/>
      <text class="rt-m" x="286" y="458" text-anchor="middle">relays</text>
      <circle cx="478" cy="440" r="10" fill="#bbb"/><text class="rt-m" x="478" y="466" text-anchor="middle">gnd</text>
      ${co(231, 128, 182, 116, "24 V in", "R hot, C common", true)}
      ${co(231, 218, 182, 214, "Safety inputs", "limit, rollout, draft", true)}
      ${co(231, 308, 182, 316, "Outputs", "inducer, valve, fan", true)}
      ${co(405, 128, 526, 124, "Thermostat calls", "W1, W2 heat; G fan")}
      ${co(478, 218, 526, 206, "Flame sense", "rod lead; µA in series")}
      ${co(482, 311, 526, 296, "Status LED", "codes on panel label")}
      ${co(420, 311, 526, 366, "Low-V fuse", "blown = find the short")}
      ${co(478, 440, 526, 430, "Board ground", "flame signal returns")}
    </svg>`;
  };

  /* 7. Commercial thermostat sub-base */
  V.rtuTstat = () => {
    const terms = [["R", "24 V hot", "#E2574A"], ["C", "common", "#3a6fd1"], ["G", "fan", "#3e9a3a"], ["Y1", "cool 1", "#d9c23a"], ["Y2", "cool 2", "#c99a2a"], ["W1", "heat 1", "#e9e1cf"], ["W2", "heat 2", "#b9a98a"], ["A/OCC", "occupied", "#8a5ab8"]];
    return head(720, 520, "Commercial thermostat to RTU terminals", "Typical conventional wiring. Colors are habit, not law: trace and label each wire.") + `
      <rect x="30" y="90" width="270" height="400" rx="18" fill="#e7e2d6"/><rect x="48" y="106" width="234" height="40" rx="6" fill="#c9c2b2"/>
      <text class="rt-l" x="165" y="133" text-anchor="middle" fill="#141517">Thermostat sub-base</text>
      ${terms.map(([t, d], i) => `<text class="rt-mono" x="52" y="${181 + i * 40}" fill="#141517">${t}</text><text class="rt-m" x="128" y="${181 + i * 40}" fill="#4b463c">${d}</text>
        <rect x="246" y="${160 + i * 40}" width="30" height="28" rx="4" fill="#999"/><circle cx="261" cy="${174 + i * 40}" r="7" fill="#ddd"/>`).join("")}
      <rect x="470" y="90" width="220" height="400" rx="12" fill="#22262e" stroke="#9aa3ae" stroke-width="2"/>
      <text class="rt-l" x="580" y="124" text-anchor="middle">Unit low-voltage</text><text class="rt-l" x="580" y="146" text-anchor="middle">terminal board</text>
      ${terms.map(([t], i) => `<rect x="486" y="${160 + i * 40}" width="30" height="28" rx="4" fill="#555"/><circle cx="501" cy="${174 + i * 40}" r="7" fill="#ccc"/><text class="rt-mono" x="530" y="${181 + i * 40}">${t === "A/OCC" ? "OCC" : t}</text>`).join("")}
      ${terms.map(([, , c], i) => `<path d="M268 ${174 + i * 40} H 494" stroke="${c}" stroke-width="5" fill="none"/>`).join("")}
      <text class="rt-m" x="360" y="510" text-anchor="middle">OCC 24 V = occupied: fan runs, economizer holds minimum position.</text>
    </svg>`;
  };

  /* 8. 24 V ladder diagram */
  V.rtuLadder = () => {
    const L = 70, R = 650;
    const sw = (x, y, lbl, nc) => `<rect x="${x - 4}" y="${y - 16}" width="64" height="32" fill="#15171c"/><path d="M${x} ${y} h12 M${x + 44} ${y} h12" stroke="#c9bba4" stroke-width="3"/><path d="M${x + 12} ${y - 12} v24 M${x + 44} ${y - 12} v24${nc ? ` M${x + 8} ${y + 12} L${x + 48} ${y - 12}` : ""}" stroke="#E9E1CF" stroke-width="3"/><text class="rt-m" x="${x + 28}" y="${y + 36}" text-anchor="middle">${lbl}</text>`;
    const rung = (y, parts, coil, note) => `<path d="M${L} ${y} H ${R}" stroke="#c9bba4" stroke-width="3"/>${parts.map(([x, l, nc]) => sw(x, y, l, nc)).join("")}
      <circle cx="590" cy="${y}" r="26" fill="#15171c" stroke="#FF9442" stroke-width="3"/><text class="rt-l" x="590" y="${y + 5}" text-anchor="middle" font-size="14">${coil}</text>
      ${note ? `<text class="rt-m" x="590" y="${y + 46}" text-anchor="middle">${note}</text>` : ""}`;
    return head(720, 640, "24 V control circuit as a ladder", "Typical RTU with a conventional thermostat. Switches left, loads (coils) right.") + `
      <path d="M300 104 c0 -10 10 -10 10 0 c0 -10 10 -10 10 0 c0 -10 10 -10 10 0 c0 -10 10 -10 10 0" stroke="#D9AE48" stroke-width="3" fill="none"/>
      <text class="rt-m" x="320" y="84" text-anchor="middle">24 VAC transformer secondary</text>
      <path d="M300 104 H ${L} V 600" stroke="#E2574A" stroke-width="5" fill="none"/><path d="M340 104 H ${R} V 600" stroke="#3a6fd1" stroke-width="5" fill="none"/>
      <rect x="130" y="94" width="50" height="20" rx="8" fill="#d4c06a"/><text class="rt-m" x="155" y="134" text-anchor="middle">fuse / breaker</text>
      <text class="rt-mono" x="${L - 10}" y="98" text-anchor="end" fill="#E2574A">R</text><text class="rt-mono" x="${R + 10}" y="98" fill="#3a6fd1">C</text>
      ${rung(180, [[120, "G (tstat)"]], "IFR", "blower relay")}
      ${rung(270, [[100, "Y1"], [180, "float", 1], [260, "HPS", 1], [340, "LPS", 1], [420, "frz", 1]], "C1", "compressor 1")}
      ${rung(370, [[100, "Y2"], [180, "HPS2", 1], [260, "LPS2", 1]], "C2", "compressor 2")}
      ${rung(460, [[100, "W1"]], "IGC", "ignition board")}
      ${rung(550, [[100, "OCC"]], "ECON", "economizer")}
      <text class="rt-m" x="200" y="500">board then runs inducer, igniter, gas valve</text>
      <text class="rt-m" x="24" y="628">Meter trick: a closed switch reads ~0 V across it. 24 V across a switch = it's open.</text>
    </svg>`;
  };

  /* 9. Economizer layout */
  V.rtuEcon = () => {
    const a = anim();
    const cssA = a ? `@keyframes rtBlade { 0%,100% { transform: rotate(-35deg); } 50% { transform: rotate(-70deg); } } .rt-bl { animation: rtBlade 5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes rtBladeR { 0%,100% { transform: rotate(-55deg); } 50% { transform: rotate(-20deg); } } .rt-br { animation: rtBladeR 5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes rtFlow { to { stroke-dashoffset: -40; } } .rt-flow { stroke-dasharray: 14 10; animation: rtFlow 1.4s linear infinite; }` : ".rt-bl{transform:rotate(-45deg);transform-box:fill-box;transform-origin:center}.rt-br{transform:rotate(-45deg);transform-box:fill-box;transform-origin:center}.rt-flow{stroke-dasharray:14 10}";
    const blades = (x, y, n, cls, vertical) => [...Array(n)].map((_, i) => vertical ? `<rect class="${cls}" x="${x}" y="${y + i * 26}" width="40" height="6" rx="3" fill="#E9E1CF"/>` : `<rect class="${cls}" x="${x + i * 30}" y="${y}" width="6" height="36" rx="3" fill="#E9E1CF"/>`).join("");
    return head(720, 600, "Economizer: dampers, sensors, controller", "Typical downflow RTU, JADE-style controller (W7220 defaults shown).", cssA) + `
      <rect x="150" y="90" width="420" height="300" rx="8" fill="#20242c" stroke="#5b616c" stroke-width="3"/>
      <!-- hood -->
      <path d="M150 100 L 80 150 L 80 290 L 150 290 Z" fill="#2a2f38" stroke="#8b8579" stroke-width="2"/>
      <!-- OA damper (vertical, blades stacked) -->
      <rect x="156" y="120" width="52" height="160" fill="#1a1d23"/>${blades(162, 128, 6, "rt-bl", true)}
      <text class="rt-l" x="182" y="112" text-anchor="middle" font-size="16">OA damper</text>
      <!-- RA damper horizontal at bottom -->
      <rect x="240" y="340" width="130" height="44" fill="#1a1d23"/>${blades(256, 344, 4, "rt-br", false)}
      <text class="rt-l" x="290" y="412" text-anchor="end" font-size="16">Return damper</text>
      <path d="M208 300 Q 230 330 250 340" stroke="#9aa3ae" stroke-width="3" stroke-dasharray="5 4" fill="none"/>
      <text class="rt-m" x="236" y="336" text-anchor="end">linked</text>
      <!-- actuator -->
      <rect x="214" y="150" width="56" height="56" rx="8" fill="#e09a2a"/><text class="rt-num" x="242" y="184" text-anchor="middle">ACT</text>
      <!-- filters + coil -->
      <rect x="390" y="110" width="14" height="260" fill="#bfae8a"/><rect x="430" y="110" width="22" height="260" fill="#6FB7E8" opacity=".75"/>
      <text class="rt-m" x="397" y="104" text-anchor="middle">filter</text><text class="rt-m" x="460" y="104" text-anchor="middle">coil</text>
      <!-- sensors -->
      <circle cx="104" cy="210" r="11" fill="#8DB255"/><text class="rt-l" x="40" y="320" font-size="16">OAT or OA</text><text class="rt-l" x="40" y="340" font-size="16">enthalpy</text>
      <path d="M104 221 L 80 300" stroke="#8DB255" stroke-width="2"/>
      <circle cx="372" cy="240" r="11" fill="#8DB255"/><path d="M372 251 L 340 280" stroke="#8DB255" stroke-width="2"/><text class="rt-l" x="330" y="298" text-anchor="middle" font-size="16">MAT sensor</text>
      <circle cx="340" cy="436" r="11" fill="#8DB255"/><text class="rt-l" x="358" y="442" font-size="16">RA sensor (differential only)</text>
      <!-- controller -->
      <rect x="578" y="110" width="132" height="140" rx="10" fill="#1a1d23" stroke="#8DB255" stroke-width="3"/>
      <rect x="602" y="124" width="86" height="34" fill="#9bc6a0"/><text class="rt-mono" x="645" y="148" text-anchor="middle" fill="#141517" font-size="15">MAT 53°F</text>
      <text class="rt-l" x="645" y="190" text-anchor="middle" font-size="16">Controller</text><text class="rt-m" x="645" y="212" text-anchor="middle">Y1-I / Y1-O</text><text class="rt-m" x="645" y="232" text-anchor="middle">OCC · ACT 2-10</text>
      <path d="M590 180 H 270" stroke="#e09a2a" stroke-width="3" stroke-dasharray="7 5"/><text class="rt-m" x="525" y="172" text-anchor="middle">24 V + 2–10 V</text>
      <!-- airflow -->
      <path class="rt-flow" d="M20 230 H 150" stroke="#6FB7E8" stroke-width="5" marker-end="url(#rtArrB)"/>
      <path class="rt-flow" d="M305 470 V 390" stroke="#c9bba4" stroke-width="5" marker-end="url(#rtArr)"/>
      <path class="rt-flow" d="M470 250 H 560" stroke="#6FB7E8" stroke-width="5" marker-end="url(#rtArrB)"/>
      <text class="rt-m" x="24" y="222">outdoor</text><text class="rt-m" x="316" y="470">return</text><text class="rt-m" x="490" y="276">to blower</text>
      <!-- settings box -->
      <rect x="20" y="486" width="680" height="104" rx="10" fill="#1a1e26"/>
      <text class="rt-m" x="34" y="510">Min position (no CO₂ sensor): MIN POS, default 2.8 V · MAT setpoint default 53°F</text>
      <text class="rt-m" x="34" y="534">Dry-bulb changeover default 63°F · Compressor low-temp lockout default 32°F</text>
      <text class="rt-m" x="34" y="558">High-limit by code. ASHRAE 90.1 fixed dry-bulb: 75°F / 70°F / 65°F by climate zone.</text>
      <text class="rt-m" x="34" y="580" fill="#9E9585">Set to the job's spec and local code, not to these defaults.</text>
    </svg>`;
  };

  /* 10. Divide-and-conquer map */
  V.rtuDiagMap = () => {
    const box = (x, y, w, h, t1, t2, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#1a1e26" stroke="${c || "#9aa3ae"}" stroke-width="3"/><text class="rt-l" x="${x + w / 2}" y="${y + (t2 ? 28 : 36)}" text-anchor="middle" font-size="18">${t1}</text>${t2 ? `<text class="rt-m" x="${x + w / 2}" y="${y + 50}" text-anchor="middle">${t2}</text>` : ""}`;
    const arr = (d, c) => `<path d="${d}" stroke="${c || "#E9E1CF"}" stroke-width="3" fill="none" marker-end="url(#${c === "#8DB255" ? "rtArrG" : c === "#FF9442" ? "rtArrO" : "rtArr"})"/>`;
    return head(720, 620, "Troubleshooting map: divide and conquer", "Follow the sequence of operation until something that should happen doesn't.") + `
      ${box(180, 80, 360, 62, "1 · Verify the complaint", "go look, listen, feel the air", "#FF9442")}
      ${arr("M360 142 V 164")}
      ${box(180, 166, 360, 62, "2 · Power present?", "line V at disconnect, 24 V R–C", "#FF9442")}
      ${arr("M360 228 V 250")}
      ${box(180, 252, 360, 62, "3 · Call reaching the unit?", "24 V at Y1 / W1 / G to C", "#FF9442")}
      ${arr("M360 314 V 336")}
      ${box(180, 338, 360, 62, "4 · Where does the sequence stop?", "LEDs, what runs, what doesn't", "#FF9442")}
      ${arr("M360 400 V 422")}
      ${box(180, 424, 360, 62, "5 · Is the stuck part commanded?", "voltage AT the load terminals", "#FF9442")}
      ${arr("M180 455 H 150 V 520", "#8DB255")}${arr("M540 455 H 570 V 520", "#FF9442")}
      ${box(30, 522, 250, 76, "Yes: load is bad", "check windings, cap, amps", "#8DB255")}
      ${box(440, 522, 250, 76, "No: go upstream", "test each switch / relay back", "#FF9442")}
      <text class="rt-m" x="150" y="500" text-anchor="middle" fill="#8DB255">yes</text><text class="rt-m" x="570" y="500" text-anchor="middle" fill="#FF9442">no</text>
      <text class="rt-m" x="556" y="200">Fix what's</text><text class="rt-m" x="556" y="220">missing before</text><text class="rt-m" x="556" y="240">moving on.</text>
      <text class="rt-m" x="24" y="200">Half-split: test</text><text class="rt-m" x="24" y="220">mid-circuit, then</text><text class="rt-m" x="24" y="240">halve the side</text><text class="rt-m" x="24" y="260">that fails.</text>
    </svg>`;
  };
  Object.keys(V).filter(k => /^rtu/.test(k)).forEach(k => { const f = V[k]; V[k] = es => fix(f(es)); });
})();
