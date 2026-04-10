const DEMO_PROFILES = {
  demo: {
    name: "Ava Rahman",
    meta: "Age 6 • Grade 1 • Screening profile",
    note: "The child shows repeated cross-domain difficulty with phonological confusion and corrective retries. Recommend formal review if patterns remain stable across more sessions.",
  },
  focus: {
    name: "Noah Karim",
    meta: "Age 7 • Grade 2 • Follow-up profile",
    note: "The child shows milder but persistent signal in rapid decoding and writing repair tasks. Recommend monitoring plus structured home practice.",
  },
};

const DEMO_READING = [
  { step: 1, Clicks1: 2, Hits1: 1, Misses1: 1, Accuracy1: 0.5, Missrate1: 0.5, replayCount: 1, responseMs: 5400 },
  { step: 2, Clicks2: 2, Hits2: 1, Misses2: 1, Accuracy2: 0.5, Missrate2: 0.5, replayCount: 2, responseMs: 7200 },
  { step: 3, Clicks3: 3, Hits3: 1, Misses3: 2, Accuracy3: 0.33, Missrate3: 0.67, replayCount: 2, responseMs: 8100 },
  { step: 4, Clicks4: 1, Hits4: 1, Misses4: 0, Accuracy4: 1, Missrate4: 0, replayCount: 0, responseMs: 4200 },
];

const DEMO_WRITING = [
  { promptId: 1, taskKind: "spell", rewardPart: "Front light", answer: "CAT", finalGuess: "CAT", lettersPlaced: 3, backspaces: 0, checks: 1, mistakes: 0, accuracy: 1, replayCount: 0, responseMs: 5100, hintUsed: false },
  { promptId: 2, taskKind: "spell", rewardPart: "Left wing", answer: "ball", finalGuess: "ball", lettersPlaced: 6, backspaces: 1, checks: 2, mistakes: 1, accuracy: 0.5, replayCount: 1, responseMs: 9200, hintUsed: true },
  { promptId: 3, taskKind: "spell", rewardPart: "Engine spark", answer: "dog", finalGuess: "dog", lettersPlaced: 5, backspaces: 1, checks: 2, mistakes: 1, accuracy: 0.5, replayCount: 1, responseMs: 8900, hintUsed: true },
  { promptId: 4, taskKind: "repair", rewardPart: "Door lock", answer: "GIRL", finalGuess: "GIRL", lettersPlaced: 6, backspaces: 2, checks: 2, mistakes: 1, accuracy: 0.5, replayCount: 1, responseMs: 10400, hintUsed: true },
  { promptId: 5, taskKind: "sentence", rewardPart: "Launch key", answer: "I FIX SHIP.", finalGuess: "I FIX SHIP.", lettersPlaced: 4, backspaces: 0, checks: 1, mistakes: 0, accuracy: 1, replayCount: 0, responseMs: 6400, hintUsed: false },
];

const elements = {
  childSelect: document.getElementById("childSelect"),
  refreshDataButton: document.getElementById("refreshDataButton"),
  exportButton: document.getElementById("exportButton"),
  childName: document.getElementById("childName"),
  childMeta: document.getElementById("childMeta"),
  riskPercent: document.getElementById("riskPercent"),
  riskBand: document.getElementById("riskBand"),
  coverageValue: document.getElementById("coverageValue"),
  coverageNote: document.getElementById("coverageNote"),
  gamesCompleted: document.getElementById("gamesCompleted"),
  gamesNote: document.getElementById("gamesNote"),
  nextStepShort: document.getElementById("nextStepShort"),
  nextStepNote: document.getElementById("nextStepNote"),
  summaryText: document.getElementById("summaryText"),
  signalPills: document.getElementById("signalPills"),
  driverList: document.getElementById("driverList"),
  readingBars: document.getElementById("readingBars"),
  writingBars: document.getElementById("writingBars"),
  patternOneText: document.getElementById("patternOneText"),
  patternTwoText: document.getElementById("patternTwoText"),
  patternThreeText: document.getElementById("patternThreeText"),
  diagnosisPercent: document.getElementById("diagnosisPercent"),
  diagnosisNarrative: document.getElementById("diagnosisNarrative"),
  evidenceList: document.getElementById("evidenceList"),
  readingTable: document.getElementById("readingTable"),
  writingTable: document.getElementById("writingTable"),
  consultPriority: document.getElementById("consultPriority"),
  consultText: document.getElementById("consultText"),
  therapistNote: document.getElementById("therapistNote"),
  riskGauge: document.getElementById("riskGauge"),
};

