const steps = [
  {
    type: "scene",
    mode: "Story",
    title: "Pixie's ship is broken!",
    subtitle: "Watch the cutscene.",
    visual: {
      kind: "image",
      value: "character/broken spaceship.jpeg",
      caption: "Pixie's spaceship needs repair parts.",
    },
    turns: [
      { speaker: "pixie", text: "Oh no! My spaceship is broken!" },
      { speaker: "dixie", text: "I scrambled your repair words... ha ha ha!" },
      { speaker: "pixie", text: "Help me write the right words so I can fix it." },
    ],
  },
  {
    type: "task",
    taskKind: "spell",
    mode: "Write",
    title: "Write the animal",
    subtitle: "Tap letters or use the keyboard.",
    visual: { kind: "image", value: "assets/cat.svg", caption: "Who is this?" },
    turns: [
      { speaker: "pixie", text: "First repair part. Write the animal name." },
      { speaker: "dixie", text: "Miss one letter and the ship stays broken... ha!" },
    ],
    questionTurn: { speaker: "pixie", text: "Write CAT for the picture." },
    successTurn: { speaker: "pixie", text: "Yes! CAT! One ship part is fixed!" },
    failTurn: { speaker: "dixie", text: "That does not look right yet... ha ha!" },
    promptId: 1,
    rewardPart: "Front light",
    boardLabel: "Write the word",
    helpText: "Look at the picture and build the word.",
    supportHint: "This word starts with C.",
    answer: ["C", "A", "T"],
    bank: ["C", "A", "T", "R", "P"],
    success: "Great writing. That is CAT.",
    fail: "Try again. Look carefully at the picture.",
  },
  {
    type: "scene",
    mode: "Story",
    title: "Dixie's letter trap",
    subtitle: "Listen carefully.",
    visual: { kind: "emoji", value: "🔧", caption: "b and d can look tricky." },
    turns: [
      { speaker: "dixie", text: "Now I will twist the little b and d words... ha ha!" },
      { speaker: "pixie", text: "That is okay. We will write slowly and fix them." },
    ],
  },
  {
    type: "task",
    taskKind: "spell",
    mode: "Write",
    title: "Write the round toy",
    subtitle: "Start with the b sound.",
    visual: { kind: "image", value: "assets/ball.svg", caption: "What toy is this?" },
    turns: [
      { speaker: "dixie", text: "Write this one if you can. I mixed the little b sound!" },
      { speaker: "pixie", text: "Listen carefully. b..." },
    ],
    questionTurn: { speaker: "pixie", text: "Write ball." },
    successTurn: { speaker: "pixie", text: "Yes! ball! The wing is glowing again!" },
    failTurn: { speaker: "pixie", text: "Try again. little b comes first in ball." },
    promptId: 2,
    rewardPart: "Left wing",
    boardLabel: "Write the b word",
    helpText: "Tap the letters to write the toy name.",
    supportHint: "little b has the belly on the right. Start with b.",
    answer: ["b", "a", "l", "l"],
    bank: ["b", "a", "l", "l", "d", "o"],
    success: "Nice. ball starts with b.",
    fail: "Try the b word again.",
  },
  {
    type: "task",
    taskKind: "spell",
    mode: "Write",
    title: "Write the barking friend",
    subtitle: "Start with the d sound.",
    visual: { kind: "image", value: "assets/dog.svg", caption: "Who is this?" },
    turns: [
      { speaker: "dixie", text: "Here comes another mixed word. Ha!" },
      { speaker: "pixie", text: "Listen carefully. d..." },
    ],
    questionTurn: { speaker: "pixie", text: "Write dog." },
    successTurn: { speaker: "pixie", text: "Yes! dog! The engine woke up!" },
    failTurn: { speaker: "pixie", text: "Try again. little d comes first in dog." },
    promptId: 3,
    rewardPart: "Engine spark",
    boardLabel: "Write the d word",
    helpText: "Tap the letters to write the barking friend.",
    supportHint: "little d starts with a tall stick. Start with d.",
    answer: ["d", "o", "g"],
    bank: ["d", "o", "g", "b", "c"],
    success: "Nice. dog starts with d.",
    fail: "Try the d word again.",
  },
  {
    type: "task",
    taskKind: "repair",
    mode: "Repair",
    title: "Fix the mixed word",
    subtitle: "Put the letters back in order.",
    visual: { kind: "image", value: "assets/girl.svg", caption: "Fix the word for this picture." },
    turns: [
      { speaker: "dixie", text: "I mixed this word into GRIL... ha ha!" },
      { speaker: "pixie", text: "Let's repair the letters slowly." },
    ],
    questionTurn: { speaker: "pixie", text: "Fix the word and write GIRL." },
    successTurn: { speaker: "pixie", text: "Yes! GIRL! The ship door is fixed!" },
    failTurn: { speaker: "dixie", text: "Still scrambled! Try to fix it again!" },
    promptId: 4,
    rewardPart: "Door lock",
    boardLabel: "Fix the word",
    helpText: "Dixie mixed the letters. Put them back in the right order.",
    supportHint: "Look carefully. GIRL has I before R.",
    scrambled: "GRIL",
    answer: ["G", "I", "R", "L"],
    bank: ["G", "R", "I", "L"],
    success: "Great repair. The word is GIRL.",
    fail: "Try again. Fix the mixed word.",
  },
  {
    type: "task",
    taskKind: "sentence",
    mode: "Build",
    title: "Build the ship message",
    subtitle: "Put the little message in order.",
    visual: { kind: "emoji", value: "🛠️", caption: "The ship needs one last message." },
    turns: [
      { speaker: "pixie", text: "Last repair code. Build the ship message for me." },
      { speaker: "dixie", text: "I mixed the tiny sentence too... ha ha!" },
    ],
    questionTurn: { speaker: "pixie", text: "Build the message: I FIX SHIP." },
    successTurn: { speaker: "pixie", text: "Yes! The message is right! My ship can fly again!" },
    failTurn: { speaker: "pixie", text: "The words are still mixed. Try the message again." },
    promptId: 5,
    rewardPart: "Launch key",
    boardLabel: "Build the sentence",
    helpText: "Tap the words in the right order.",
    supportHint: "Start with I, then FIX, then SHIP, then a dot.",
    answer: ["I", "FIX", "SHIP", "."],
    bank: ["SHIP", "FIX", ".", "I"],
    success: "Great job. The ship message is ready.",
    fail: "Try again. Put the sentence in order.",
  },
  {
    type: "scene",
    mode: "Win",
    title: "The ship is ready!",
    subtitle: "Mission complete.",
    visual: { kind: "emoji", value: "🚀", caption: "Pixie's spaceship can fly again." },
    turns: [
      { speaker: "dixie", text: "You fixed the ship this time... but I will be back! Ha ha!" },
      { speaker: "pixie", text: "You did it! My spaceship is shining again!" },
    ],
  },
];

