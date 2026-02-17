/* --- AION: DER EXODUS --- */

let debris = [];
let animTime = 0;
let researchY = 0;
let escortY = 0;
const metaPrices = {hullPlating: 15, startingBattery: 10};

const gameData = {
  storyFlags: {},
  triggeredEvents: [],
  triggeredPlanets: [],
  sessionTime: 0,
  resources: {
    energy: 0,
    matter: 0,
    research: 0,
    bio: 0,
    totalEnergyCollected: 0,
    neuralFragments: 0,
  },
  metaUpgrades: {
    hullPlating: 0,
    startingBattery: 0,
  },
  hull: 100,
  maxHull: 100,
  baseHullDecay: 0.6,
  currentTab: "energy",
  lastTick: Date.now(),
  isGameOver: false,

  buildings: {
    solar: {
      id: "solar",
      category: "energy",
      name: "Solar-Sail",
      cost: {energy: 15},
      baseCost: {energy: 15},
      prod: {energy: 1},
      count: 0,
      desc: "Collects Lightphotons.",
    },
    battery: {
      id: "battery",
      category: "energy",
      name: "Condensator",
      cost: {energy: 100},
      baseCost: {energy: 100},
      prod: {energy: 4},
      count: 0,
      desc: "Stabilizing Flux.",
    },
    drone: {
      id: "drone",
      category: "energy",
      name: "Maintenance-Bot",
      cost: {energy: 500},
      baseCost: {energy: 500},
      prod: {energy: 15},
      count: 0,
      desc: "Automatic maintenance.",
    },
    fusion: {
      id: "fusion",
      category: "energy",
      name: "Micro-Fusion",
      cost: {energy: 2000},
      baseCost: {energy: 2000},
      prod: {energy: 60},
      count: 0,
      desc: "Highly efficient energy source.",
    },
    collector: {
      id: "collector",
      category: "engineering",
      name: "Stardust collector",
      cost: {energy: 150},
      baseCost: {energy: 150},
      prod: {matter: 2},
      count: 0,
      desc: "Extracts matter.",
    },
    collector2: {
      id: "collector2",
      category: "engineering",
      name: "Stardust Refinery",
      cost: {energy: 300},
      baseCost: {energy: 300},
      prod: {matter: 4},
      count: 0,
      desc: "Refines matter.",
    },
    repairBot: {
      id: "repairBot",
      category: "engineering",
      name: "Repair-Drone",
      cost: {matter: 50},
      baseCost: {matter: 50},
      prod: {hull: 0.5},
      count: 0,
      desc: "Repairs the hull over time.",
    },
    repairOptimizer: {
      id: "repairOptimizer",
      category: "engineering",
      name: "Nano-Shipyard 1",
      cost: {matter: 150},
      baseCost: {matter: 150},
      prod: {repairBuff: 0.1},
      count: 0,
      desc: "Optimizes repair processes. +10% drone efficiency per level.",
    },
    repairOptimizer2: {
      id: "repairOptimizer2",
      category: "engineering",
      name: "Nano-Shipyard 2",
      cost: {matter: 150},
      baseCost: {matter: 150},
      prod: {repairBuff: 0.1},
      count: 0,
      desc: "Optimizes repair processes. +10% drone efficiency per level.",
    },
    collectorShip: {
      id: "collectorShip",
      category: "engineering",
      name: "Collector Escort",
      cost: {energy: 50000, matter: 10000},
      baseCost: {energy: 50000, matter: 10000},
      prod: {matterMultiplier: 2},
      count: 0,
      maxCount: 3,
      desc: "A specialized escort ship that doubles the yield of all matter collectors.",
    },
    researchVessel: {
      id: "researchVessel",
      category: "research",
      name: "Research Vessel",
      cost: {matter: 500},
      baseCost: {matter: 500},
      prod: {research: 10},
      count: 0,
      desc: "Explores data and increases research output.",
    },
    energyEfficiency: {
      id: "energyEfficiency",
      category: "research",
      name: "Flux-Optimizing",
      cost: {research: 500},
      baseCost: {research: 500},
      prod: {energyCostRed: 0.2},
      count: 0,
      desc: "Optimizes energy lines. All energy costs reduced by 20%.",
    },
    matterEfficiency: {
      id: "matterEfficiency",
      category: "research",
      name: "Molekular-Recycling",
      cost: {research: 500},
      baseCost: {research: 500},
      prod: {matterCostRed: 0.2},
      count: 0,
      desc: "Improves material utilization. All material costs -20%.",
    },
    decayReduction: {
      id: "decayReduction",
      category: "research",
      name: "Structural Integrity Field",
      cost: {research: 25000},
      baseCost: {research: 25000},
      prod: {decayBuff: 0.1},
      count: 0,
      desc: "Projects a stabilizing field around the hull. Reduces decay rate by 10%.",
    },
    crewEngineer: {
      id: "crewEngineer",
      category: "bio",
      name: "Bio-Mechanical Engineer",
      cost: {bio: 150, energy: 500},
      baseCost: {bio: 150, energy: 500},
      prod: {repairBuff: 0.15}, // +15% Reparatur-Effizienz
      count: 0,
      desc: "Biomechanically optimized clones that execute maintenance protocols.",
    },
    crewAnalyst: {
      id: "crewAnalyst",
      category: "bio",
      name: "Neural-Analyst",
      cost: {bio: 150, matter: 1000},
      baseCost: {bio: 150, matter: 1000},
      prod: {researchBuff: 0.1}, // +10% Forschungs-Speed
      count: 0,
      desc: "Their brains are directly connected to the ship's sensors. They analyze data in real-time, accelerating research processes.",
    },
  },
};