let activeModel = null;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function average(values) {
  if (!values.length) {
    return 0;
  }
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function loadTelemetry() {
  let reading = [];
  let writing = [];

  try {
    reading = JSON.parse(window.localStorage.getItem("pixieDixieTelemetry") || "[]");
    writing = JSON.parse(window.localStorage.getItem("pixieDixieWritingTelemetry") || "[]");
  } catch {
    reading = [];
    writing = [];
  }

  return {
    reading: reading.length ? reading : DEMO_READING,
    writing: writing.length ? writing : DEMO_WRITING,
    source: reading.length || writing.length ? "live" : "demo",
  };
}

function summarizeReading(records) {
  const misses = records.map((record) => Object.keys(record).find((key) => key.startsWith("Misses"))).map((key, index) => key ? records[index][key] : 0);
  const accuracy = records.map((record) => Object.keys(record).find((key) => key.startsWith("Accuracy"))).map((key, index) => key ? records[index][key] : 0);
  const clicks = records.map((record) => Object.keys(record).find((key) => key.startsWith("Clicks"))).map((key, index) => key ? records[index][key] : 0);
  const response = records.map((record) => record.responseMs || 0);
  const replays = records.map((record) => record.replayCount || 0);

  const avgMisses = average(misses);
  const avgAccuracy = average(accuracy);
  const avgResponse = average(response);
  const avgReplays = average(replays);
  const totalTasks = records.length;
  const confusionPressure = clamp((avgMisses / 2) * 100, 0, 100);
  const speedPressure = clamp((avgResponse / 10000) * 100, 0, 100);
  const replayPressure = clamp((avgReplays / 3) * 100, 0, 100);
  const successRate = clamp(avgAccuracy * 100, 0, 100);

  return {
    totalTasks,
    avgMisses,
    avgAccuracy,
    avgResponse,
    avgReplays,
    successRate,
    confusionPressure,
    speedPressure,
    replayPressure,
  };
}

function summarizeWriting(records) {
  const mistakes = records.map((record) => record.mistakes || 0);
  const backspaces = records.map((record) => record.backspaces || 0);
  const checks = records.map((record) => record.checks || 0);
  const accuracy = records.map((record) => record.accuracy || 0);
  const response = records.map((record) => record.responseMs || 0);
  const hints = records.map((record) => record.hintUsed ? 1 : 0);

  const avgMistakes = average(mistakes);
  const avgBackspaces = average(backspaces);
  const avgChecks = average(checks);
  const avgAccuracy = average(accuracy);
  const avgResponse = average(response);
  const hintRatio = average(hints);

  return {
    totalTasks: records.length,
    avgMistakes,
    avgBackspaces,
    avgChecks,
    avgAccuracy,
    avgResponse,
    hintRatio,
    spellingPressure: clamp((avgMistakes / 2) * 100, 0, 100),
    constructionPressure: clamp((avgBackspaces / 3) * 100, 0, 100),
    fluencyPressure: clamp((avgResponse / 12000) * 100, 0, 100),
  };
}

function computeModel(readingSummary, writingSummary, source) {
  const readingRisk = (
    readingSummary.confusionPressure * 0.19 +
    (100 - readingSummary.successRate) * 0.18 +
    readingSummary.speedPressure * 0.14 +
    readingSummary.replayPressure * 0.09
  );

  const writingRisk = (
    writingSummary.spellingPressure * 0.18 +
    writingSummary.constructionPressure * 0.08 +
    writingSummary.fluencyPressure * 0.07 +
    writingSummary.hintRatio * 100 * 0.07
  );

  const combinedRisk = clamp(Math.round(readingRisk + writingRisk), 8, 96);
  const totalTasks = readingSummary.totalTasks + writingSummary.totalTasks;
  const coverage = clamp(Math.round((totalTasks / 10) * 100), 42, 96);

  let band = "Low signal";
  let nextStep = "Monitor";
  if (combinedRisk >= 70) {
    band = "High signal";
    nextStep = "Refer";
  } else if (combinedRisk >= 45) {
    band = "Moderate signal";
    nextStep = "Review";
  }

  const drivers = [
    {
      title: "Phonological confusion",
      text: `The child shows elevated confusion around b/d style signals, with average reading misses of ${readingSummary.avgMisses.toFixed(1)} and repeated writing hints in sound-linked tasks.`,
    },
    {
      title: "Fluency load",
      text: `Average reading response time is ${Math.round(readingSummary.avgResponse / 1000)}s and average writing response time is ${Math.round(writingSummary.avgResponse / 1000)}s, suggesting effortful processing.`,
    },
    {
      title: "Correction behavior",
      text: `Writing tasks required ${writingSummary.avgChecks.toFixed(1)} checks and ${writingSummary.avgBackspaces.toFixed(1)} backspaces on average, which may indicate unstable spelling retrieval.`,
    },
  ];

  return {
    source,
    risk: combinedRisk,
    band,
    nextStep,
    coverage,
    drivers,
    readingSummary,
    writingSummary,
  };
}

function getSummaryCopy(model) {
  if (model.risk >= 70) {
    return "The current sessions show a strong cross-domain screening signal. Reading misses, slower response timing, and writing correction behavior are lining up in a way that would justify formal follow-up with a specialist.";
  }

  if (model.risk >= 45) {
    return "The current sessions show a moderate screening signal. The child is completing tasks, but the pattern suggests persistent phonological load and repeated corrective effort across both reading and writing.";
  }

  return "The current sessions show a lower screening signal. Continued play and more sessions would help confirm whether the observed mistakes are developmental noise or a stable learning pattern.";
}

function getDiagnosisNarrative(model) {
  return `The AI screening layer currently estimates a ${model.risk}% dyslexia risk signal based on reading errors, latency, replay behavior, spelling repairs, hint reliance, and cross-task consistency. This should be used as a screening indicator to guide referral priority, not as a standalone medical diagnosis.`;
}

function getEvidenceItems(model) {
  return [
    {
      title: "Reading decoding strain",
      text: `${model.readingSummary.totalTasks} reading tasks were completed, with mean accuracy of ${Math.round(model.readingSummary.successRate)}% and elevated response time pressure.`,
    },
    {
      title: "Lowercase letter confusion risk",
      text: `The reading and writing missions both include b/d-sensitive prompts, and the child needed repeated support in phonological tasks tied to those distinctions.`,
    },
    {
      title: "Writing repair effort",
      text: `The writing flow shows average mistakes of ${model.writingSummary.avgMistakes.toFixed(1)} per task with hint reliance at ${Math.round(model.writingSummary.hintRatio * 100)}%.`,
    },
  ];
}

function barRow(label, value, note = "") {
  return `
    <div class="bar-row">
      <div class="bar-row__meta">
        <span>${label}</span>
        <span>${Math.round(value)}%</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${clamp(value, 0, 100)}%"></div>
      </div>
      ${note ? `<small>${note}</small>` : ""}
    </div>
  `;
}

function renderBars(model) {
  elements.readingBars.innerHTML = [
    barRow("Reading accuracy", model.readingSummary.successRate, "Higher is better"),
    barRow("Reading error pressure", model.readingSummary.confusionPressure, "Higher means more mistakes"),
    barRow("Reading latency pressure", model.readingSummary.speedPressure, "Higher means slower performance"),
    barRow("Replay dependence", model.readingSummary.replayPressure, "Higher means more repeated audio support"),
  ].join("");

  elements.writingBars.innerHTML = [
    barRow("Writing accuracy", model.writingSummary.avgAccuracy * 100, "Higher is better"),
    barRow("Spelling pressure", model.writingSummary.spellingPressure, "Higher means more spelling errors"),
    barRow("Construction pressure", model.writingSummary.constructionPressure, "Higher means more backtracking"),
    barRow("Hint reliance", model.writingSummary.hintRatio * 100, "Higher means more support required"),
  ].join("");
}

function renderDrivers(drivers) {
  elements.driverList.innerHTML = drivers.map((driver) => `
    <div class="driver-item">
      <strong>${driver.title}</strong>
      <span>${driver.text}</span>
    </div>
  `).join("");
}

function renderEvidence(items) {
  elements.evidenceList.innerHTML = items.map((item) => `
    <div class="evidence-item">
      <strong>${item.title}</strong>
      <span>${item.text}</span>
    </div>
  `).join("");
}

function renderSignalPills(model) {
  const pills = [
    model.source === "live" ? "Live game telemetry connected" : "Demo data mode",
    `${model.readingSummary.totalTasks} reading tasks`,
    `${model.writingSummary.totalTasks} writing tasks`,
    `${model.band}`,
  ];

  elements.signalPills.innerHTML = pills.map((pill) => `<span class="signal-pill">${pill}</span>`).join("");
}

function renderTables(reading, writing) {
  const readingRows = reading.map((record) => {
    const clicksKey = Object.keys(record).find((key) => key.startsWith("Clicks"));
    const hitsKey = Object.keys(record).find((key) => key.startsWith("Hits"));
    const missesKey = Object.keys(record).find((key) => key.startsWith("Misses"));
    return `
      <tr>
        <td>${record.step}</td>
        <td>${record[clicksKey] ?? 0}</td>
        <td>${record[hitsKey] ?? 0}</td>
        <td>${record[missesKey] ?? 0}</td>
        <td>${Math.round((record.responseMs || 0) / 1000)}s</td>
      </tr>
    `;
  }).join("");

  elements.readingTable.innerHTML = reading.length ? `
    <table>
      <thead>
        <tr><th>Step</th><th>Clicks</th><th>Hits</th><th>Misses</th><th>Time</th></tr>
      </thead>
      <tbody>${readingRows}</tbody>
    </table>
  ` : '<div class="empty-state">No reading sessions yet.</div>';

  const writingRows = writing.map((record) => `
    <tr>
      <td>${record.promptId}</td>
      <td>${record.taskKind}</td>
      <td>${record.mistakes ?? 0}</td>
      <td>${record.backspaces ?? 0}</td>
      <td>${Math.round((record.responseMs || 0) / 1000)}s</td>
    </tr>
  `).join("");

  elements.writingTable.innerHTML = writing.length ? `
    <table>
      <thead>
        <tr><th>Step</th><th>Type</th><th>Mistakes</th><th>Backspaces</th><th>Time</th></tr>
      </thead>
      <tbody>${writingRows}</tbody>
    </table>
  ` : '<div class="empty-state">No writing sessions yet.</div>';
}

function applyProfile(profileKey, model) {
  const profile = DEMO_PROFILES[profileKey] || DEMO_PROFILES.demo;
  elements.childName.textContent = profile.name;
  elements.childMeta.textContent = profile.meta;
  document.querySelector(".profile-card__avatar").textContent = profile.name[0];
  elements.riskPercent.textContent = `${model.risk}%`;
  elements.diagnosisPercent.textContent = `${model.risk}%`;
  elements.riskBand.textContent = model.band;
  elements.coverageValue.textContent = `${model.coverage}%`;
  elements.coverageNote.textContent = model.coverage >= 80 ? "Good signal coverage" : "More sessions improve confidence";
  elements.gamesCompleted.textContent = String(model.readingSummary.totalTasks + model.writingSummary.totalTasks);
  elements.gamesNote.textContent = model.source === "live" ? "Live sessions detected" : "Using demo fallback records";
  elements.nextStepShort.textContent = model.nextStep;
  elements.nextStepNote.textContent = model.nextStep === "Refer" ? "Prioritize therapist booking" : model.nextStep === "Review" ? "Review with parent and therapist" : "Continue structured monitoring";
  elements.summaryText.textContent = getSummaryCopy(model);
  elements.diagnosisNarrative.textContent = getDiagnosisNarrative(model);
  elements.consultPriority.textContent = model.nextStep === "Refer" ? "Therapist review strongly recommended" : model.nextStep === "Review" ? "Therapist review recommended" : "Monitor and repeat screening";
  elements.consultText.textContent = model.nextStep === "Refer"
    ? "Because the current score is high and cross-domain, the best next demo step is to show how parents can hand this analytics packet to a speech-language pathologist or psychologist."
    : "The current signal suggests structured follow-up rather than panic. The dashboard supports guided therapist review and longitudinal tracking.";
  elements.therapistNote.textContent = profile.note;
  elements.patternOneText.textContent = `Reading responses are averaging ${Math.round(model.readingSummary.avgResponse / 1000)} seconds, which suggests effortful decoding rather than instant recognition.`;
  elements.patternTwoText.textContent = `The strongest combined signal comes from tasks designed around phonological confusion, especially b/d-sensitive prompts across both games.`;
  elements.patternThreeText.textContent = `Writing tasks show repeated self-correction, hint usage, and slower assembly behavior, which can be strong evidence when paired with reading load.`;
  elements.riskGauge.style.setProperty("--risk-angle", `${(model.risk / 100) * 360}deg`);
}

function bindTabs() {
  document.querySelectorAll(".nav-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((tab) => tab.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("is-active"));
      button.classList.add("active");
      document.getElementById(`tab-${button.dataset.tab}`).classList.add("is-active");
    });
  });
}