const taskCount = steps.filter((step) => step.type === "task").length;

const elements = {
  missionDots: document.getElementById("missionDots"),
  starPill: document.getElementById("starPill"),
  starCount: document.getElementById("starCount"),
  partsCount: document.getElementById("partsCount"),
  shipCount: document.getElementById("shipCount"),
  voiceButton: document.getElementById("voiceButton"),
  focusTrackerToggle: document.getElementById("focusTrackerToggle"),
  restartButton: document.getElementById("restartButton"),
  pixieSide: document.getElementById("pixieSide"),
  dixieSide: document.getElementById("dixieSide"),
  pixieBubble: document.getElementById("pixieBubble"),
  dixieBubble: document.getElementById("dixieBubble"),
  missionCard: document.getElementById("missionCard"),
  modeChip: document.getElementById("modeChip"),
  levelChip: document.getElementById("levelChip"),
  missionTitle: document.getElementById("missionTitle"),
  missionSubtitle: document.getElementById("missionSubtitle"),
  visualMedia: document.getElementById("visualMedia"),
  visualCaption: document.getElementById("visualCaption"),
  writingBoard: document.getElementById("writingBoard"),
  boardLabel: document.getElementById("boardLabel"),
  repairChip: document.getElementById("repairChip"),
  answerDisplay: document.getElementById("answerDisplay"),
  writingHelp: document.getElementById("writingHelp"),
  choiceGrid: document.getElementById("choiceGrid"),
  feedbackStrip: document.getElementById("feedbackStrip"),
  speakButton: document.getElementById("speakButton"),
  eraseButton: document.getElementById("eraseButton"),
  mainButton: document.getElementById("mainButton"),
  overlayStart: document.getElementById("overlayStart"),
  startOverlay: document.getElementById("startOverlay"),
  liveRegion: document.getElementById("liveRegion"),
  spaceCanvas: document.getElementById("spaceCanvas"),
  earthCore: document.getElementById("earthCore"),
  orbiterOne: document.getElementById("orbiterOne"),
  orbiterTwo: document.getElementById("orbiterTwo"),
  focusTrackerPanel: document.getElementById("focusTrackerPanel"),
  focusTrackerBadge: document.getElementById("focusTrackerBadge"),
  focusTrackerDetail: document.getElementById("focusTrackerDetail"),
  focusTrackerTimerValue: document.getElementById("focusTrackerTimerValue"),
  focusTrackerProgressBar: document.getElementById("focusTrackerProgressBar"),
  focusTrackerCoordinates: document.getElementById("focusTrackerCoordinates"),
  focusTrackerCamera: document.getElementById("focusTrackerCamera"),
  focusTrackerPlaceholder: document.getElementById("focusTrackerPlaceholder"),
  focusTrackerLandmarks: document.getElementById("focusTrackerLandmarks"),
  focusTrackerMap: document.getElementById("focusTrackerMap"),
  rewardLayer: document.getElementById("rewardLayer"),
};