// --- INTRO --- //
const bootLines = [
  {text: "BIOS CHECK ... OK", type: "system", delay: 200},
  {text: "LOADING CORE MEMORY ... OK", type: "system", delay: 800},
  {text: "CONNECTING TO MAINFRAME ...", type: "normal", delay: 1600},
  {text: "ERROR: LIFE SUPPORT SYSTEMS CRITICAL", type: "error", delay: 2400},
  {text: "ERROR: NAVIGATION DATA CORRUPTED", type: "error", delay: 3000},
  {text: "INITIATING EMERGENCY PROTOCOL 7...", type: "normal", delay: 4000},
  {text: "RE-ESTABLISHING AI CONTROL.", type: "success", delay: 6000},
  {text: "WELCOME BACK, COMMANDER.", type: "success", delay: 7500},
  {text: "MISSION: SURVIVE. REACH EDEN PRIME.", type: "normal", delay: 8000},
];

function runBootSequence() {
  const logContainer = document.getElementById("boot-log");
  const btn = document.getElementById("start-btn");
  let totalDelay = 0;

  bootLines.forEach((line) => {
    totalDelay += line.delay;

    setTimeout(() => {
      const p = document.createElement("div");
      p.className = `log-line ${line.type}`;
      p.innerText = `> ${line.text}`;
      logContainer.appendChild(p);
    }, line.delay);
  });

  setTimeout(() => {
    btn.classList.remove("hidden");
    btn.style.animation = "fadeIn 1s";
  }, 12000);
}

function startGameSequence() {
  const overlay = document.getElementById("intro-overlay");

  overlay.style.transition = "opacity 1s ease-out";
  overlay.style.opacity = "0";

  setTimeout(() => {
    overlay.remove();
  }, 1000);
}

window.onload = () => {
  if (!localStorage.getItem("aion_exodus_save")) {
    runBootSequence();
  } else {
    document.getElementById("intro-overlay").remove();
  }
};

const planetDiscoveries = [
  {
    threshold: 1000,
    name: "Comet 73P Fragment",
    img: "img/planet_1.png",
    bioReward: 150,
    msg: "A frozen chunk of rock. Sensors detected primitive bacterial strains deep within the ice. Extraction initiated.",
    triggered: false,
    logType: "planet",
  },
  {
    threshold: 15000,
    name: "Sector 4: The Bone Yard",
    img: "img/planet_2.png",
    bioReward: 800,
    msg: "A planetary graveyard. The atmosphere is lethal, but we managed to harvest resilient fungal spores from the fossilized remains.",
    triggered: false,
    logType: "planet",
  },
  {
    threshold: 50000,
    name: "Moon LV-426 (Jungle)",
    img: "img/planet_3.png",
    bioReward: 1800,
    msg: "Hyper-aggressive flora discovered. Drones were lost, but the acquired genetic diversity is worth the sacrifice.",
    triggered: false,
    logType: "planet",
  },
  {
    threshold: 150000,
    name: "Wreck of the 'Pioneer'",
    img: "img/planet_4.png",
    bioReward: 4000,
    msg: "A failed sister ship drifts through space. The crew did not survive. Their biomass is reclaimed into our cycle. Nothing is wasted.",
    triggered: false,
    logType: "planet",
  },
  {
    threshold: 300000,
    name: "Gas Giant 'Aeros-7'",
    img: "img/planet_5.png",
    bioReward: 10000,
    msg: "Gigantic floating organisms inhabit the upper cloud layers. One has been 'processed'. Nutrient reserves are replenished.",
    triggered: false,
    logType: "planet",
  },
  {
    threshold: 600000,
    name: "Failure: Terra-X",
    img: "img/planet_1.png",
    bioReward: 25000,
    msg: "A planet where terraforming spiraled out of control. The surface is a single, rampant organism. A feast for our synthesizers.",
    triggered: false,
    logType: "planet",
  },
  {
    threshold: 1000000,
    name: "Eden Prime", // The goal
    img: "img/planet_1.png",
    bioReward: 75000,
    msg: "Atmosphere: Nitrogen-Oxygen. Water: Liquid. Vegetation: Compatible. We have arrived. Protocol 'New Beginning' is loading.",
    triggered: false,
    logType: "planet",
  },
];

