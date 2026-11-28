/* v74 Rooftop Units course, part 1: the whole system, piece by piece.
   Every lesson: how it works, why it exists, how it ties into the rest of the unit, and a real service call.
   Facts checked against manufacturer docs (Carrier 48TC, Trane help center, Honeywell 63-2700) - see RTU.sources in rtu.js. */
(function () {
  const T = (en, es) => ({ en, es: es || en });
  const YT = (id, title, channel, extra) => Object.assign({ id, title, channel, url: "https://www.youtube.com/watch?v=" + id }, extra || {});
  const R = window.RTU = window.RTU || {};
  R.T = T; R.YT = YT;
  R.videos = {
    rtuWorks: YT("zltAGxk-qSU", "Rooftop Units explained - RTU working principle hvac", "The Engineering Mindset"),
    rtuSlip: YT("4TKSCJw543o", "How a Packaged Rooftop Unit Works", "Slipstream"),
    rtuMep: YT("0XDOoybvXj0", "Rooftop Packaged HVAC Units Explained", "MEP Academy"),
    reliatel: YT("SxHNFCJP0jM", "Reliatel Training", "Mr. Mechanical BAS"),
    traneTest: YT("MLBa0VWRplY", "Trane RTU Test Mode", "HVAC SMITH"),
    prodigy: YT("7GqfCRAnGgM", "Prodigy® 2.0 Controller Basic Navigation", "Lennox Commercial Channel"),
    yorkLite: YT("6bluW5ejsGY", "Johnson Controls York Simplicity Lite Board - Ignition control lockout (9 flash code) explained", "HVAC Whisperer"),
    yorkSmart: YT("2q9rgJVS05U", "York Smart Board - Commissioning (Quick start menu)", "HVAC Whisperer"),
    carrierIcp: YT("CQ6KkeX4opE", "Internal Control Fault....Carrier/ICP RTU No Heat Service Call.", "Ryan Hughes HVAC"),
    carrierStart: YT("txJYpyE6qY4", "Initial System Start-Up #1: Introduction & Quick Set Checklist", "Carrier Commercial HVAC"),
    boardHow: YT("2bbZbrHIX2w", "How Does the Furnace Control Board Work? – HVAC Training", "Pioneer HVAC Controls"),
    noHeatPkg: YT("x6prNQx_1gw", "NO HEAT? Top 10 Problems on a Gas Furnace Package Unit!", "AC Service Tech LLC"),
    gasHeat: YT("zgodIu2UiAo", "Mastering Gas Heat in 10 Minutes", "Taddy Digest"),
    flame: YT("AQe82hrApao", "Understanding Flame Rectification on Gas Furnaces! Explanation, Testing, Flame Rod, Ground Issues!", "AC Service Tech LLC"),
    limits: YT("3AhF0TD4oBk", "Quickly Testing Gas Furnace Safety/Limit Switches!", "AC Service Tech LLC"),
    rollout: YT("fWC2smK9hvg", "Flame Rollout!!! Finding the Cause! EP44", "Nighthawk HVAC"),
    freeze: YT("j7BPsvJDU-c", "Diagnosing Frozen Coils: Understanding Freeze Stats, Damper Systems & Bypass Issues", "HVAC School"),
    econFund: YT("3FtF0ht32-A", "Economizers: Fundamentals (1 of 4)", "Tec Tube"),
    jadeSetup: YT("OxY4mjKF5IU", "Economizers: Honeywell JADE Controller Setup (2 of 4)", "Tec Tube"),
    jadeBasic: YT("dZUwEfqmDoM", "Economizer Controller Series: Honeywell JADE Basic Setup", "Slipstream"),
    belimoZip: YT("AmS6Gl6lFv0", "Belimo ZIP Economizer", "Belimo"),
    econTrouble: YT("Ybc6MnknGo0", "Economizer Troubleshooting", "David Harty"),
    yorkEcon: YT("E5JWiRupwrU", "YORK - Johnson Controls ROOFTOP - Economizer Module", "HVAC Whisperer"),
    ladder: YT("RMvjVubDfnc", "Electrical Circuit Basics Part 2 - Intro to Ladder Diagrams", "HVAC School"),
    readDiag: YT("3pIqbjv1MTQ", "How to Read Wiring Diagrams for HVAC Equipment", "MEP Academy"),
    tstat: YT("PqZd6YeLQ_A", "Honeywell Thermostat Instructions, Wire Terminals, Functions, Color Code! Furnace and AC! Heat Pump!", "AC Service Tech LLC"),
    rtuTrouble: YT("4NwpfIniI9M", "Commercial Rooftop Units Troubleshooting- Fall 2020", "Gustave A. Larson Company"),
    carrierNoHeat: YT("chc0Hifh68U", "Carrier RTU Not Heating • More Wrong Than I Thought", "HVACR Survival"),
    yorkNoHeat: YT("R1NJzA-GPqE", "HVAC Emergency Service Call: York RTU No Heat (Commercial Packaged RoofTop Unit) Furnace Not Heating", "Jumper man Tech"),
    txv: YT("M-Z72kAPTbM", "TXV Diagnosis: Superheat, Subcool & Split Temps", "HVAC School"),
    metering: YT("-4ZPUkxYkLo", "HVAC Metering Device Types: EEV, TXV, TEV, Piston, Capillary Tubing! Function, Location, Problems!", "AC Service Tech LLC"),
    ecoBlue: YT("RgCMe6y3MxA", "WeatherMaker® 48/50FC and WeatherMaster® 48/50GC Outdoor Packaged Units with EcoBlue™ Technology", "Carrier Commercial HVAC")
  };
  const VD = R.videos;

  /* Builders */
  R.S = (kicker, title, body, x) => Object.assign({ kicker: T(kicker), title: T(title), body: body.map(b => T(b)) }, x ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typeof v === "string" && k !== "visual" ? T(v) : v])) : {});
  R.C = (title, complaint, check, readings, cause, fix, why) => ({ title: T(title), complaint: T(complaint), check: T(check), readings: T(readings), cause: T(cause), fix: T(fix), why: T(why) });
  /* Q(question, [[right], [wrong, whyWrong], ...], why, tip, ref): right answer listed first; players shuffle the order. */
  R.Q = (q, a, why, tip, ref) => ({ q: T(q), a: a.map(x => T(x[0])), c: 0, why: T(why), wrong: a.map(x => x[1] ? T(x[1]) : null), tip: T(tip), ref: ref || "HVAC Ready RTU course" });
  R.order = [];
  R.add = (id, icon, title, titleEs, minutes, steps, recap, check) => {
    const L = window.LESSONS || (window.LESSONS = {});
    const teach = { minutes, steps, recap: recap.map(r => T(r)), check };
    L[id] = { module: "rtu", rtu: true, icon, minutes, title: T(title, titleEs), enOnly: true, videoUrl: null,
      intro: steps[0].body[0],
      sections: steps.map(s => ({ h: s.title, p: { en: s.body.map(b => b.en).join(" ") + (s.case ? " Service call: " + s.case.complaint.en + " " + s.case.cause.en + " " + s.case.fix.en : "") + (s.tip ? " Tip: " + s.tip.en : "") } })),
      keyPoints: { en: recap }, cards: {}, check, teach, rewritten: true };
    if (!R.order.includes(id)) R.order.push(id);
  };
  const { S, C, Q } = R;

  /* ---------------- 1. The whole system ---------------- */
  R.add("rtu-system", "🏢", "The RTU as one system", "La unidad de techo como un sistema", 11, [
    S("Start here", "Four machines in one steel box", [
      "A packaged rooftop unit (RTU) puts a whole HVAC system in one cabinet: an air handler (filters, evaporator coil, supply blower), a condensing unit (compressor, condenser coil, condenser fan), a heat source (gas burners and heat exchanger, electric strips, or a heat pump circuit), and a ventilation section (outdoor-air damper or economizer). A control board ties them together.",
      "Why package it? Commercial buildings have flat roofs and limited floor space. One factory-built, factory-charged unit sits on a curb over the ductwork, ships tested, and can be swapped by crane without opening the building. The trade-off: everything lives outdoors, so sun, rain, wind, birds and roof traffic beat on it every day."
    ], { visual: "rtuCutaway", video: VD.rtuWorks }),
    S("Follow the air", "The air path is the backbone", [
      "Return air comes up from the building through the curb. Outdoor air comes in through the hood. The two mix in the return section, pass through the filters, then the evaporator coil, then the supply blower, then (on gas/electric units) over the heat exchanger, and finally drop through the supply opening into the ducts.",
      "Why this order matters: the blower pulls air through the coil, so the coil section runs under negative pressure. That's why the condensate drain needs a trap. And because the heat exchanger sits downstream of the blower, any airflow problem shows up as a heating problem (high limit trips) as fast as it shows up as a cooling problem (frozen coil)."
    ], { analogy: "The blower is the heart. Every other section either conditions the blood or depends on it moving. Weak heart, sick body, no matter how good the organs are.",
      tip: "Before you touch a meter on a no-heat or no-cool, pull the filter door and look at the filters and belt. A large share of RTU calls start right there." }),
    S("Follow the heat", "Two jobs: move heat in or out", [
      "In cooling, the refrigeration circuit picks heat up at the evaporator and dumps it outside at the condenser. In heating, a gas unit makes heat by burning fuel inside a sealed heat exchanger; the supply air never touches the flame or the flue gas. A heat pump RTU reverses the refrigerant flow instead.",
      "The tie-in: the same blower serves both modes, the same 24 V control circuit starts both, and the same economizer can trim either one. A fault in a shared part (blower, transformer, board, thermostat) kills both heat and cool. A fault in a mode-only part (gas valve, compressor contactor) kills only one. Use that to narrow the search fast."
    ], { case: C("Shared part or mode part?", "Restaurant manager: \"No heat this morning, and yesterday afternoon the AC was weak too.\"", "Asked what still works, then checked the indoor blower: it was not running in any mode.", "24 V present at G and C on the unit terminal strip; 0 V across the blower relay contacts output side; belt intact; motor hot to the touch, thermal overload open.", "Seized supply-fan motor bearings tripped the motor's internal overload.", "Replaced the motor, set belt tension and pulley alignment, checked amps against the nameplate.", "The blower is shared by both modes, so one dead motor caused both complaints.") }),
    S("Follow the controls", "The control circuit is the referee", [
      "A 24 V transformer powers the control circuit. The thermostat (or a building automation system) asks for G (fan), Y1/Y2 (cooling stages) and W1/W2 (heating stages). Safeties sit in the path and must be closed. The unit board turns the requests into contactor, relay and ignition commands, and enforces timers.",
      "Why the timers? Compressors need minimum off times so pressures equalize before restart, and gas heat needs purge and fan delays so the heat exchanger isn't blown cold or overheated. If something seems to \"wait\" for no reason, a timer is often doing its job."
    ], { visual: "rtuLadder", video: VD.rtuSlip }),
    S("Brands and families", "Same physics, different nameplates", [
      "Bryant and Carrier are one family (so is ICP: Heil, Tempstar, Comfortmaker). Trane and American Standard are one family. Lennox, York (Johnson Controls), Rheem/Ruud, and Goodman/Daikin round out the common nameplates you'll see on light commercial roofs.",
      "Inside a family, the boards, parts and wiring are often shared, so a Bryant tech manual answer usually applies to the Carrier twin. Across families the sequence is the same, but the controller names, test modes and flash codes are not. The unit's own wiring diagram and label are the final word."
    ], { tip: "Photograph the rating plate and the inside of the control-panel door on every new unit you meet. The model number tells you the IOM to download, and the door label usually carries the wiring diagram and the code chart." })
  ], [
    "An RTU is an air handler, condensing unit, heat section and ventilation section in one cabinet.",
    "Air path: return + outdoor air mix → filters → evaporator → blower → heat exchanger → supply.",
    "The evaporator section runs under negative pressure, which is why the drain needs a trap.",
    "Shared parts (blower, transformer, board, thermostat) can kill both heat and cool; mode parts kill one.",
    "Families share parts (Carrier/Bryant/ICP; Trane/American Standard). The unit's own diagram is the final word."
  ], [
    Q("An RTU has no heat AND no cooling. Which part is the best first suspect?", [["A part shared by both modes, like the blower, transformer, or control board"], ["The gas valve", "The gas valve only affects heating, so it can't explain the dead cooling."], ["The compressor contactor", "The contactor only affects cooling, so it can't explain the missing heat."], ["The flame sensor", "A flame sensor problem only affects heating."]], "When two modes fail together, look at what they share: power, the 24 V circuit, the board, the thermostat, and the supply blower.", "Ask the customer what still works before you open a panel. Their answer splits the unit in half for you.", "Typical RTU sequence of operation"),
    Q("Why does an RTU condensate drain need a trap?", [["The coil section is under negative pressure, so without a trap air gets pulled in and water can't drain"], ["To keep sewer gas out of the roof", "RTU drains usually run to the roof, not a sewer; the trap is about fan suction."], ["To add back pressure so the pump works", "Most RTUs drain by gravity; there's no pump to help."], ["Code requires it only on heat pumps", "Every draw-through coil needs a proper trap, heat pump or not."]], "The blower pulls air through the evaporator, so the drain pan sits in a negative-pressure box. A correctly sized trap holds a water seal so the pan can empty against that suction.", "If a pan is full but the line outside is dry, suspect a missing, dried-out, or undersized trap before you blame the float switch.", "Manufacturer IOM condensate instructions"),
    Q("Which pair is the same manufacturer family?", [["Trane and American Standard"], ["Carrier and Lennox", "Carrier and Lennox are separate companies."], ["York and Rheem", "York is Johnson Controls; Rheem is a different company."], ["Bryant and Goodman", "Bryant is Carrier's family; Goodman is Daikin's."]], "Trane and American Standard are both Trane Technologies brands, and their packaged units share controls like ReliaTel and Symbio.", "When you can't find a manual under one nameplate, search the twin brand's model.", "Manufacturer brand ownership"),
    Q("A unit seems to 'wait' about five minutes before the compressor starts after a power reset. What's the most likely explanation?", [["A built-in anti-short-cycle or startup timer"], ["The contactor is welded", "A welded contactor would run the compressor immediately, not delay it."], ["The refrigerant is low", "Low charge doesn't create a clean time delay before start."], ["The economizer is stuck closed", "A closed economizer doesn't delay compressor start."]], "Unit controls hold compressors off for a minimum time so pressures equalize and the motor isn't restarted against high head. It looks like a fault but it's protection.", "Read the sequence of operation in the IOM so you know the timers before you start the clock on a 'no cool.'", "Typical RTU control timers")
  ]);

  /* ---------------- 2. Airflow ---------------- */
  R.add("rtu-airflow", "🌀", "Airflow: blower, belts, filters, static", "Flujo de aire: ventilador, bandas, filtros, estática", 12, [
    S("Why airflow comes first", "Every section depends on the right CFM", [
      "Cooling equipment is designed around roughly 350 to 450 CFM per ton (400 is the common rule of thumb). Gas heat is designed around a temperature rise range printed on the rating plate. Too little air freezes coils and trips limits; too much air hurts dehumidification and can cause noise and water blow-off.",
      "Airflow is set by the blower speed and fought by the duct system's resistance, measured as external static pressure (ESP) in inches of water column. Check total ESP against the fan table in the IOM to find where the blower is really running."
    ], { video: VD.rtuMep }),
    S("Belt drive and direct drive", "How the blower is driven, and why it matters", [
      "Many 3 to 25 ton RTUs use a belt-drive blower with an adjustable motor sheave. Opening the sheave slows the fan; closing it speeds it up. Newer units often use direct-drive ECM or VFD-driven fans programmed through the unit controller.",
      "Belts wear and stretch, so they slip, squeal and glaze. A slipping belt cuts CFM even though the motor still runs and draws near-normal amps. Belt tension, sheave alignment and bearing condition are part of every PM, not an extra."
    ], { case: C("Belt glazed, limit trips", "Office tenant: \"The heat runs for a few minutes, then blows cool air, then comes back on.\"", "Watched a full heat cycle; the burners lit, shut down after a few minutes, the blower kept running, then the burners relit. Opened the blower section.", "Temperature rise measured at about 20°F above the nameplate maximum before the burners dropped; blower RPM low by eye; belt shiny and loose, rides low in the sheave.", "A glazed, under-tensioned belt slipped and cut airflow, so the heat exchanger overheated and the high limit opened.", "Replaced the belt, set tension and alignment, measured rise back within the nameplate range, checked filters.", "The limit is doing its job. Low airflow means the heat stays in the heat exchanger instead of leaving with the air."),
      tip: "Check belt tension with a gauge or the manufacturer's deflection spec, not with your thumb. Overtight belts kill bearings fast." }),
    S("Filters and the coil", "Clean air in, rated air through", [
      "Filters protect the coil, but a loaded filter is a restriction. So is a dirty evaporator coil, which a filter swap won't fix. Measure the pressure drop across the filter and the coil; a big jump from last visit tells the story even before you see the dirt.",
      "Tie-in to refrigeration: low airflow across the evaporator drops suction pressure and coil temperature. Below freezing, ice builds, airflow falls further, and the freeze stat or low-pressure switch eventually stops the compressor. Fix airflow before you touch the charge."
    ], { analogy: "Charging a unit with low airflow is like adjusting a car's fuel mixture with a clogged air filter. You'll tune it perfectly to the wrong condition." }),
    S("Measuring it", "Rise, split and static", [
      "Heating: temperature rise = supply temperature minus return temperature, measured out of sight of the heat exchanger's radiant heat. It must sit inside the nameplate range. Cooling: the temperature split across the coil is often roughly 18 to 22°F at normal indoor humidity, lower when it's humid. Split is a clue, not a spec.",
      "Static: measure return static (negative) and supply static (positive) at the unit; add the absolute values for total external static, then read the fan table for CFM at that RPM. That number settles most airflow arguments."
    ], { tip: "On downflow units, drill test ports in the duct just outside the curb when the cabinet has none. Plug them when you leave." })
  ], [
    "Design airflow: about 350–450 CFM per ton in cooling; gas heat must hold the nameplate temperature rise.",
    "External static pressure plus fan RPM and the fan table give you real CFM.",
    "Slipping belts, loaded filters and dirty coils are the big three airflow killers.",
    "Low airflow trips heating limits and freezes cooling coils. Fix airflow before charge."
  ], [
    Q("A gas RTU's rise is well above the nameplate range and the high limit keeps tripping. What do you check first?", [["Airflow: filters, belt, blower, dampers, coil"], ["Replace the high limit", "The limit is reporting a real overheat. Replacing it hides the problem."], ["Raise the manifold pressure", "More gas makes the overheat worse."], ["Add refrigerant", "Charge has nothing to do with gas-heat temperature rise."]], "High rise means not enough air is carrying the heat away. The limit opening is the symptom, low airflow is the cause.", "Measure rise before and after your airflow fix so the invoice shows proof.", "Rating plate temperature rise; Carrier 48TC IGC limit fault notes"),
    Q("Which measurement turns fan RPM into actual CFM?", [["Total external static pressure read against the fan table"], ["Supply air temperature", "Temperature doesn't tell you volume."], ["Compressor amps", "Compressor amps say nothing about blower CFM."], ["Suction pressure", "Suction responds to airflow but can't measure it."]], "Fan tables list CFM for a given RPM at a given external static, so static plus RPM pins down airflow.", "Write the static readings on the service ticket so the next tech can compare.", "Manufacturer fan performance tables"),
    Q("A belt-drive blower motor draws close to normal amps, but airflow is low and the belt squeals at start. Why?", [["The belt is slipping, so the fan turns slower than the motor demands"], ["The motor is single-phasing", "Single-phasing usually shows high amps and humming, not squeal with normal amps."], ["The capacitor is weak", "Many belt-drive RTU blower motors are three-phase with no capacitor, and slip is the classic squeal."], ["The economizer is closed", "Damper position doesn't make a belt squeal."]], "A slipping belt lets the fan wheel lag the motor. The motor still works, so amps look normal, but CFM falls.", "Look for black belt dust inside the blower section. It's a slip-and-wear witness.", "Belt-drive PM practice"),
    Q("Why should you fix low airflow before adjusting charge on a frozen coil?", [["Low airflow lowers suction and coil temperature, so the charge readings are taken at the wrong condition"], ["Refrigerant can't be added in winter", "Season has nothing to do with it."], ["Charge doesn't affect freezing", "Low charge can freeze a coil too, which is why you rule out airflow first."], ["The TXV must be replaced first", "Nothing points to the TXV until airflow and charge are verified."]], "Superheat and subcooling only mean something at proper airflow. Correct the air, let it stabilize, then read the circuit.", "Thaw the coil completely before taking readings. Partially iced coils give garbage numbers.", "Refrigerant charging practice")
  ]);
})();