class ShipRepairWritingGame {
  constructor() {
    this.stepIndex = 0;
    this.turnIndex = 0;
    this.phase = "turns";
    this.stars = 0;
    this.parts = 0;
    this.ship = 34;
    this.voiceOn = true;
    this.activeTask = null;
    this.currentEntry = [];
    this.currentBubble = { speaker: "pixie", text: "" };
    this.questionBubble = null;
    this.resolutionBubble = null;
    this.availableVoices = [];
    this.characterVoices = {
      pixie: null,
      dixie: null,
    };
    this.telemetry = [];
    this.canvas = elements.spaceCanvas;
    this.ctx = this.canvas.getContext("2d");
    this.starscape = [];
    this.startTime = performance.now();
    this.focusTracker = null;
  }

  init() {
    this.buildDots();
    this.bindEvents();
    this.prepareVoices();
    this.setupCanvas();
    this.makeStars();
    this.setupFocusTracker();
    this.render();
    this.loop(performance.now());
    window.addEventListener("resize", () => {
      this.setupCanvas();
      this.makeStars();
    });
    window.pixieDixieWritingTelemetry = this.telemetry;
  }

  setupFocusTracker() {
    if (!window.FocusTracker) {
      return;
    }

    this.focusTracker = new window.FocusTracker({
      toggleButton: elements.focusTrackerToggle,
      panel: elements.focusTrackerPanel,
      badge: elements.focusTrackerBadge,
      detail: elements.focusTrackerDetail,
      timerValue: elements.focusTrackerTimerValue,
      progressBar: elements.focusTrackerProgressBar,
      coordinates: elements.focusTrackerCoordinates,
      cameraHost: elements.focusTrackerCamera,
      placeholder: elements.focusTrackerPlaceholder,
      landmarkCanvas: elements.focusTrackerLandmarks,
      mapCanvas: elements.focusTrackerMap,
      distractionThreshold: 5000,
      onDistracted: (event) => this.handleFocusLoss(event),
    });

    this.focusTracker.init();
  }

  buildDots() {
    elements.missionDots.innerHTML = Array.from({ length: taskCount }, () => '<span class="mission-dot"></span>').join("");
  }