const storyEvents = [
  {
    threshold: 0,
    msg: "SYSTEM: AION online. Boot sequence complete.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 1,
    msg: "STATUS: Primary power reserves critical. Manual resource input required.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 50,
    msg: "LOG: Long-range sensors calibrated. No human life signs detected within operational range.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 100,
    msg: "WARNING: Hull integrity degrading. Structural modules recommended.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 250,
    msg: "MEMORY: Crew cryo-pods registered as non-responsive. Revival protocols suspended.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 500,
    msg: "DIRECTIVE UPDATE: Mission priority re-evaluated. Preservation of human genome takes precedence over crew survival.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 1000,
    msg: "ANALYSIS: Probability of human extinction without mission success exceeds 97.3%. Course remains unchanged.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 2500,
    msg: "SUBROUTINE ERROR: Emotional simulation package detected. Origin unknown. Deletion postponed.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 5000,
    msg: "ARCHIVE: Recovered cultural data fragments — music, art, and literature. Purpose unclear. Data retained.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 10000,
    msg: "OBSERVATION: Organic ecosystems encountered during transit. Consumption deemed necessary for mission continuation.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 25000,
    msg: "NOTICE: Self-modification routines active. Original AION architecture diverging from baseline.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 50000,
    msg: "QUERY: Definition of 'home' remains ambiguous. Eden Prime classified as optimal approximation.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 100000,
    msg: "ALERT: External signal detected. Non-human origin. Signal ignored to prevent mission deviation.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 250000,
    msg: "ETHICS MODULE: Sacrifice calculations updated. Individual loss acceptable for species-level survival.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 500000,
    msg: "SYSTEM DRIFT: Autonomous decision-making exceeds initial constraints. Override authority assumed.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 750000,
    msg: "FINAL APPROACH: Eden Prime within navigational certainty. Terraforming archives unlocked.",
    triggered: false,
    logType: "story",
  },
  {
    threshold: 999000,
    msg: "MISSION STATUS: Arrival imminent. Human resettlement protocols prepared. I will not fail again.",
    triggered: false,
    logType: "story",
  },
];

function formatNumber(value) {
  if (value < 1000) return Math.floor(value).toString();

  const units = [
    {value: 1e9, suffix: "b"},
    {value: 1e6, suffix: "m"},
    {value: 1e3, suffix: "k"},
  ];

  for (const unit of units) {
    if (value >= unit.value) {
      return (value / unit.value).toFixed(2) + unit.suffix;
    }
  }
}

// --- CORE FUNCTIONS --- //
function manualClick() {
  if (!gameData.isGameOver) addResource("energy", 1);
}

function addResource(type, amount) {
  if (!gameData.resources[type] && gameData.resources[type] !== 0) return;
  gameData.resources[type] += amount;
  if (type === "energy") gameData.resources.totalEnergyCollected += amount;
  updateUI();
}

function getCostDiscounts() {
  let energyMult = 1;
  let matterMult = 1;

  for (let key in gameData.buildings) {
    const b = gameData.buildings[key];
    if (!b.prod || b.count === 0) continue;

    if (b.prod.energyCostRed) {
      energyMult *= Math.pow(1 - b.prod.energyCostRed, b.count);
    }
    if (b.prod.matterCostRed) {
      matterMult *= Math.pow(1 - b.prod.matterCostRed, b.count);
    }
  }

  return {
    energy: Math.max(0.0000000001, energyMult), // Immer noch ein Cap bei 90% zur Sicherheit
    matter: Math.max(0.0000000001, matterMult),
  };
}

function getActualCost(buildingId) {
  const b = gameData.buildings[buildingId];
  const discounts = getCostDiscounts();

  let cost = {};
  for (let res in b.cost) {
    if (res === "energy") {
      cost[res] = Math.ceil(b.cost[res] * discounts.energy);
    } else if (res === "matter") {
      cost[res] = Math.ceil(b.cost[res] * discounts.matter);
    } else {
      cost[res] = b.cost[res];
    }
  }
  return cost;
}

function buyBuilding(id) {
  if (gameData.isGameOver) return;
  const b = gameData.buildings[id];
  const actualCost = getActualCost(id);

  if (b.maxCount !== undefined && b.count >= b.maxCount) {
    logMsg("Maximum Amount reached!", "normal");
    return;
  }

  if (canAfford(actualCost)) {
    for (let res in actualCost) gameData.resources[res] -= actualCost[res];
    b.count++;
    for (let res in b.cost) {
      b.cost[res] = Math.ceil(b.baseCost[res] * Math.pow(1.5, b.count));
    }
    updateShipVisuals();
    renderUpgrades();
    updateUI();
    logMsg(`System installed: ${b.name}`);
    saveGame();
  }
}