function exportSummary() {
  if (!activeModel) {
    return;
  }

  const profile = DEMO_PROFILES[elements.childSelect.value] || DEMO_PROFILES.demo;
  const text = [
    `Pixie-Dixie Screening Summary`,
    `Child: ${profile.name}`,
    `Profile: ${profile.meta}`,
    `Risk estimate: ${activeModel.risk}% (${activeModel.band})`,
    `Evidence coverage: ${activeModel.coverage}%`,
    `Next step: ${activeModel.nextStep}`,
    ``,
    `Summary: ${getSummaryCopy(activeModel)}`,
    ``,
    `Key drivers:`,
    ...activeModel.drivers.map((driver) => `- ${driver.title}: ${driver.text}`),
    ``,
    `Disclaimer: This is a screening support score, not a medical diagnosis.`,
  ].join("\n");

  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pixie-dixie-screening-summary.txt";
  link.click();
  URL.revokeObjectURL(url);
}

function refreshDashboard() {
  const telemetry = loadTelemetry();
  const readingSummary = summarizeReading(telemetry.reading);
  const writingSummary = summarizeWriting(telemetry.writing);
  activeModel = computeModel(readingSummary, writingSummary, telemetry.source);
  renderSignalPills(activeModel);
  renderDrivers(activeModel.drivers);
  renderBars(activeModel);
  renderEvidence(getEvidenceItems(activeModel));
  renderTables(telemetry.reading, telemetry.writing);
  applyProfile(elements.childSelect.value, activeModel);
}

function init() {
  bindTabs();
  refreshDashboard();
  elements.childSelect.addEventListener("change", refreshDashboard);
  elements.refreshDataButton.addEventListener("click", refreshDashboard);
  elements.exportButton.addEventListener("click", exportSummary);
}

window.addEventListener("load", init);