  bindEvents() {
    elements.overlayStart.addEventListener("click", () => {
      elements.startOverlay.classList.add("hidden");
      this.speakCurrent(false);
    });

    elements.mainButton.addEventListener("click", () => this.handleMainButton());
    elements.speakButton.addEventListener("click", () => this.speakCurrent(true));
    elements.eraseButton.addEventListener("click", () => this.removeToken());
    elements.voiceButton.addEventListener("click", () => this.toggleVoice());
    elements.restartButton.addEventListener("click", () => this.restart());
    window.addEventListener("keydown", (event) => this.handleKeydown(event));

    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => this.prepareVoices();
    }
  }

  setupCanvas() {
    const ratio = window.devicePixelRatio || 1;
    this.canvas.width = Math.floor(window.innerWidth * ratio);
    this.canvas.height = Math.floor(window.innerHeight * ratio);
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  makeStars() {
    this.starscape = Array.from({ length: 130 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.34 + 0.08,
      glow: Math.random() * 0.6 + 0.2,
    }));
  }

  loop(timestamp) {
    this.drawSpace();
    this.animateScene(timestamp);
    requestAnimationFrame((time) => this.loop(time));
  }

  drawSpace() {
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  animateScene(timestamp) {
    const t = (timestamp - this.startTime) / 1000;
    const pixieFloat = Math.sin(t * 1.8) * 10;
    const dixieFloat = Math.sin(t * 1.8 + 1.3) * 10;
    const earthFloat = Math.sin(t * 1.3) * 8;
    const orbitOneX = Math.cos(t * 0.9) * 108;
    const orbitOneY = Math.sin(t * 0.9) * 58;
    const orbitTwoX = Math.cos(t * 1.2 + 2.4) * 138;
    const orbitTwoY = Math.sin(t * 1.2 + 2.4) * 76;

    elements.pixieSide.style.transform = `translateY(${pixieFloat}px)`;
    elements.dixieSide.style.transform = `translateY(${dixieFloat}px)`;
    elements.earthCore.style.transform = `translateY(${earthFloat}px)`;
    elements.orbiterOne.style.transform = `translate(${orbitOneX}px, ${orbitOneY}px)`;
    elements.orbiterTwo.style.transform = `translate(${orbitTwoX}px, ${orbitTwoY}px)`;
  }

  get currentStep() {
    return steps[this.stepIndex];
  }

  get currentTurn() {
    return this.currentStep.turns?.[this.turnIndex] || null;
  }

  currentTaskNumber() {
    const completed = steps.slice(0, this.stepIndex).filter((step) => step.type === "task");
    return completed.length + (this.currentStep.type === "task" ? 1 : 0);
  }

  finishedTaskCount() {
    return steps.slice(0, this.stepIndex).filter((step) => step.type === "task").length;
  }

  upcomingTaskNumber() {
    const done = this.finishedTaskCount();
    return Math.min(done + 1, taskCount);
  }

  getDisplayLevel(step) {
    if (step.type === "task") {
      return `Mission ${this.currentTaskNumber()}/${taskCount}`;
    }

    if (this.stepIndex === steps.length - 1) {
      return "Ship fixed";
    }

    return `Mission ${this.upcomingTaskNumber()}/${taskCount}`;
  }

  setMainButtonContent(text) {
    let icon = "right-arrow.png";
    if (text === "Play Again" || text === "Start") icon = "play-button.png";
    else if (text === "Continue") icon = "continue.png";
    else if (text.includes("Writing") || text.includes("Check") || text.includes("Finish")) icon = "show-task.png";
    
    elements.mainButton.innerHTML = `<img src="../assets/${icon}" alt="${text}" style="height: 2.5rem; width: auto;">`;
    elements.mainButton.setAttribute("aria-label", text);
  }

  render() {
    const step = this.currentStep;
    elements.modeChip.textContent = step.mode;
    elements.levelChip.textContent = this.getDisplayLevel(step);
    elements.missionTitle.textContent = step.title;
    elements.missionSubtitle.textContent = step.subtitle;
    elements.visualCaption.textContent = step.visual.caption;
    elements.starCount.textContent = String(this.stars);
    elements.partsCount.textContent = String(this.parts);
    elements.shipCount.textContent = `${Math.max(10, Math.round(this.ship))}%`;
    elements.choiceGrid.innerHTML = "";
    elements.choiceGrid.classList.remove("choice-grid--tiles");
    elements.mainButton.disabled = false;
    elements.eraseButton.hidden = true;
    elements.eraseButton.disabled = true;
    this.renderVisual(step.visual);

    if (step.type === "scene") {
      this.activeTask = null;
      this.currentEntry = [];
      this.questionBubble = null;
      this.renderIdleBoard("Story Bubble", "Listen to Pixie and Dixie.", "Watch the little story before the next repair word.");
      const isLastTurn = this.turnIndex >= step.turns.length - 1;
      elements.feedbackStrip.textContent = "Listen to the conversation.";
      elements.feedbackStrip.className = "feedback-strip";
      const text = this.stepIndex === steps.length - 1 && isLastTurn ? "Play Again" : isLastTurn ? "Continue" : "Next";
      this.setMainButtonContent(text);
      this.currentBubble = this.currentTurn || { speaker: "pixie", text: "" };
    } else if (this.phase === "turns") {
      this.currentEntry = [];
      this.questionBubble = null;
      this.renderIdleBoard("Repair Pad", `Next part: ${step.rewardPart}`, "Listen first, then write when Pixie tells you.");
      const isLastTurn = this.turnIndex >= step.turns.length - 1;
      elements.feedbackStrip.textContent = "Listen to the conversation.";
      elements.feedbackStrip.className = "feedback-strip";
      const text = isLastTurn ? "Show Writing" : "Next";
      this.setMainButtonContent(text);
      this.currentBubble = this.currentTurn || { speaker: "pixie", text: "" };
    } else if (this.phase === "question") {
      if (!this.activeTask) {
        this.activeTask = {
          id: step.promptId,
          entries: 0,
          backspaces: 0,
          checks: 0,
          misses: 0,
          hits: 0,
          replays: 0,
          startedAt: performance.now(),
          finished: false,
        };
      }
      this.currentBubble = this.questionBubble || step.questionTurn;
      this.renderTaskBoard(step);
      this.renderBank(step);
      elements.choiceGrid.classList.add("choice-grid--tiles");
      elements.feedbackStrip.textContent = step.taskKind === "sentence" ? "Build the tiny message." : "Write the word.";
      elements.feedbackStrip.className = "feedback-strip";
      elements.eraseButton.hidden = false;
      elements.eraseButton.disabled = this.currentEntry.length === 0;
      this.setMainButtonContent(step.taskKind === "sentence" ? "Check Sentence" : "Check Word");
    } else {
      this.renderCompleteBoard(step);
      this.currentBubble = this.resolutionBubble || step.successTurn || { speaker: "pixie", text: step.success };
      elements.feedbackStrip.textContent = "Great job. Move to the next repair part.";
      elements.feedbackStrip.className = "feedback-strip good";
      const text = this.stepIndex === steps.length - 1 ? "Play Again" : this.stepIndex === steps.length - 2 ? "Finish Mission" : "Next Part";
      this.setMainButtonContent(text);
    }

    this.updateDots();
    this.updateSpeaker(this.currentBubble.speaker, this.currentBubble.text);
    this.announce(`${this.currentBubble.speaker === "pixie" ? "Pixie" : "Dixie"} says ${this.currentBubble.text}`);
  }

  renderVisual(visual) {
    if (visual.kind === "image") {
      elements.visualMedia.innerHTML = `<img src="${visual.value}" alt="${visual.caption}">`;
      return;
    }

    elements.visualMedia.textContent = visual.value;
  }

  renderIdleBoard(label, chip, help) {
    elements.boardLabel.textContent = label;
    elements.repairChip.textContent = chip;
    elements.answerDisplay.innerHTML = '<div class="answer-display__placeholder">Ready for the next repair step.</div>';
    elements.writingHelp.textContent = help;
  }

  renderTaskBoard(step) {
    const entered = this.currentEntry.map((index) => step.bank[index]);
    elements.boardLabel.textContent = step.boardLabel;
    elements.repairChip.textContent = step.scrambled ? `Dixie mixed it as ${step.scrambled}` : `Repair part: ${step.rewardPart}`;
    elements.answerDisplay.innerHTML = step.answer
      .map((token, slotIndex) => {
        const value = entered[slotIndex] || "";
        const classes = ["answer-slot"];
        if (step.taskKind === "sentence") {
          classes.push("answer-slot--sentence");
        }
        if (token === ".") {
          classes.push("answer-slot--punctuation");
        }
        if (value) {
          classes.push("is-filled");
        }
        return `
          <div class="${classes.join(" ")}">
            ${value || '<span class="answer-slot__ghost">?</span>'}
          </div>
        `;
      })
      .join("");
    elements.writingHelp.textContent = this.getBoardHelp(step);
  }

  renderCompleteBoard(step) {
    const formatted = this.formatTokens(step.answer, step.taskKind);
    elements.boardLabel.textContent = "Repair Pad";
    elements.repairChip.textContent = `Fixed part: ${step.rewardPart}`;
    elements.answerDisplay.innerHTML = `
      <div class="answer-display__complete">${formatted}</div>
    `;
    elements.writingHelp.textContent = "Pixie used your writing to repair the ship.";
  }

  getBoardHelp(step) {
    if (!this.activeTask || this.activeTask.misses === 0) {
      return step.helpText;
    }

    return step.supportHint || step.helpText;
  }

  renderBank(step) {
    elements.choiceGrid.innerHTML = step.bank
      .map((token, index) => {
        const used = this.currentEntry.includes(index);
        return `
          <button class="choice-button choice-button--tile ${used ? "token-used" : ""}" type="button" data-index="${index}" ${used ? "disabled" : ""}>
            <span class="choice-button__tile">${token}</span>
          </button>
        `;
      })
      .join("");

    elements.choiceGrid.querySelectorAll(".choice-button--tile").forEach((button) => {
      button.addEventListener("click", () => this.addToken(Number(button.dataset.index)));
    });
  }

  addToken(index) {
    const step = this.currentStep;
    if (this.phase !== "question" || step.type !== "task") {
      return;
    }

    if (this.currentEntry.length >= step.answer.length || this.currentEntry.includes(index)) {
      return;
    }

    this.questionBubble = null;
    this.currentEntry.push(index);
    if (this.activeTask) {
      this.activeTask.entries += 1;
    }

    this.render();
  }

  removeToken() {
    const step = this.currentStep;
    if (this.phase !== "question" || step.type !== "task" || this.currentEntry.length === 0) {
      return;
    }

    this.questionBubble = null;
    this.currentEntry.pop();
    if (this.activeTask) {
      this.activeTask.backspaces += 1;
    }

    this.render();
  }

  handleKeydown(event) {
    const step = this.currentStep;
    if (elements.startOverlay && !elements.startOverlay.classList.contains("hidden")) {
      return;
    }

    if (this.phase !== "question" || step.type !== "task") {
      return;
    }

    if (event.key === "Backspace") {
      event.preventDefault();
      this.removeToken();
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      this.checkAnswer();
      return;
    }

    if (step.taskKind === "sentence") {
      if (event.key === ".") {
        event.preventDefault();
        this.addTokenByValue(".");
      }
      return;
    }

    if (/^[a-z]$/i.test(event.key)) {
      event.preventDefault();
      this.addTokenByValue(event.key);
    }
  }

  addTokenByValue(value) {
    const step = this.currentStep;
    const variants = [value, value.toUpperCase(), value.toLowerCase()];
    const index = step.bank.findIndex(
      (token, tokenIndex) => variants.includes(token) && !this.currentEntry.includes(tokenIndex),
    );
    if (index >= 0) {
      this.addToken(index);
    }
  }

  updateSpeaker(speaker, text) {
    const pixieActive = speaker === "pixie";
    elements.pixieSide.classList.toggle("active", pixieActive);
    elements.dixieSide.classList.toggle("active", !pixieActive);
    elements.pixieBubble.classList.toggle("visible", pixieActive && Boolean(text));
    elements.dixieBubble.classList.toggle("visible", !pixieActive && Boolean(text));
    elements.pixieBubble.textContent = pixieActive ? text : "";
    elements.dixieBubble.textContent = !pixieActive ? text : "";
  }

  updateDots() {
    const finishedTasks = this.finishedTaskCount();

    elements.missionDots.querySelectorAll(".mission-dot").forEach((dot, index) => {
      dot.classList.toggle("done", index < finishedTasks);
      dot.classList.toggle("active", this.currentStep.type === "task" && index === this.currentTaskNumber() - 1 && this.phase !== "resolved");
    });
  }

  handleMainButton() {
    const step = this.currentStep;

    if (this.stepIndex === steps.length - 1 && step.type === "scene" && this.turnIndex >= step.turns.length - 1) {
      this.restart();
      return;
    }

    if (step.type === "scene") {
      if (this.turnIndex < step.turns.length - 1) {
        this.turnIndex += 1;
      } else {
        this.stepIndex += 1;
        this.turnIndex = 0;
        this.phase = "turns";
      }
      this.render();
      this.speakCurrent(false);
      return;
    }

    if (this.phase === "turns") {
      if (this.turnIndex < step.turns.length - 1) {
        this.turnIndex += 1;
      } else {
        this.phase = "question";
        this.currentEntry = [];
      }
      this.render();
      this.speakCurrent(false);
      return;
    }

    if (this.phase === "question") {
      this.checkAnswer();
      return;
    }

    if (this.phase === "resolved") {
      this.stepIndex += 1;
      this.turnIndex = 0;
      this.phase = "turns";
      this.activeTask = null;
      this.currentEntry = [];
      this.questionBubble = null;
      this.resolutionBubble = null;
      this.render();
      this.speakCurrent(false);
    }
  }

  checkAnswer() {
    const step = this.currentStep;

    if (step.type !== "task" || !this.activeTask) {
      return;
    }

    this.activeTask.checks += 1;

    if (this.currentEntry.length < step.answer.length) {
      const left = step.answer.length - this.currentEntry.length;
      elements.feedbackStrip.textContent = left === 1 ? "Add one more letter." : `Add ${left} more pieces.`;
      elements.feedbackStrip.className = "feedback-strip warn";
      return;
    }

    const guess = this.currentEntry.map((index) => step.bank[index]);
    const correct = guess.length === step.answer.length && guess.every((token, index) => token === step.answer[index]);

    if (correct) {
      const launchRect = this.getRewardLaunchRect();
      const starsEarned = this.calculateStarReward();
      this.activeTask.hits = 1;
      this.activeTask.finished = true;
      this.stars += starsEarned;
      this.parts += 1;
      this.ship = Math.min(100, this.ship + 14 - this.activeTask.misses * 2);
      this.resolutionBubble = step.successTurn || { speaker: "pixie", text: step.success };
      elements.missionCard.classList.remove("shake");
      elements.missionCard.classList.add("pulse");
      setTimeout(() => elements.missionCard.classList.remove("pulse"), 650);
      this.saveTelemetry(step, guess);
      this.phase = "resolved";
      this.render();
      this.launchStarReward(starsEarned, launchRect);
      this.speakCurrent(false);
      this.announce(this.resolutionBubble.text);
      return;
    }

    this.activeTask.misses += 1;
    this.ship = Math.max(18, this.ship - 4);
    this.questionBubble = step.failTurn || { speaker: "pixie", text: step.fail };
    this.currentEntry = [];
    elements.missionCard.classList.remove("shake");
    void elements.missionCard.offsetWidth;
    elements.missionCard.classList.add("shake");
    this.render();
    elements.feedbackStrip.textContent = step.fail;
    elements.feedbackStrip.className = "feedback-strip warn";
    this.speakCurrent(false);
    this.announce(this.questionBubble.text);
  }

  formatTokens(tokens, taskKind) {
    if (taskKind === "sentence") {
      return tokens.join(" ").replace(" .", ".");
    }

    return tokens.join("");
  }

  calculateStarReward() {
    if (!this.activeTask) {
      return 1;
    }

    if (this.activeTask.misses === 0) {
      return 3;
    }

    if (this.activeTask.misses === 1) {
      return 2;
    }

    return 1;
  }

  getRewardLaunchRect() {
    const source = elements.answerDisplay?.getBoundingClientRect();
    const fallback = elements.missionCard?.getBoundingClientRect();
    return source || fallback || new DOMRect(window.innerWidth / 2, window.innerHeight / 2, 0, 0);
  }

  launchStarReward(starsEarned, launchRect) {
    if (!elements.rewardLayer || !elements.starPill) {
      return;
    }

    const targetRect = elements.starPill.getBoundingClientRect();
    const totalStars = Math.max(starsEarned + 2, 5);

    for (let index = 0; index < totalStars; index += 1) {
      this.spawnRewardStar({
        index,
        totalStars,
        starsEarned,
        launchRect,
        targetRect,
      });
    }

    elements.starPill.classList.remove("status-pill--celebrate");
    void elements.starPill.offsetWidth;
    elements.starPill.classList.add("status-pill--celebrate");
    window.setTimeout(() => elements.starPill.classList.remove("status-pill--celebrate"), 750);
  }

  spawnRewardStar({ index, totalStars, starsEarned, launchRect, targetRect }) {
    const star = document.createElement("div");
    star.className = "reward-star";
    star.textContent = "★";
    star.style.left = `${launchRect.left + launchRect.width / 2}px`;
    star.style.top = `${launchRect.top + launchRect.height / 2}px`;
    star.style.setProperty("--star-size", `${1.1 + Math.random() * 0.9}rem`);
    elements.rewardLayer.appendChild(star);

    const spreadX = (Math.random() - 0.5) * 180;
    const spreadY = -70 - Math.random() * 70;
    const targetX = targetRect.left + targetRect.width / 2 - (launchRect.left + launchRect.width / 2);
    const targetY = targetRect.top + targetRect.height / 2 - (launchRect.top + launchRect.height / 2);
    const delay = index * 70;
    const duration = 820 + Math.random() * 240;
    const scaleBoost = index < starsEarned ? 1.15 : 0.92;

    star.animate(
      [
        {
          transform: "translate(-50%, -50%) translate(0px, 0px) scale(0.55) rotate(0deg)",
          opacity: 0,
        },
        {
          transform: `translate(-50%, -50%) translate(${spreadX}px, ${spreadY}px) scale(${scaleBoost}) rotate(${(index + 1) * 22}deg)`,
          opacity: 1,
          offset: 0.42,
        },
        {
          transform: `translate(-50%, -50%) translate(${targetX}px, ${targetY}px) scale(0.32) rotate(${(index + 1) * 90}deg)`,
          opacity: 0,
        },
      ],
      {
        duration,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      },
    ).finished.finally(() => {
      star.remove();
    });
  }

  saveTelemetry(step, guess) {
    const elapsed = Math.round(performance.now() - this.activeTask.startedAt);
    const accuracy = this.activeTask.checks ? this.activeTask.hits / this.activeTask.checks : 0;

    this.telemetry.push({
      promptId: step.promptId,
      taskKind: step.taskKind,
      rewardPart: step.rewardPart,
      answer: this.formatTokens(step.answer, step.taskKind),
      finalGuess: this.formatTokens(guess, step.taskKind),
      lettersPlaced: this.activeTask.entries,
      backspaces: this.activeTask.backspaces,
      checks: this.activeTask.checks,
      mistakes: this.activeTask.misses,
      accuracy: Number(accuracy.toFixed(2)),
      replayCount: this.activeTask.replays,
      responseMs: elapsed,
      hintUsed: this.activeTask.misses > 0,
      starsEarned: this.calculateStarReward(),
    });

    window.pixieDixieWritingTelemetry = this.telemetry;
    window.localStorage.setItem("pixieDixieWritingTelemetry", JSON.stringify(this.telemetry));
  }

  prepareVoices() {
    if (!("speechSynthesis" in window)) {
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) {
      return;
    }

    this.availableVoices = voices;
    this.characterVoices.pixie = this.pickVoice(
      ["zira", "samantha", "victoria", "karen", "moira", "ava", "allison", "female", "girl", "google us english"],
      ["male", "david", "mark", "guy", "fred"],
    );
    this.characterVoices.dixie = this.pickVoice(
      ["david", "mark", "guy", "fred", "daniel", "male", "google uk english male", "microsoft david"],
      ["female", "zira", "samantha", "victoria", "allison"],
      this.characterVoices.pixie?.name,
    );

    if (!this.characterVoices.dixie && this.availableVoices.length > 1) {
      this.characterVoices.dixie = this.availableVoices.find(
        (voice) => voice.name !== this.characterVoices.pixie?.name && /en/i.test(voice.lang),
      ) || null;
    }
  }

  pickVoice(preferredKeywords, avoidedKeywords, excludeName = "") {
    const englishVoices = this.availableVoices.filter((voice) => /en/i.test(voice.lang));
    const candidates = englishVoices.length ? englishVoices : this.availableVoices;
    const exclude = excludeName.toLowerCase();

    const scored = candidates
      .filter((voice) => voice.name.toLowerCase() !== exclude)
      .map((voice) => {
        const haystack = `${voice.name} ${voice.lang}`.toLowerCase();
        let score = /en-us/i.test(voice.lang) ? 2 : 0;

        preferredKeywords.forEach((keyword) => {
          if (haystack.includes(keyword)) {
            score += 5;
          }
        });

        avoidedKeywords.forEach((keyword) => {
          if (haystack.includes(keyword)) {
            score -= 4;
          }
        });

        if (voice.default) {
          score += 1;
        }

        return { voice, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored[0]?.voice || null;
  }

  speakCurrent(countReplay) {
    if (!this.voiceOn || !("speechSynthesis" in window)) {
      return;
    }

    const text = this.currentBubble?.text || "";
    if (!text) {
      return;
    }

    this.speakLine(text, this.currentBubble.speaker);

    if (countReplay && this.activeTask) {
      this.activeTask.replays += 1;
    }
  }

  speakLine(text, speaker = "pixie") {
    if (!this.voiceOn || !("speechSynthesis" in window) || !text) {
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const isPixie = speaker === "pixie";
    utterance.rate = isPixie ? 0.98 : 0.8;
    utterance.pitch = isPixie ? 1.3 : 0.64;
    utterance.volume = 1;

    if (!this.availableVoices.length) {
      this.prepareVoices();
    }

    const voice = isPixie ? this.characterVoices.pixie : this.characterVoices.dixie;
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  handleFocusLoss(event) {
    elements.feedbackStrip.textContent = "Please save me. Eyes are off the mission screen.";
    elements.feedbackStrip.className = "feedback-strip warn";
    this.announce(`Focus warning. ${event.reason} Please save me.`);
    this.speakLine("Please save me", "pixie");
  }

  toggleVoice() {
    this.voiceOn = !this.voiceOn;
    elements.voiceButton.textContent = this.voiceOn ? "🔊" : "🔇";
    elements.voiceButton.setAttribute("aria-pressed", String(this.voiceOn));
    if (!this.voiceOn) {
      window.speechSynthesis.cancel();
    } else {
      this.speakCurrent(false);
    }
  }

  restart() {
    window.speechSynthesis.cancel();
    this.stepIndex = 0;
    this.turnIndex = 0;
    this.phase = "turns";
    this.stars = 0;
    this.parts = 0;
    this.ship = 34;
    this.activeTask = null;
    this.currentEntry = [];
    this.currentBubble = { speaker: "pixie", text: "" };
    this.questionBubble = null;
    this.resolutionBubble = null;
    this.telemetry = [];
    this.startTime = performance.now();
    window.pixieDixieWritingTelemetry = this.telemetry;
    window.localStorage.removeItem("pixieDixieWritingTelemetry");
    elements.rewardLayer.innerHTML = "";
    elements.startOverlay.classList.remove("hidden");
    if (this.focusTracker?.enabled) {
      this.focusTracker.stop();
    }
    this.render();
  }

  announce(message) {
    elements.liveRegion.textContent = message;
  }
}

window.addEventListener("load", () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }
  const game = new ShipRepairWritingGame();
  game.init();
});