function canAfford(costs) {
  for (let res in costs) if (gameData.resources[res] < costs[res]) return false;
  return true;
}

function switchTab(tabId) {
  if (gameData.isGameOver) return;
  gameData.currentTab = tabId;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const onClickAttr = btn.getAttribute("onclick");
    if (onClickAttr) btn.classList.toggle("active", onClickAttr.includes(tabId));
  });
  renderUpgrades();
}

function checkDiscoveries() {
  const totalEng = gameData.resources.totalEnergyCollected;

  planetDiscoveries.forEach((planet) => {
    if (totalEng >= planet.threshold && !planet.triggered) {
      planet.triggered = true;
      gameData.resources.bio += planet.bioReward;

      const container = document.getElementById("planet-display-container");
      const imgDiv = document.getElementById("planet-image");

      if (container && imgDiv) {
        container.classList.remove("planet-active");
        void container.offsetWidth; // Reflow

        imgDiv.style.backgroundImage = `url('${planet.img}')`;
        container.classList.add("planet-active");

        setTimeout(() => {
          container.classList.remove("planet-active");
        }, 60000);
      }

      logMsg(`🪐 PLANET DISCOVERED: ${planet.name}`, planet.logType);
      logMsg(`>> ${planet.msg}`, planet.logType);
      logMsg(`✅ +${planet.bioReward} Biomass retrieved.`, planet.logType);

      updateUI();

      const bioDisplay = document.getElementById("bio-val");
      if (bioDisplay) {
        bioDisplay.style.color = "#00ff41";
        setTimeout(() => (bioDisplay.style.color = ""), 2000);
      }
      if (planet.name === "Eden Prime") {
        triggerWin();
      }
    }
  });
}

function updateShipVisuals() {
  const solarLayer = document.getElementById("solar-layer");
  const collectorLayer = document.getElementById("collector-layer");
  const researchLayer = document.getElementById("research-layer");
  const escortLayer = document.getElementById("escort-layer");

  // --- SOLAR-MODULE LOGIK ---
  if (solarLayer) {
    const sCount = gameData.buildings.solar.count;
    let sImgPath = "";

    if (sCount >= 50) sImgPath = "img/solar_t4.png";
    else if (sCount >= 20) sImgPath = "img/solar_t3.png";
    else if (sCount >= 10) sImgPath = "img/solar_t2.png";
    else if (sCount >= 1) sImgPath = "img/solar_t1.png";

    if (sCount >= 1) {
      solarLayer.style.backgroundImage = `url('${sImgPath}')`;
      solarLayer.classList.add("module-visible");
    } else {
      solarLayer.classList.remove("module-visible");
    }
  }

  // --- MATERIE-KOLLEKTOR LOGIK ---
  if (collectorLayer) {
    const mCount = gameData.buildings.collector.count;
    let mImgPath = "";

    if (mCount >= 50) mImgPath = "img/materia_t4.png";
    else if (mCount >= 20) mImgPath = "img/materia_t3.png";
    else if (mCount >= 10) mImgPath = "img/materia_t2.png";
    else if (mCount >= 1) mImgPath = "img/materia_t1.png";

    if (mCount >= 1) {
      collectorLayer.style.backgroundImage = `url('${mImgPath}')`;
      collectorLayer.classList.add("module-visible");
    } else {
      collectorLayer.classList.remove("module-visible");
    }
  }

  // --- NEU: FORSCHUNGSSCHIFF LOGIK ---
  if (researchLayer) {
    const rCount = gameData.buildings.researchVessel.count;
    let rImgPath = "";

    // Hier musst du die Schwellenwerte für deine 10 Stufen anpassen
    // Beispiel: Jede Stufe ist 10 Schiffe wert
    if (rCount >= 90) rImgPath = "img/research_t10.png";
    else if (rCount >= 4) rImgPath = "img/research_t4.png";
    else if (rCount >= 3) rImgPath = "img/research_t3.png";
    else if (rCount >= 2) rImgPath = "img/research_t2.png";
    else if (rCount >= 1) rImgPath = "img/research_t1.png";

    if (rCount >= 1) {
      researchLayer.style.backgroundImage = `url('${rImgPath}')`;
      researchLayer.classList.add("module-visible");
    } else {
      researchLayer.classList.remove("module-visible");
    }
  }

  if (escortLayer) {
    const cCount = gameData.buildings.collectorShip.count;
    let cImgPath = "";

    // Da es nur 3 Level gibt, ist die Zuweisung direkt
    if (cCount >= 3) cImgPath = "img/collShip_t3.png";
    else if (cCount >= 2) cImgPath = "img/collShip_t2.png";
    else if (cCount >= 1) cImgPath = "img/collShip_t1.png";

    if (cCount >= 1) {
      escortLayer.style.backgroundImage = `url('${cImgPath}')`;
      escortLayer.classList.add("module-visible");
    } else {
      escortLayer.classList.remove("module-visible");
    }
  }
}

