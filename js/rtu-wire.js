/* v75 Wiring trainer (#/rtu/wire): residential and commercial modes.
   Tap a terminal on the left, then where it lands on the right (or drag between them). Check it, then run calls
   and watch the equipment respond. Generic, labeled typical: always follow the equipment's own wiring diagram. */
(function () {
  const A = window.App, S = A.S, esc = A.esc, V = A.views, R = window.RTU;
  if (!A || !R) return;
  const L = (en, es) => (S.lang === "es" ? es : en);
  const $ = s => document.querySelector(s);
  const COL = { R: "#E2574A", C: "#5FB8DC", G: "#8DB255", Y: "#F2CF3A", Y1: "#F2CF3A", Y2: "#C9A15A", W: "#F4F1EA", W1: "#F4F1EA", W2: "#9A6A43", O: "#FF9442", OCC: "#B48CE0", S: "#9E9585", CO: "#7FD1B9" };
  const tm = (k, label, color, info) => ({ k, label, color: COL[color] || color || "#C9BBA4", info });

  /* ---------- terminal explanations (what it does, and why) ---------- */
  const I = {
    R: "R is the 24 V hot leg from the transformer. Every call starts here: the thermostat closes a switch from R to a call terminal. Why it matters: no R, no calls at all.",
    C: "C is the 24 V common, the other side of the transformer. Powered thermostats need it to run their screen and Wi-Fi, and every load (contactor coil, relay, gas valve) returns to C. Why: a load with 24 V on one side and nothing on the other can't pull in.",
    G: "G calls the indoor fan. On a cooling or heat-pump call the thermostat usually energizes G too; on gas heat the furnace or RTU board brings the fan on by itself after a heat-on delay. Why: air has to move across the coil or heat exchanger.",
    Y: "Y is the cooling (compressor) call. At the furnace board it also selects the cooling blower speed, and the condenser's Y wire picks it up there. Why: one thermostat wire can drive both the indoor fan speed and the outdoor contactor.",
    Y1: "Y1 is first-stage compressor (cooling, or heating too on a heat pump). Why stages: the unit runs at part capacity most of the time and only brings on stage 2 when stage 1 can't keep up.",
    Y2: "Y2 is second-stage compressor (or second compressor on a commercial RTU). Why: more capacity on hot afternoons without short-cycling on mild days.",
    W1: "W1 is first-stage heat: gas heat on a furnace/RTU, or the auxiliary electric heat strips on a heat pump. Why: it starts the board's heating sequence (inducer, pressure switch, ignition, flame proof, blower delay).",
    W2: "W2 is second-stage heat: high fire on a two-stage gas valve, or more strips. Why: most two-stage boards only use W2 together with W1, so W2 alone usually does nothing.",
    OB: "O/B drives the heat pump's reversing valve. O = energize in cooling (Carrier, Trane, Lennox and most others); B = energize in heating (some Rheem/Ruud). Why: the valve decides whether the indoor coil is the cold coil or the hot coil. The thermostat's O/B setting must match the equipment.",
    OCC: "OCC (occupied) tells the unit or economizer the building is occupied: open to minimum ventilation position and use occupied setpoints. Some stats label it A or OCC. Why: code requires ventilation air whenever people are in the building, and none when it's empty to save energy.",
    S12: "S1/S2 are the remote space sensor terminals. A 10k or 20k thermistor wired here replaces (or averages with) the thermostat's built-in sensor. Why: the thermostat may be in a closet or near a door; the sensor goes where people actually are. Thermistors aren't polarized, so either order works. Use shielded or separate cable away from line voltage.",
    CO24: "24V~ powers the CO₂ sensor from the unit's transformer R. Why: the sensor needs power to read and send its 2–10 V signal.",
    COCOM: "COM is the sensor's 24 V common, landed on the unit's C.",
    COOUT: "OUT+ is the CO₂ sensor's 2–10 VDC signal (typically 0–2,000 ppm). It lands on the economizer's CO₂ input. Why: demand-controlled ventilation (DCV) opens the outdoor damper above minimum only when CO₂ shows the space needs more air. On a JADE-type module this is the AQ input; check the module's diagram.",
    COGND: "OUT− (signal common) is the reference for the 2–10 V signal. It lands on the economizer's CO₂ common. Why: an analog signal needs its own reference or the reading floats.",
    RtuStrip: "This is the RTU's low-voltage field terminal strip (typical). Factory wiring from here runs to the unit board or controller, economizer harness and safeties.",
    BAS: "BAS note: on many commercial jobs a unit controller (Carrier RTU Open, Trane ReliaTel/Symbio, Lennox Prodigy with BACnet) replaces the wall thermostat. The building automation system sends occupancy, setpoints and sometimes stage commands over BACnet or LonWorks, and the wall device is just a space sensor. Read the points list and the controls submittal before touching thermostat terminals.",
    condY: "Condenser Y: one side of the contactor coil. It lands on the furnace/air handler board's Y terminal, so when the thermostat calls Y, the coil gets 24 V. Why at the board and not the thermostat: it keeps the outdoor wires to one short run and lets the board add safeties in the circuit.",
    condC: "Condenser C: the other side of the contactor coil. It lands on the board's C. Why: the coil needs a return path. Put it on R by mistake and the coil sees 24 V on both sides, which is 0 V across it: no cooling.",
    hpY1: "Outdoor Y1: compressor call for the heat pump, landed on the air handler's Y1.",
    hpY2: "Outdoor Y2: second-stage compressor, landed on the air handler's Y2.",
    hpO: "Outdoor O: reversing valve solenoid, landed on the air handler's O. In O-mode it's energized in cooling.",
    hpC: "Outdoor C: common for the outdoor control board and contactor coil, landed on the air handler's C."
  };

  /* ---------- the four systems ---------- */
  const SYS = {
    resGas: { mode: "res", name: ["Gas furnace + AC", "Horno a gas + AC"], blurb: ["Home thermostat → furnace control board, and the condenser's two wires land on the furnace board's Y and C.", "Termostato → tarjeta del horno; el condensador va a Y y C de la tarjeta."],
      left: [{ id: "t", name: ["Home thermostat", "Termostato"], terms: [tm("R", "R", "R", I.R), tm("C", "C", "C", I.C), tm("G", "G", "G", I.G), tm("Y", "Y", "Y", I.Y), tm("W1", "W1", "W1", I.W1), tm("W2", "W2", "W2", I.W2)] },
             { id: "o", name: ["Condenser (contactor coil)", "Condensador (bobina)"], terms: [tm("Y", "Y", "Y", I.condY), tm("C", "C", "C", I.condC)] }],
      right: [{ id: "b", name: ["Furnace control board (typical)", "Tarjeta del horno (típica)"], terms: [tm("R", "R", "R", "Board R: transformer 24 V hot. Thermostat R lands here."), tm("C", "C", "C", "Board C: transformer common. Thermostat C and the condenser's C both land here."), tm("G", "G", "G", "Board G: fan call input; runs the blower at fan speed."), tm("Y", "Y", "Y", "Board Y: cooling call input. Selects cooling blower speed and feeds the condenser's Y wire."), tm("W", "W1", "W1", "Board W1: starts the heating sequence at low fire."), tm("W2", "W2", "W2", "Board W2: high fire on a two-stage valve (with W1).")] }],
      need: { "t.R": ["b.R"], "t.C": ["b.C"], "t.G": ["b.G"], "t.Y": ["b.Y"], "t.W1": ["b.W"], "t.W2": ["b.W2"], "o.Y": ["b.Y"], "o.C": ["b.C"] },
      calls: [["fan", "Fan", ["G"]], ["cool", "Cool", ["G", "Y"]], ["heat1", "Heat 1", ["W1"]], ["heat2", "Heat 2", ["W1", "W2"]]] },
    resHP: { mode: "res", name: ["Heat pump + air handler", "Bomba de calor + manejadora"], blurb: ["Home thermostat (O/B set to O) → air handler board; the outdoor heat pump's wires land on the air handler's Y1, Y2, O and C.", "Termostato en modo O → manejadora; la unidad exterior va a Y1, Y2, O y C."],
      left: [{ id: "t", name: ["Heat pump thermostat", "Termostato de bomba de calor"], terms: [tm("R", "R", "R", I.R), tm("C", "C", "C", I.C), tm("G", "G", "G", I.G), tm("Y1", "Y1", "Y1", I.Y1), tm("Y2", "Y2", "Y2", I.Y2), tm("OB", "O/B", "O", I.OB), tm("W1", "AUX/W1", "W1", "AUX/W1 is auxiliary (backup) electric heat at the air handler. The thermostat adds it when the heat pump can't keep up, and many air handlers also bring strips on during defrost so the house doesn't get a blast of cold air.")] },
             { id: "o", name: ["Outdoor heat pump", "Unidad exterior"], terms: [tm("Y1", "Y1", "Y1", I.hpY1), tm("Y2", "Y2", "Y2", I.hpY2), tm("O", "O", "O", I.hpO), tm("C", "C", "C", I.hpC)] }],
      right: [{ id: "b", name: ["Air handler board (typical)", "Tarjeta de manejadora (típica)"], terms: [tm("R", "R", "R", "Air handler R: 24 V hot from its transformer."), tm("C", "C", "C", "Air handler C: common. Thermostat C and outdoor C land here."), tm("G", "G", "G", "Air handler G: blower call."), tm("Y1", "Y1", "Y1", "Air handler Y1: compressor call in; also sets blower airflow. Outdoor Y1 picks it up here."), tm("Y2", "Y2", "Y2", "Air handler Y2: second stage in; outdoor Y2 picks it up here."), tm("O", "O", "O", "Air handler O: reversing valve call; outdoor O picks it up here."), tm("W1", "W1", "W1", "Air handler W1: heat strip sequencer.")] }],
      need: { "t.R": ["b.R"], "t.C": ["b.C"], "t.G": ["b.G"], "t.Y1": ["b.Y1"], "t.Y2": ["b.Y2"], "t.OB": ["b.O"], "t.W1": ["b.W1"], "o.Y1": ["b.Y1"], "o.Y2": ["b.Y2"], "o.O": ["b.O"], "o.C": ["b.C"] },
      calls: [["fan", "Fan", ["G"]], ["cool1", "Cool 1", ["G", "Y1", "OB"]], ["cool2", "Cool 2", ["G", "Y1", "Y2", "OB"]], ["heat1", "Heat 1", ["G", "Y1"]], ["aux", "Heat + aux", ["G", "Y1", "Y2", "W1"]]] },
    comGas: { mode: "com", name: ["Gas/electric RTU + economizer", "RTU gas/eléctrica + economizador"], blurb: ["Commercial thermostat → RTU field terminal strip, a remote space sensor to the thermostat's S1/S2, and a CO₂ sensor (DCV) powered from the unit and signaling the economizer.", "Termostato comercial → regleta de la RTU, sensor remoto y sensor de CO₂."],
      left: [{ id: "t", name: ["Commercial thermostat (typical)", "Termostato comercial (típico)"], terms: [tm("R", "R", "R", I.R), tm("C", "C", "C", I.C), tm("G", "G", "G", I.G + " Commercial stats usually hold G on in occupied mode for ventilation."), tm("Y1", "Y1", "Y1", I.Y1), tm("Y2", "Y2", "Y2", I.Y2), tm("W1", "W1", "W1", I.W1), tm("W2", "W2", "W2", I.W2), tm("OCC", "OCC", "OCC", I.OCC)] },
             { id: "s", name: ["Remote space sensor", "Sensor remoto"], terms: [tm("S1", "S1", "S", I.S12), tm("S2", "S2", "S", I.S12)] },
             { id: "x", name: ["CO₂ sensor (DCV)", "Sensor de CO₂"], terms: [tm("V24", "24V~", "R", I.CO24), tm("COM", "COM", "C", I.COCOM), tm("OUT", "OUT+", "CO", I.COOUT), tm("SC", "OUT−", "S", I.COGND)] }],
      right: [{ id: "u", name: ["RTU field terminal strip (typical)", "Regleta de la RTU (típica)"], info: I.RtuStrip, terms: [tm("R", "R", "R", "Unit R: 24 V hot from the unit transformer. The thermostat's R and the CO₂ sensor's 24V~ both land here."), tm("C", "C", "C", "Unit C: common. Thermostat C and CO₂ sensor COM land here."), tm("G", "G", "G", "Unit G: supply fan call to the unit board/controller."), tm("Y1", "Y1", "Y1", "Unit Y1: stage 1 cooling. With an economizer, it goes to the economizer first (Y1-I) and only reaches compressor 1 through Y1-O when outdoor air can't do the job."), tm("Y2", "Y2", "Y2", "Unit Y2: stage 2 cooling (second compressor or high stage)."), tm("W1", "W1", "W1", "Unit W1: gas heat stage 1 to the ignition control (IGC)."), tm("W2", "W2", "W2", "Unit W2: gas heat high fire."), tm("OCC", "OCC", "OCC", "Unit OCC: occupied signal to the economizer. Energized = open to minimum ventilation position.")] },
              { id: "ts", name: ["Thermostat remote-sensor input", "Entrada de sensor remoto"], terms: [tm("S1", "S1", "S", "Thermostat S1 (remote sensor input). Configure the thermostat to use the remote sensor in its installer menu."), tm("S2", "S2", "S", "Thermostat S2 (remote sensor input).")] },
              { id: "e", name: ["Economizer module DCV input (typical)", "Entrada DCV del economizador"], terms: [tm("CIN", "CO₂ IN", "CO", "Economizer CO₂ input (2–10 VDC). JADE-type modules call it AQ. Above the DCV setpoint the damper opens past minimum."), tm("CCOM", "CO₂ COM", "S", "Economizer CO₂ signal common (reference for the 2–10 V input).")] }],
      need: { "t.R": ["u.R"], "t.C": ["u.C"], "t.G": ["u.G"], "t.Y1": ["u.Y1"], "t.Y2": ["u.Y2"], "t.W1": ["u.W1"], "t.W2": ["u.W2"], "t.OCC": ["u.OCC"], "s.S1": ["ts.S1", "ts.S2"], "s.S2": ["ts.S1", "ts.S2"], "x.V24": ["u.R"], "x.COM": ["u.C"], "x.OUT": ["e.CIN"], "x.SC": ["e.CCOM"] },
      calls: [["fan", "Occupied fan", ["G", "OCC"]], ["cool1", "Cool 1", ["G", "Y1", "OCC"]], ["cool2", "Cool 2", ["G", "Y1", "Y2", "OCC"]], ["heat1", "Heat 1", ["G", "W1", "OCC"]], ["heat2", "Heat 2", ["G", "W1", "W2", "OCC"]], ["unocc", "Unoccupied cool", ["G", "Y1"]], ["co2", "CO₂ 1,100 ppm", ["G", "OCC"], { co2: 1 }]] },
    comHP: { mode: "com", name: ["Heat pump RTU", "RTU bomba de calor"], blurb: ["Commercial thermostat (O/B set to O) → heat-pump RTU terminal strip. No outdoor unit to wire: it's all in one box.", "Termostato comercial → regleta de RTU bomba de calor."],
      left: [{ id: "t", name: ["Commercial HP thermostat (typical)", "Termostato comercial BC"], terms: [tm("R", "R", "R", I.R), tm("C", "C", "C", I.C), tm("G", "G", "G", I.G), tm("Y1", "Y1", "Y1", I.Y1), tm("Y2", "Y2", "Y2", I.Y2), tm("OB", "O/B", "O", I.OB), tm("W1", "W1/AUX", "W1", "W1/AUX on a heat-pump RTU is electric heat (or emergency heat). Why: compressor heat alone fades as outdoor temperature drops."), tm("OCC", "OCC", "OCC", I.OCC)] }],
      right: [{ id: "u", name: ["Heat-pump RTU terminal strip (typical)", "Regleta RTU BC (típica)"], info: I.RtuStrip, terms: [tm("R", "R", "R", "Unit R: 24 V hot."), tm("C", "C", "C", "Unit C: common."), tm("G", "G", "G", "Unit G: supply fan."), tm("Y1", "Y1", "Y1", "Unit Y1: compressor stage 1 (heating or cooling)."), tm("Y2", "Y2", "Y2", "Unit Y2: compressor stage 2."), tm("O", "O", "O", "Unit O: reversing valve, energized in cooling on an O-type unit."), tm("W1", "W1", "W1", "Unit W1: electric heat."), tm("OCC", "OCC", "OCC", "Unit OCC: occupied signal for ventilation.")] }],
      need: { "t.R": ["u.R"], "t.C": ["u.C"], "t.G": ["u.G"], "t.Y1": ["u.Y1"], "t.Y2": ["u.Y2"], "t.OB": ["u.O"], "t.W1": ["u.W1"], "t.OCC": ["u.OCC"] },
      calls: [["fan", "Occupied fan", ["G", "OCC"]], ["cool1", "Cool 1", ["G", "Y1", "OB", "OCC"]], ["heat1", "Heat 1", ["G", "Y1", "OCC"]], ["aux", "Heat + aux", ["G", "Y1", "Y2", "W1", "OCC"]]] }
  };
  const ok = sys => Object.fromEntries(Object.entries(SYS[sys].need).map(([l, r]) => [l, l === "s.S2" ? r[1] : r[0]]));
  const except = (sys, drop, extra) => { const w = ok(sys); (drop || []).forEach(k => delete w[k]); return Object.assign(w, extra || {}); };

  /* ---------- challenges: each starts from a wiring and a complaint ---------- */
  R.wireChallenges = [
    { id: "r-new", sys: "resGas", title: ["Fresh install: gas furnace + AC", "Instalación nueva: horno + AC"], story: ["New furnace, new condenser, new thermostat. Land every wire, then check it.", "Conecta todo y revisa."], start: {} },
    { id: "r-noc", sys: "resGas", title: ["Smart thermostat keeps going blank", "Termostato que se apaga"], story: ["\"We put in a Wi-Fi thermostat and the screen keeps dying.\" Find what's missing.", "Falta algo."], start: except("resGas", ["t.C"]) },
    { id: "r-condc", sys: "resGas", title: ["AC won't come on after a furnace swap", "AC no enciende tras cambio de horno"], story: ["\"Heat works, but the outdoor unit never starts.\" The installer says everything's landed. Run Cool, then fix it.", "La calefacción funciona, el exterior no arranca."], start: except("resGas", [], { "o.C": "b.R" }) },
    { id: "r-swap", sys: "resGas", title: ["Heat call runs the AC", "Calefacción enciende el AC"], story: ["\"It blows cold air when we turn on the heat.\" Run the calls and fix the swap.", "Sopla frío en calefacción."], start: except("resGas", [], { "t.Y": "b.W", "t.W1": "b.Y" }) },
    { id: "h-new", sys: "resHP", title: ["Fresh install: heat pump", "Instalación nueva: bomba de calor"], story: ["Two-stage heat pump with an air handler and strips. Land every wire.", "Conecta todo."], start: {} },
    { id: "h-ob", sys: "resHP", title: ["Cooling call turns on the heat strips", "Enfriamiento enciende resistencias"], story: ["\"In cooling mode it's blowing warm air and the bill doubled.\" Run Cool 1 and find the bad landing.", "En frío sopla tibio."], start: except("resHP", [], { "t.OB": "b.W1" }) },
    { id: "h-yg", sys: "resHP", title: ["Compressor runs on fan-only", "Compresor corre en solo ventilador"], story: ["\"When we set the fan to On, the outdoor unit starts too.\" Run Fan and fix it.", "Con ventilador en On arranca el exterior."], start: except("resHP", [], { "o.Y1": "b.G" }) },
    { id: "c-new", sys: "comGas", title: ["Fresh install: RTU + economizer + DCV", "Instalación nueva: RTU + economizador + DCV"], story: ["New gas/electric RTU, commercial thermostat, remote sensor in the dining room, and a CO₂ sensor for DCV. Land every wire.", "Conecta todo."], start: {} },
    { id: "c-y12", sys: "comGas", title: ["Both compressors on every call", "Ambos compresores en cada llamada"], story: ["\"Store gets freezing, then the unit shuts off.\" First-stage calls are running stage 2. Fix the staging.", "Las etapas están cruzadas."], start: except("comGas", [], { "t.Y1": "u.Y2", "t.Y2": "u.Y1" }) },
    { id: "c-occ", sys: "comGas", title: ["Stuffy all day: no ventilation", "Sin ventilación"], story: ["\"Staff say the office is stuffy by 10 a.m.\" The thermostat is in occupied mode. Run Occupied fan and find why the damper stays shut.", "El damper no abre."], start: except("comGas", ["t.OCC"]) },
    { id: "c-dcv", sys: "comGas", title: ["DCV never opens the damper", "DCV no abre"], story: ["\"Lunch rush, CO₂ alarm on the sensor display, damper sits at minimum.\" Run the CO₂ test and fix the sensor wiring.", "El damper no responde al CO₂."], start: except("comGas", [], { "x.OUT": "u.C", "x.SC": "e.CIN" }) },
    { id: "c-sens", sys: "comGas", title: ["Dining room too warm, office freezing", "Comedor caliente, oficina fría"], story: ["\"The thermostat's in the back office and ignores the dining room.\" Land the remote sensor.", "Conecta el sensor remoto."], start: except("comGas", ["s.S1", "s.S2"]) },
    { id: "p-new", sys: "comHP", title: ["Fresh install: heat-pump RTU", "Instalación nueva: RTU BC"], story: ["Heat-pump RTU with electric heat and a commercial thermostat set to O. Land every wire.", "Conecta todo."], start: {} },
    { id: "p-o", sys: "comHP", title: ["Heat pump RTU heats on a cooling call", "RTU BC calienta al enfriar"], story: ["\"It's 90 out and the unit is blowing hot air.\" Run Cool 1 and fix it.", "Sopla caliente en frío."], start: except("comHP", ["t.OB"]) }
  ];

  /* ---------- state ---------- */
  let W = null; /* { ch, sys, wires: {leftKey: rightKey}, sel, checked, timers } */
  const sysOf = () => SYS[W.sys];
  const termById = key => { const [d, k] = key.split("."); const s = sysOf(); const dev = s.left.concat(s.right).find(x => x.id === d); return dev && { dev, t: dev.terms.find(x => x.k === k) }; };
  const side = key => sysOf().left.some(d => d.id === key.split(".")[0]) ? "L" : "R";
  const load = ch => { W && (W.timers || []).forEach(clearTimeout); W = { ch: ch.id, sys: ch.sys, wires: Object.assign({}, ch.start), sel: null, checked: null, timers: [], call: null, info: null }; };

  /* ---------- simulation ---------- */
  function simulate(wires, callKeys, opt) {
    const s = sysOf(), out = { notes: [] };
    const rk = l => wires[l] ? wires[l].split(".")[1] : null;
    /* the thermostat runs if its R lands on an R and its C lands on a C */
    const tR = rk("t.R") === "R", tC = rk("t.C") === "C";
    out.stat = tR && tC ? "on" : tR ? "flicker" : "dark";
    const hot = new Set(["R"]); /* right-hand terminals carrying 24 V */
    if (tR) callKeys.forEach(k => { const w = wires["t." + k]; if (w) hot.add(w.split(".")[1] + "@" + w.split(".")[0]); });
    if (out.stat === "flicker") out.notes.push(L("No C: the thermostat screen flickers or reboots (power-stealing at best). Calls are unreliable.", "Sin C: la pantalla parpadea."));
    if (out.stat === "dark") out.notes.push(L("Thermostat has no R: it's dark and can't make any call.", "Sin R: el termostato no funciona."));
    const H = (dev, k) => k !== "R" && hot.has(k + "@" + dev);
    const st = {};
    /* outdoor / condenser loads: need their call wire on a hot terminal and their C on C */
    const loadOn = (lk) => { const w = wires[lk]; if (!w) return false; const [d, k] = w.split("."); const c = wires["o.C"]; const cOk = c && c.split(".")[1] === "C"; if (k === "R") return cOk; return H(d, k) && cOk; };
    if (W.sys === "resGas") {
      const y = H("b", "Y"), g = H("b", "G"), w1 = H("b", "W"), w2 = H("b", "W2");
      st.blower = y ? "cool speed" : g ? "fan speed" : w1 ? "heat speed (after delay)" : "off";
      st.heat = w1 && w2 ? "high fire" : w1 ? "low fire" : "off";
      if (w2 && !w1) out.notes.push(L("W2 without W1: most two-stage boards ignore it.", "W2 sin W1: la mayoría lo ignora."));
      st.cond = loadOn("o.Y") ? "running" : "off";
      if (wires["o.C"] && wires["o.C"].split(".")[1] === "R" && H("b", "Y")) out.notes.push(L("The contactor coil has 24 V on both sides (Y and R): 0 V across it, so it never pulls in.", "La bobina tiene 24 V en ambos lados: 0 V."));
      if (wires["o.Y"] && wires["o.Y"].split(".")[1] === "R") out.notes.push(L("Condenser Y on R: the compressor runs all the time, call or not.", "Y del condensador en R: corre siempre."));
    } else if (W.sys === "resHP") {
      const g = H("b", "G"), y1 = H("b", "Y1"), w1 = H("b", "W1");
      st.blower = g || y1 || w1 ? "on" : "off";
      const c1 = loadOn("o.Y1"), c2 = c1 && loadOn("o.Y2"), rv = loadOn("o.O");
      st.comp = c2 ? "stage 2" : c1 ? "stage 1" : "off";
      st.mode = st.comp === "off" ? "—" : rv ? "cooling" : "heating";
      st.strips = w1 ? "on" : "off";
    } else {
      const u = k => H("u", k);
      st.fan = u("G") ? "on" : (u("W1") ? "on (after heat delay)" : "off");
      if (W.sys === "comGas") {
        st.comp1 = u("Y1") ? "on" : "off"; st.comp2 = u("Y2") ? "on" : "off";
        if (u("Y2") && !u("Y1")) st.comp2 = "on (no stage 1!)";
        st.heat = u("W1") && u("W2") ? "high fire" : u("W1") ? "low fire" : "off";
        const co2Pow = rk("x.V24") === "R" && wires["x.V24"].startsWith("u") && rk("x.COM") === "C";
        const co2Sig = wires["x.OUT"] === "e.CIN" && wires["x.SC"] === "e.CCOM";
        if (wires["x.OUT"] && wires["x.OUT"] !== "e.CIN") out.notes.push(L("CO₂ signal isn't on the economizer's CO₂ input: DCV is blind.", "La señal de CO₂ no llega."));
        if (wires["x.V24"] && wires["x.V24"] === "e.CIN") out.notes.push(L("24 VAC on a 2–10 VDC input can damage it. Never do this.", "24 VAC en una entrada de 2–10 V puede dañarla."));
        const occ = u("OCC");
        st.damper = !st.fan.startsWith("on") ? "closed" : opt.co2 && co2Pow && co2Sig && occ ? "opening past min (DCV)" : occ ? "minimum position" : "closed (unoccupied)";
        const sOk = wires["s.S1"] && wires["s.S2"] && wires["s.S1"].startsWith("ts.") && wires["s.S2"].startsWith("ts.") && wires["s.S1"] !== wires["s.S2"];
        st.sensor = sOk ? "remote (dining room)" : (wires["s.S1"] || wires["s.S2"]) ? "error: open/short" : "built-in (back office)";
      } else {
        const rv = u("O");
        st.comp = u("Y2") && u("Y1") ? "stage 2" : u("Y1") ? "stage 1" : u("Y2") ? "stage 2 only" : "off";
        st.mode = st.comp === "off" ? "—" : rv ? "cooling" : "heating";
        st.strips = u("W1") ? "on" : "off";
        st.damper = !st.fan.startsWith("on") ? "closed" : u("OCC") ? "minimum position" : "closed (unoccupied)";
      }
    }
    out.st = st; return out;
  }
  const COMP_LABEL = { blower: ["Blower", "Ventilador"], heat: ["Gas heat", "Calor a gas"], cond: ["Condenser", "Condensador"], comp: ["Compressor", "Compresor"], mode: ["Reversing valve", "Válvula inversora"], strips: ["Heat strips", "Resistencias"], fan: ["Supply fan", "Ventilador de suministro"], comp1: ["Compressor 1", "Compresor 1"], comp2: ["Compressor 2", "Compresor 2"], damper: ["Outdoor damper", "Compuerta exterior"], sensor: ["Space sensor", "Sensor de espacio"] };
  const COMP_ICON = { blower: "🌀", fan: "🌀", heat: "🔥", cond: "❄️", comp: "⚙️", comp1: "⚙️", comp2: "⚙️", mode: "🔁", strips: "♨️", damper: "🌬️", sensor: "🌡️" };

  /* ---------- check ---------- */
  function check() {
    const s = sysOf(), res = {};
    Object.entries(s.need).forEach(([l, allowed]) => { const w = W.wires[l]; res[l] = !w ? "missing" : allowed.includes(w) ? "ok" : "wrong"; });
    if (W.wires["s.S1"] && W.wires["s.S1"] === W.wires["s.S2"]) { res["s.S1"] = res["s.S2"] = "wrong"; }
    const bad = Object.values(res).filter(v => v !== "ok").length;
    W.checked = res;
    return bad;
  }

  /* ---------- view ---------- */
  const modeOf = () => (S.rtuWireMode || "res");
  V.rtuwire = () => {
    const mode = modeOf(), chs = R.wireChallenges.filter(c => SYS[c.sys].mode === mode);
    if (!W || SYS[W.sys].mode !== mode) load(chs[0]);
    const ch = R.wireChallenges.find(c => c.id === W.ch), s = sysOf(), done = S.rtuWire || {};
    const term = (dev, t, sd) => { const key = dev.id + "." + t.k, w = sd === "L" ? W.wires[key] : null, c = W.checked && sd === "L" ? W.checked[key] : null;
      const landed = sd === "R" && Object.values(W.wires).includes(key);
      return `<button type="button" class="wt-term ${sd === "L" ? "wt-l" : "wt-r"} ${W.sel === key ? "sel" : ""} ${w || landed ? "wired" : ""} ${c ? "ck-" + c : ""}" data-key="${key}" style="--wc:${t.color}" aria-label="${esc(L(dev.name[0], dev.name[1]) + " " + t.label)}"><span class="wt-dot"></span><b>${esc(t.label)}</b></button>`; };
    const col = (devs, sd) => devs.map(d => `<div class="wt-dev"><div class="wt-dname">${esc(L(d.name[0], d.name[1]))}</div>${d.terms.map(t => term(d, t, sd)).join("")}</div>`).join("");
    const info = W.info ? termById(W.info) : null;
    return `<main class="page rtu-wire">${A.head(L("Wiring trainer", "Entrenador de cableado"), "#/rtu")}
      <div class="wt-modes" role="tablist">${[["res", "🏠", L("Residential", "Residencial")], ["com", "🏢", L("Commercial", "Comercial")]].map(([m, i, n]) => `<button type="button" role="tab" aria-selected="${mode === m}" class="${mode === m ? "sel" : ""}" data-mode="${m}">${i} ${n}</button>`).join("")}</div>
      <div class="wt-chs">${chs.map(c => `<button type="button" class="wt-ch ${c.id === W.ch ? "sel" : ""} ${done[c.id] ? "done" : ""}" data-ch="${c.id}">${done[c.id] ? "✓ " : ""}${esc(L(c.title[0], c.title[1]))}</button>`).join("")}</div>
      <section class="card wt-story"><div class="eyebrow">${esc(L(s.name[0], s.name[1]))} · ${L("typical", "típico")}</div><b>${esc(L(ch.title[0], ch.title[1]))}</b><p class="sm">${esc(L(ch.story[0], ch.story[1]))}</p><p class="sm muted">${esc(L(s.blurb[0], s.blurb[1]))}</p></section>
      <p class="sm muted wt-hint">${W.sel ? L("Now tap where it lands on the right. Tap a wired terminal to see what it does or remove it.", "Ahora toca dónde llega.") : L("Tap a terminal on the left, then where it lands on the right. Or drag. Every tap explains the terminal.", "Toca un borne a la izquierda y luego su destino.")}</p>
      <div class="wt-board" id="wtBoard"><svg class="wt-wires" id="wtSvg" aria-hidden="true"></svg>
        <div class="wt-col wt-left">${col(s.left, "L")}</div><div class="wt-col wt-right">${col(s.right, "R")}</div></div>
      <section class="card wt-info" id="wtInfo">${info ? `<div class="eyebrow">${esc(L(info.dev.name[0], info.dev.name[1]))} · ${esc(info.t.label)}</div><p class="sm">${esc(info.t.info)}</p>${side(W.info) === "L" && W.wires[W.info] ? `<button type="button" class="btn sm" id="wtUn">${L("Remove this wire", "Quitar este cable")}</button>` : ""}` : `<p class="sm muted">${L("Tap any terminal to learn what it does and why.", "Toca cualquier borne para aprender qué hace.")}</p>`}</section>
      <div class="wt-actions"><button type="button" class="btn primary" id="wtCheck">${ico("check", 18)} ${L("Check wiring", "Revisar")}</button><button type="button" class="btn" id="wtReset">${L("Reset", "Reiniciar")}</button></div>
      <div id="wtResult">${W.result || ""}</div>
      <h3 class="sec-h">${L("Run a call", "Probar una llamada")}</h3>
      <div class="wt-calls">${s.calls.map(([id, n]) => `<button type="button" class="btn wt-call ${W.call === id ? "sel" : ""}" data-call="${id}">${esc(n)}</button>`).join("")}</div>
      <section class="card wt-unit" id="wtUnit">${unitHtml()}</section>
      ${mode === "com" ? `<section class="card sm wt-bas"><div class="eyebrow">BAS</div><p>${esc(I.BAS)}</p></section>` : ""}
      <p class="sm muted">${L("Wire colors follow the common convention (R red, C blue or black, G green, Y yellow, W white, O orange), but colors aren't a rule: always go by the letter and the equipment's wiring diagram. Terminal names vary by brand. Times in the animation are shortened.", "Los colores son convención, no regla.")} <a href="#/credits">${L("Sources", "Fuentes")}</a></p>
    </main>`;
  };
  function unitHtml() {
    const s = sysOf();
    if (!W.call) return `<p class="sm muted">${L("Pick a call to see what the equipment does with your wiring.", "Elige una llamada.")}</p>`;
    const callDef = s.calls.find(c => c[0] === W.call);
    const act = simulate(W.wires, callDef[2], callDef[3] || {});
    const want = simulate(ok(W.sys), callDef[2], callDef[3] || {});
    const rows = Object.keys(want.st).map(k => { const a = act.st[k], e = want.st[k], good = a === e;
      return `<div class="wt-comp ${a && a !== "off" && a !== "—" && !/^closed/.test(a) ? "on" : ""} ${good ? "" : "bad"}" data-c="${k}"><span class="wt-ci" aria-hidden="true">${COMP_ICON[k]}</span><span class="grow"><b>${esc(L(COMP_LABEL[k][0], COMP_LABEL[k][1]))}</b><small>${esc(a || "off")}${good ? "" : ` · ${L("should be", "debería")}: ${esc(e)}`}</small></span>${good ? `<span class="ok">✓</span>` : `<span class="bad">✗</span>`}</div>`; }).join("");
    const allGood = act.stat === "on" && Object.keys(want.st).every(k => act.st[k] === want.st[k]);
    const stat = `<div class="wt-stat ${act.stat}">${act.stat === "on" ? "🟢 " + L("Thermostat powered", "Termostato encendido") : act.stat === "flicker" ? "🟠 " + L("Thermostat flickering (no C)", "Parpadea (sin C)") : "⚫ " + L("Thermostat dark", "Termostato apagado")} · ${L("calling", "llamando")}: <b>${callDef[2].map(k => k === "OB" ? "O/B" : k).join(" + ")}</b></div>`;
    return `${stat}<div class="wt-comps">${rows}</div>${act.notes.map(n => `<p class="sm note">${esc(n)}</p>`).join("")}<p class="sm ${allGood ? "ok" : "bad"}"><b>${allGood ? L("Equipment responds correctly to this call.", "La unidad responde bien.") : L("Something's off: compare what ran with what should have.", "Algo está mal.")}</b></p>`;
  }

  /* ---------- wires drawing ---------- */
  function draw() {
    const board = $("#wtBoard"), svg = $("#wtSvg"); if (!board || !svg) return;
    const bb = board.getBoundingClientRect(); svg.setAttribute("viewBox", `0 0 ${bb.width} ${bb.height}`); svg.setAttribute("width", bb.width); svg.setAttribute("height", bb.height);
    const pt = (key, sd) => { const el = board.querySelector(`[data-key="${key}"]`); if (!el) return null; const r = el.getBoundingClientRect(); return { x: (sd === "L" ? r.right : r.left) - bb.left, y: r.top + r.height / 2 - bb.top }; };
    const hotL = new Set();
    if (W.call) { const c = sysOf().calls.find(x => x[0] === W.call); c[2].forEach(k => hotL.add("t." + k)); hotL.add("t.R");
      Object.entries(W.wires).forEach(([l, r]) => { if (!l.startsWith("t.") && Object.entries(W.wires).some(([l2, r2]) => r2 === r && hotL.has(l2) && l2 !== "t.C")) hotL.add(l); }); }
    svg.innerHTML = Object.entries(W.wires).map(([l, r]) => { const a = pt(l, "L"), b = pt(r, "R"); if (!a || !b) return ""; const t = termById(l); const c = W.checked ? W.checked[l] : null; const dx = Math.max(30, (b.x - a.x) * .5);
      return `<path d="M${a.x} ${a.y} C${a.x + dx} ${a.y} ${b.x - dx} ${b.y} ${b.x} ${b.y}" class="wt-w ${hotL.has(l) && !A.reduced() ? "hot" : ""} ${c ? "ck-" + c : ""}" style="stroke:${t.t.color}"/>`; }).join("") + (W.drag ? `<path d="M${W.drag.ax} ${W.drag.ay} L${W.drag.x} ${W.drag.y}" class="wt-w drag" style="stroke:${W.drag.c}"/>` : "");
  }
  function connect(a, b) {
    const [l, r] = side(a) === "L" ? [a, b] : [b, a];
    if (side(l) !== "L" || side(r) !== "R") return false;
    W.wires[l] = r; W.checked = null; W.result = ""; W.sel = null; W.info = l;
    try { Sound.sfx && Sound.sfx("click"); } catch (e) {}
    return true;
  }
  const rerender = () => { const y = window.scrollY, v = $("#view") && $("#view").scrollTop; A.render(); window.scrollTo(0, y); if ($("#view") && v != null) $("#view").scrollTop = v; };

  A.bind.rtuwire = () => {
    requestAnimationFrame(draw);
    document.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => { S.rtuWireMode = b.dataset.mode; A.save(); W = null; A.render(); });
    document.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { load(R.wireChallenges.find(c => c.id === b.dataset.ch)); rerender(); });
    document.querySelectorAll("[data-call]").forEach(b => b.onclick = () => { W.call = W.call === b.dataset.call ? null : b.dataset.call; try { Sound.sfx && Sound.sfx("click"); } catch (e) {} rerender(); });
    const un = $("#wtUn"); if (un) un.onclick = () => { delete W.wires[W.info]; W.checked = null; rerender(); };
    $("#wtReset").onclick = () => { load(R.wireChallenges.find(c => c.id === W.ch)); rerender(); };
    $("#wtCheck").onclick = () => {
      const bad = check(), ch = R.wireChallenges.find(c => c.id === W.ch);
      if (!bad) { const first = !(S.rtuWire || (S.rtuWire = {}))[ch.id]; S.rtuWire[ch.id] = Date.now(); if (first) A.addXP(40); A.save();
        W.result = `<section class="card wt-pass"><b>✓ ${L("Wired right.", "Bien cableado.")}</b> ${first ? "+40 XP. " : ""}${L("Now run each call below and watch the equipment respond.", "Ahora prueba cada llamada.")}</section>`;
        try { Sound.sfx("correct", { streak: 3 }); } catch (e) {}
        if (!W.call) W.call = sysOf().calls[1][0];
      } else {
        const miss = Object.entries(W.checked).filter(([, v]) => v === "missing").length, wrong = Object.entries(W.checked).filter(([, v]) => v === "wrong").map(([k]) => termById(k)).map(x => L(x.dev.name[0], x.dev.name[1]).split(" (")[0] + " " + x.t.label);
        W.result = `<section class="card wt-fail"><b>${bad} ${L(bad === 1 ? "problem" : "problems", "problemas")}.</b> ${miss ? `${miss} ${L("not landed", "sin conectar")}. ` : ""}${wrong.length ? `${L("Wrong terminal", "Borne equivocado")}: ${esc(wrong.join(", "))}. ` : ""}${L("Red wires are wrong, dashed rings are missing. Run a call to see the symptom.", "Rojo = mal; anillo punteado = falta.")}</section>`;
        try { Sound.sfx("wrong"); } catch (e) {}
      }
      rerender();
      if (!bad) setTimeout(() => { const el = $("#wtResult"); el && A.sparkAt && A.sparkAt(el, 16); }, 60);
    };
    const board = $("#wtBoard"); if (!board) return;
    let down = null;
    board.querySelectorAll(".wt-term").forEach(el => {
      el.addEventListener("pointerdown", e => { down = { key: el.dataset.key, x: e.clientX, y: e.clientY, moved: false }; if (side(el.dataset.key) === "L") { try { el.setPointerCapture(e.pointerId); } catch (x) {} } });
      el.addEventListener("pointermove", e => { if (!down || down.key !== el.dataset.key || side(down.key) !== "L") return; if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10) { down.moved = true; const bb = board.getBoundingClientRect(), r = el.getBoundingClientRect(); W.drag = { ax: r.right - bb.left, ay: r.top + r.height / 2 - bb.top, x: e.clientX - bb.left, y: e.clientY - bb.top, c: termById(down.key).t.color }; draw(); } });
      el.addEventListener("pointerup", e => {
        if (!down) return; const d = down; down = null; W.drag = null;
        if (d.moved) { const tgt = document.elementFromPoint(e.clientX, e.clientY), t = tgt && tgt.closest && tgt.closest(".wt-term"); if (t && side(t.dataset.key) === "R" && connect(d.key, t.dataset.key)) return rerender(); draw(); return; }
        const key = el.dataset.key;
        if (W.sel && W.sel !== key && side(W.sel) !== side(key)) { connect(W.sel, key); return rerender(); }
        W.sel = W.sel === key ? null : key; W.info = key; rerender();
      });
    });
    window.removeEventListener("resize", A._wtResize || (() => {})); A._wtResize = () => draw(); window.addEventListener("resize", A._wtResize);
  };
  R.wireSystems = SYS;
})();