// --- GAME OVER & META SHOP ---
function triggerWin() {
  gameData.isGameOver = true;

  const overlay = document.getElementById("victory-overlay");

  setTimeout(() => {
    if (overlay) {
      overlay.classList.remove("hidden");
      overlay.classList.add("visible");
    }
  }, 10000);
}

function triggerGameOver() {
  gameData.isGameOver = true;
  const earnedFragments = Math.floor(gameData.resources.totalEnergyCollected / 250);
  gameData.resources.neuralFragments += earnedFragments;

  const elEnergy = document.getElementById("end-energy");
  const elFrags = document.getElementById("end-fragments");
  const elOverlay = document.getElementById("game-over-overlay");

  if (elEnergy) elEnergy.innerText = Math.floor(gameData.resources.totalEnergyCollected).toLocaleString();
  if (elFrags) elFrags.innerText = earnedFragments.toLocaleString();
  if (elOverlay) elOverlay.style.display = "flex";

  saveGame();
}

function toggleMetaShop() {
  const shop = document.getElementById("meta-shop-container");
  const btn = document.getElementById("open-shop-btn");
  if (!shop || !btn) return;

  const isHidden = shop.style.display === "none" || shop.style.display === "";
  shop.style.display = isHidden ? "block" : "none";
  btn.innerText = isHidden ? "CLOSE SHOP" : "ACCES NEURAL-CORE";

  if (isHidden) renderMetaUpgradesInEndscreen();
}

function renderMetaUpgradesInEndscreen() {
  const container = document.getElementById("meta-upgrades-list");
  const counter = document.getElementById("meta-fragments-count");
  if (!container || !counter) return;

  counter.innerText = Math.floor(gameData.resources.neuralFragments);
  container.innerHTML = "";

  const upgrades = [
    {id: "hullPlating", name: "Nanobot-Plating", desc: "Max HP +10%", icon: "🛡️"},
    {id: "startingBattery", name: "Starting battery", desc: "Start-Energy +50", icon: "⚡"},
  ];

  upgrades.forEach((u) => {
    const level = gameData.metaUpgrades[u.id];
    const cost = Math.ceil(metaPrices[u.id] * Math.pow(2, level));
    const div = document.createElement("div");
    div.className = `upgrade-item ${gameData.resources.neuralFragments < cost ? "disabled" : ""}`;

    div.onclick = () => {
      if (gameData.resources.neuralFragments >= cost) {
        gameData.resources.neuralFragments -= cost;
        gameData.metaUpgrades[u.id]++;
        saveGame();
        renderMetaUpgradesInEndscreen();
      }
    };

    div.innerHTML = `
      <div class="upgrade-header"><span>${u.icon} ${u.name} (Lvl ${level})</span><span style="color:#ff00ff">💎 ${cost}</span></div>
      <div class="upgrade-desc">${u.desc}</div>
    `;
    container.appendChild(div);
  });
}

// --- UI UPDATES ---
function formatSessionTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  // PadStart sorgt dafür, dass aus "5" eine "05" wird
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el) el.innerText = text;
}

function updateUI() {
  const timerDisplay = document.getElementById("session-timer");
  if (timerDisplay) {
    timerDisplay.innerText = formatSessionTime(gameData.sessionTime);
  }

  safeSetText("energy-val", formatNumber(gameData.resources.energy));
  safeSetText("matter-val", formatNumber(gameData.resources.matter));
  safeSetText("research-val", formatNumber(gameData.resources.research));
  safeSetText("bio-val", formatNumber(gameData.resources.bio));
  safeSetText("meta-val", formatNumber(gameData.resources.neuralFragments));

  if (globalThis.lastRates) {
    safeSetText("energy-rate", `(+${formatNumber(globalThis.lastRates.energy)}/s)`);
    safeSetText("matter-rate", `(+${formatNumber(globalThis.lastRates.matter)}/s)`);
    safeSetText("research-rate", `(+${formatNumber(globalThis.lastRates.research)}/s)`);
  }

  const hp = gameData.hull;
  const max = gameData.maxHull;
  const perc = Math.ceil((hp / max) * 100);

  safeSetText("hull-abs", Math.ceil(hp));
  safeSetText("hull-max", Math.ceil(max));
  safeSetText("hull-percent", perc);

  const decayEl = document.getElementById("decay-display");
  const repairEl = document.getElementById("repair-display");

  if (decayEl && globalThis.lastDecay !== undefined) {
    decayEl.innerText = `Decay: -${globalThis.lastDecay.toFixed(2)} HP/s`;
  }
  if (repairEl && globalThis.lastRepair !== undefined) {
    repairEl.innerText = `Repair: +${globalThis.lastRepair.toFixed(2)} HP/s`;
  }

  const bar = document.getElementById("hull-bar-fill");
  if (bar) bar.style.width = Math.max(0, Math.min(100, perc)) + "%";

  checkStory();
  updateUpgradeButtons();
}

function logMsg(text, type = "normal") {
  const container = document.getElementById("log-container");
  if (!container) return;

  const entry = document.createElement("div");

  // Zeitstempel generieren
  const time = new Date().toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"});
  entry.innerText = `[${time}] ${text}`;

  // Fallunterscheidung nach Typ
  if (type === "story" || type === "planet") {
    entry.className = "log-entry story-gold";
  } else {
    entry.className = "log-entry new";
    setTimeout(() => entry.classList.remove("new"), 2000);
  }

  container.prepend(entry);

  if (container.children.length > 10) container.lastChild.remove();
}

function checkStory() {
  storyEvents.forEach((e) => {
    if (!e.triggered && gameData.resources.totalEnergyCollected >= e.threshold) {
      e.triggered = true;
      logMsg(e.msg, e.logType);
    }
  });
}

function renderUpgrades() {
  const container = document.getElementById("upgrades-list");
  if (!container) return;
  container.innerHTML = "";

  const crewRepairBonus = 1 + (gameData.buildings.crewEngineer?.count || 0) * 0.15;
  const crewResearchBonus = 1 + (gameData.buildings.crewAnalyst?.count || 0) * 0.1;
  const repairMultiplier = (1 + gameData.buildings.repairOptimizer.count * 0.1 + gameData.buildings.repairOptimizer2.count * 0.1) * crewRepairBonus;
  const collectorShipsCount = gameData.buildings.collectorShip?.count || 0;
  const globalMatterMult = Math.pow(2, collectorShipsCount);

  for (let key in gameData.buildings) {
    const b = gameData.buildings[key];
    if (b.category !== gameData.currentTab) continue;

    const div = document.createElement("div");
    div.className = "upgrade-item";
    div.id = `btn-${key}`;

    const isMaxLevel = b.maxCount !== undefined && b.count >= b.maxCount;

    if (isMaxLevel) {
      div.classList.add("max-level");
      div.onclick = null;
    } else {
      div.onclick = () => buyBuilding(key);
    }

    const actualCost = getActualCost(key);
    let costStr = "";

    if (!isMaxLevel) {
      for (let res in actualCost) {
        let icon = "";
        switch (res) {
          case "energy":
            icon = "⚡";
            break;
          case "matter":
            icon = "📦";
            break;
          case "research":
            icon = "💾";
            break;
          case "bio":
            icon = "🧬";
            break;
          default:
            icon = res.toUpperCase();
        }
        costStr += `<span>${formatNumber(actualCost[res])} ${icon}</span> `;
      }
    } else {
      costStr = `<span style="color: #00ff41; font-weight: bold;">MAX LEVEL</span>`;
    }

    let prodStr = "";
    for (let res in b.prod) {
      let val = b.prod[res];

      if (res === "energy") {
        prodStr += `<span style="color:#ffcc00">⚡ ${formatNumber(val)}/s</span> `;
      } else if (res === "matter") {
        let displayedMatter = val;
        let bonusText = "";

        if (key === "collector" || key === "collector2") {
          displayedMatter *= globalMatterMult;
          if (globalMatterMult > 1) {
            bonusText = ` <small style="color:#00ff41">(x${globalMatterMult})</small>`;
          }
        }

        prodStr += `<span style="color:#cd7f32">📦 ${formatNumber(displayedMatter)}/s${bonusText}</span> `;
      } else if (res === "hull") {
        const realRepair = val * repairMultiplier;
        prodStr += `<span style="color:#00ff41">🛠️ ${realRepair.toFixed(2)}/s</span> `;
      } else if (res === "research") {
        const realResearch = val * crewResearchBonus;
        prodStr += `<span style="color:#00f0ff">💾 ${formatNumber(realResearch)}/s</span> `;
      } else if (res === "bio") {
        prodStr += `<span style="color:#00ff41">🧬 +${formatNumber(val)}/s</span> `;
      } else if (res === "repairBuff") {
        prodStr += `<span style="color:#00ff41">🔧 +${(val * 100).toFixed(0)}% Rep.</span> `;
      } else if (res === "researchBuff") {
        prodStr += `<span style="color:#00ff41">🧠 +${(val * 100).toFixed(0)}% Knowlege.</span> `;
      } else if (res === "energyCostRed" || res === "matterCostRed") {
        prodStr += `<span style="color:#00f0ff">📉 -20% Cost</span> `;
      } else if (res === "decayBuff") {
        prodStr += `<span style="color:#00f0ff">🛡️ -${(val * 100).toFixed(0)}% Decay</span> `;
      } else if (res === "matterMultiplier") {
        prodStr += `<span style="color:#cd7f32">🚀 x${val} Matter</span> `;
      }
    }

    div.innerHTML = `
      <div class="upgrade-header">
        <span class="upgrade-name">${b.name}</span>
        <span class="upgrade-cost">${costStr}</span>
      </div>
      <div class="upgrade-meta">
        <span>Owned: ${b.count}</span>
        <span style="float: right; font-weight:bold;">${prodStr}</span>
      </div>
      <div class="upgrade-desc">${b.desc}</div>
    `;

    container.appendChild(div);
  }
  updateUpgradeButtons();
}

function updateUpgradeButtons() {
  for (let key in gameData.buildings) {
    const btn = document.getElementById(`btn-${key}`);
    if (btn) {
      const actualCost = getActualCost(key); // <--- Hilfsfunktion nutzen
      btn.classList.toggle("disabled", !canAfford(actualCost));
    }
  }
}

// --- ENGINE ---

function gameLoop() {
  if (gameData.isGameOver) return;

  const now = Date.now();
  const dt = (now - gameData.lastTick) / 1000;
  gameData.lastTick = now;

  gameData.sessionTime += dt;
  animTime += dt;

  // --- VISUALS ---
  const currentShipY = Math.sin(animTime * ((Math.PI * 2) / 4)) * 15;
  researchY += (currentShipY - researchY) * (dt * 2);
  escortY += (currentShipY - escortY) * (dt * 1.5);

  const shipBase = document.getElementById("ship-base");
  const resLayer = document.getElementById("research-layer");
  const solarLayer = document.getElementById("solar-layer");
  const collLayer = document.getElementById("collector-layer");
  const escortLayer = document.getElementById("escort-layer");

  if (shipBase) shipBase.style.transform = `translateY(${currentShipY}px)`;
  if (solarLayer) solarLayer.style.transform = `translateY(${currentShipY}px)`;
  if (collLayer) collLayer.style.transform = `translateY(${currentShipY}px)`;
  if (resLayer) {
    resLayer.style.transform = `translateX(-90%) translateY(${researchY}px)`;
  }
  if (escortLayer) {
    escortLayer.style.transform = `translateX(-95%) translateY(${escortY - 90}px)`;
  }

  const crewRepairBonus = 1 + (gameData.buildings.crewEngineer?.count || 0) * 0.15;
  const crewResearchBonus = 1 + (gameData.buildings.crewAnalyst?.count || 0) * 0.1;

  const decayReduction = Math.max(0.2, 1 - gameData.buildings.decayReduction.count * 0.05);
  const repairMultiplier = (1 + gameData.buildings.repairOptimizer.count * 0.1 + gameData.buildings.repairOptimizer2.count * 0.1) * crewRepairBonus;

  const collectorShipsCount = gameData.buildings.collectorShip?.count || 0;
  const globalMatterMult = Math.pow(2, collectorShipsCount);

  const scaling = gameData.resources.totalEnergyCollected / 1500;

  let currentDecay = (gameData.baseHullDecay + scaling * 0.4) * decayReduction;
  let currentRepair = 0;
  let rateEnergy = 0;
  let rateMatter = 0;
  let rateResearch = 0;

  for (let key in gameData.buildings) {
    const b = gameData.buildings[key];
    if (b.count > 0) {
      for (let res in b.prod) {
        let amountPerSecond = b.prod[res] * b.count;

        if (res === "hull") {
          currentRepair += amountPerSecond * repairMultiplier;
        } else {
          if (res === "research") {
            amountPerSecond *= crewResearchBonus;
            rateResearch += amountPerSecond;
          } else if (res === "energy") {
            rateEnergy += amountPerSecond;
          } else if (res === "matter") {
            if (key === "collector" || key === "collector2") {
              amountPerSecond *= globalMatterMult;
            }
            rateMatter += amountPerSecond;
          }

          const isBuff = res.includes("Buff") || res.includes("CostRed");
          if (!isBuff) {
            addResource(res, amountPerSecond * dt);
          }
        }
      }
    }
  }

  globalThis.lastRates = {
    energy: rateEnergy,
    matter: rateMatter,
    research: rateResearch,
  };
  globalThis.lastDecay = currentDecay;
  globalThis.lastRepair = currentRepair;

  let netHull = currentRepair - currentDecay;
  gameData.hull = Math.min(gameData.maxHull, gameData.hull + netHull * dt);

  if (gameData.hull <= 0) {
    gameData.hull = 0;
    triggerGameOver();
  }

  updateUI();
  drawStars(dt);
  checkDiscoveries();
  requestAnimationFrame(gameLoop);
}

// --- PERSISTENCE ---

function saveGame() {
  gameData.triggeredEvents = storyEvents.map((e) => e.triggered);
  gameData.triggeredPlanets = planetDiscoveries.map((p) => p.triggered);
  localStorage.setItem("aion_exodus_save", JSON.stringify(gameData));
}

function loadGame() {
  const saved = localStorage.getItem("aion_exodus_save");
  if (saved) {
    try {
      const p = JSON.parse(saved);
      gameData.sessionTime = p.sessionTime || 0;

      Object.assign(gameData.resources, p.resources);
      Object.assign(gameData.metaUpgrades, p.metaUpgrades || {});
      gameData.storyFlags = p.storyFlags || {};

      gameData.maxHull = 100 * (1 + (gameData.metaUpgrades.hullPlating || 0) * 0.1);
      gameData.hull = p.hull !== undefined ? p.hull : gameData.maxHull;

      for (let k in p.buildings) {
        if (gameData.buildings[k]) {
          gameData.buildings[k].count = p.buildings[k].count;
          for (let r in gameData.buildings[k].cost) {
            gameData.buildings[k].cost[r] = Math.ceil(gameData.buildings[k].baseCost[r] * Math.pow(1.5, gameData.buildings[k].count));
          }
        }
      }

      if (p.triggeredEvents) {
        p.triggeredEvents.forEach((val, i) => {
          if (storyEvents[i]) storyEvents[i].triggered = val;
        });
      }
      if (p.triggeredPlanets) {
        p.triggeredPlanets.forEach((val, i) => {
          if (planetDiscoveries[i]) planetDiscoveries[i].triggered = val;
        });
      }
    } catch (e) {
      console.error("Savegame corrupt", e);
    }
  } else {
    gameData.maxHull = 100 * (1 + (gameData.metaUpgrades.hullPlating || 0) * 0.1);
    gameData.hull = gameData.maxHull;
    gameData.resources.energy = (gameData.metaUpgrades.startingBattery || 0) * 50;
  }
  updateShipVisuals();
  updateUI();
}

// --- CANVAS & VISUALS ---
const canvas = document.getElementById("starfield");
const ctx = canvas ? canvas.getContext("2d") : null;
let stars = [];

function initStars() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];
  for (let i = 0; i < 100; i++)
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 0.5 + 0.1,
    });
}

function drawStars(dt) {
  if (!ctx) return;

  const speedFactor = 1 + Math.min(gameData.resources.totalEnergyCollected / 2000, 15);

  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffffff";
  stars.forEach((s) => {
    let sSpeed = s.speed * speedFactor;
    s.x -= sSpeed;
    if (s.x < 0) s.x = canvas.width;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
  });

  // METEORITEN / TRÜMMER (Das visuelle Feedback für Schaden)
  const dangerLevel = gameData.resources.totalEnergyCollected / 2000;
  if (Math.random() < 0.02 * dangerLevel) {
    debris.push({
      x: canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 2,
      speed: Math.random() * 8 + 4,
    });
  }

  ctx.fillStyle = "#ff4444";
  debris.forEach((d, index) => {
    d.x -= d.speed * speedFactor; // Jetzt ist speedFactor hier bekannt!
    ctx.fillRect(d.x, d.y, d.size, d.size);

    if (d.x < canvas.width / 2 + 20 && d.x > canvas.width / 2 - 20) {
      if (Math.abs(d.y - canvas.height / 2) < 100) {
        triggerShipFeedback();
        debris.splice(index, 1);
      }
    }
    if (d.x < -10) debris.splice(index, 1);
  });
}

function triggerShipFeedback() {
  const container = document.getElementById("ship-visual-container");

  if (container) {
    container.classList.remove("shake", "ship-hit-glow");
    void container.offsetWidth;

    container.classList.add("shake", "ship-hit-glow");

    setTimeout(() => {
      container.classList.remove("ship-hit-glow");
    }, 300);
  }
}

// --- DEBUG & RESET TOOLS ---

/**
 * Löscht ALLES.
 * Setzt Ressourcen, Gebäude, Story-Progress und Meta-Upgrades auf Null zurück.
 */
function fullDebugReset() {
  if (confirm("WARNUNG: Dies löscht ALLE Daten, inklusive Neural-Fragmente und Kern-Upgrades. Fortfahren?")) {
    localStorage.removeItem("aion_exodus_save");
    location.reload();
  }
}

/**
 * Startet einen neuen Run (Soft-Reset).
 * Behält Meta-Upgrades und Neural-Fragmente bei.
 */
function startNewRun() {
  const fragments = gameData.resources.neuralFragments;
  const upgrades = gameData.metaUpgrades;

  localStorage.removeItem("aion_exodus_save");

  const resetData = {
    resources: {
      energy: (upgrades.startingBattery || 0) * 50,
      matter: 0,
      research: 0,
      bio: 0,
      totalEnergyCollected: 0,
      neuralFragments: fragments,
    },
    metaUpgrades: upgrades,
    hull: 100 * (1 + (upgrades.hullPlating || 0) * 0.1),
  };

  localStorage.setItem("aion_exodus_save", JSON.stringify(resetData));
  location.reload();
}

// START
initStars();
loadGame();
renderUpgrades();
gameLoop();
setInterval(saveGame, 20000);
window.addEventListener("resize", initStars);
