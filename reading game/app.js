const steps = [
  {
    type: "scene",
    mode: "Story",
    title: "Earth needs you!",
    subtitle: "Watch the cutscene.",
    visual: { kind: "emoji", value: "🌍", caption: "Earth is in danger." },
    turns: [
      { speaker: "pixie", text: "Dixie is coming! Help me save Earth!" },
      { speaker: "dixie", text: "I will destroy your world... ha ha ha!" },
    ],
  },
  {
    type: "task",
    mode: "Look",
    title: "Earth animal",
    subtitle: "Tap the right word.",
    visual: { kind: "image", value: "assets/cat.svg", caption: "What is this?" },
    turns: [
      { speaker: "dixie", text: "If you can answer this, maybe I will leave Earth. Ha! What is this?" },
      { speaker: "pixie", text: "Quick! Look at the picture and tap the right word." },
    ],
    questionTurn: { speaker: "pixie", text: "What is this from Earth?" },
    successTurn: { speaker: "pixie", text: "Yes! CAT! We stopped that trick." },
    failTurn: { speaker: "dixie", text: "Nope! Try again, little hero... ha ha!" },
    promptId: 1,
    choices: [
      { icon: "assets/cat.svg", label: "CAT", note: "pet", correct: true, iconType: "image" },
      { icon: "assets/car.svg", label: "CAR", note: "vehicle", correct: false, iconType: "image" },
      { icon: "assets/cap.svg", label: "CAP", note: "hat", correct: false, iconType: "image" },
    ],
    success: "Great! That is CAT.",
    fail: "Try again. Look at the picture.",
  },
  {
    type: "scene",
    mode: "Story",
    title: "A secret word",
    subtitle: "Listen carefully.",
    visual: { kind: "emoji", value: "🛡️", caption: "Remember this clue." },
    turns: [
      { speaker: "dixie", text: "First I will break the shield around Earth... ha ha ha!" },
      { speaker: "pixie", text: "Remember that word. Dixie said shield." },
    ],
  },
  {
    type: "task",
    mode: "Sound",
    title: "Which starts with B?",
    subtitle: "Tap the B word.",
    visual: { kind: "emoji", value: "B", caption: "Listen to the first sound." },
    turns: [
      { speaker: "dixie", text: "Now I will mix the B sounds and muddle your brain... ha ha!" },
      { speaker: "pixie", text: "Listen carefully. B..." },
    ],
    questionTurn: { speaker: "pixie", text: "Which word starts with B?" },
    successTurn: { speaker: "pixie", text: "Yes! Ball starts with B!" },
    failTurn: { speaker: "pixie", text: "Try the B sound again. B..." },
    promptId: 2,
    choices: [
      { icon: "⚽", label: "BALL", note: "starts with B", correct: true },
      { icon: "🪆", label: "DOLL", note: "starts with D", correct: false },
      { icon: "🐶", label: "DOG", note: "starts with D", correct: false },
    ],
    success: "Yes! Ball starts with B.",
    fail: "Try the B sound again.",
  },
  {
    type: "task",
    mode: "Sound",
    title: "Which starts with D?",
    subtitle: "Tap the D word.",
    visual: { kind: "emoji", value: "D", caption: "Listen to the first sound." },
    turns: [
      { speaker: "dixie", text: "One last tricky task before I leave Earth... if you can beat me!" },
      { speaker: "pixie", text: "Listen carefully. D..." },
    ],
    questionTurn: { speaker: "dixie", text: "Which word starts with D?" },
    successTurn: { speaker: "pixie", text: "Yes! Dog starts with D! Earth is safe!" },
    failTurn: { speaker: "pixie", text: "Try the D sound again. D..." },
    promptId: 3,
    choices: [
      { icon: "🐶", label: "DOG", note: "starts with D", correct: true },
      { icon: "⚽", label: "BALL", note: "starts with B", correct: false },
      { icon: "🛏️", label: "BED", note: "starts with B", correct: false },
    ],
    success: "Yes! Dog starts with D.",
    fail: "Try the D sound again.",
  },
  {
    type: "task",
    mode: "Remember",
    title: "Secret word",
    subtitle: "Pick the story word.",
    visual: { kind: "emoji", value: "❓", caption: "What word did Dixie say before?" },
    turns: [
      { speaker: "dixie", text: "You solved those tasks... but do you remember my secret word? Ha!" },
      { speaker: "pixie", text: "Think back to the earlier story clue." },
    ],
    questionTurn: { speaker: "dixie", text: "Tell me then... what was the word I said before?" },
    successTurn: { speaker: "pixie", text: "Yes! You remembered shield!" },
    failTurn: { speaker: "dixie", text: "Ha! That was not my secret word." },
    promptId: 4,
    choices: [
      { icon: "🛡️", label: "SHIELD", note: "story word", correct: true },
      { icon: "⚽", label: "BALL", note: "from a later task", correct: false },
      { icon: "🐶", label: "DOG", note: "from a later task", correct: false },
    ],
    success: "Yes! You remembered shield.",
    fail: "Think about Dixie's earlier line.",
  },
  {
    type: "scene",
    mode: "Win",
    title: "Earth is safe!",
    subtitle: "Mission complete.",
    visual: { kind: "emoji", value: "🎉", caption: "You won the mission." },
    turns: [
      { speaker: "dixie", text: "Oh no! You won this time... but I will be back! Ha ha!" },
      { speaker: "pixie", text: "You saved Earth! The shield is bright again!" },
    ],
  },
];

const taskCount = steps.filter((step) => step.type === "task").length;

const elements = {
  missionDots: document.getElementById("missionDots"),
  starCount: document.getElementById("starCount"),
  shieldCount: document.getElementById("shieldCount"),
  voiceButton: document.getElementById("voiceButton"),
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
  choiceGrid: document.getElementById("choiceGrid"),
  feedbackStrip: document.getElementById("feedbackStrip"),
  speakButton: document.getElementById("speakButton"),
  mainButton: document.getElementById("mainButton"),
  overlayStart: document.getElementById("overlayStart"),
  startOverlay: document.getElementById("startOverlay"),
  liveRegion: document.getElementById("liveRegion"),
  spaceCanvas: document.getElementById("spaceCanvas"),
  earthCore: document.getElementById("earthCore"),
  orbiterOne: document.getElementById("orbiterOne"),
  orbiterTwo: document.getElementById("orbiterTwo"),
};

class GalaxyRescueGame {
  constructor() {
    this.stepIndex = 0;
    this.turnIndex = 0;
    this.phase = "turns";
    this.stars = 0;
    this.shield = 40;
    this.voiceOn = true;
    this.activeTask = null;
    this.currentBubble = { speaker: "pixie", text: "" };
    this.supportPrompt = null;
    this.supportState = null;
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
  }

  init() {
    this.buildDots();
    this.bindEvents();
    this.prepareVoices();
    this.setupCanvas();
    this.makeStars();
    this.render();
    this.loop(performance.now());
    window.addEventListener("resize", () => {
      this.setupCanvas();
      this.makeStars();
    });
    window.pixieDixieTelemetry = this.telemetry;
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
    elements.voiceButton.addEventListener("click", () => this.toggleVoice());
    elements.restartButton.addEventListener("click", () => this.restart());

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
    this.starscape = Array.from({ length: 120 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.3 + 0.08,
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
    if (this.phase === "support" && this.supportPrompt) {
      return "Bonus Help";
    }

    if (step.type === "task") {
      return `Mission ${this.currentTaskNumber()}/${taskCount}`;
    }

    if (this.stepIndex === steps.length - 1) {
      return "Mission done";
    }

    return `Mission ${this.upcomingTaskNumber()}/${taskCount}`;
  }

  setMainButtonContent(text) {
    let icon = "right-arrow.png";
    if (text === "Play Again" || text === "Start") icon = "play-button.png";
    else if (text === "Continue") icon = "continue.png";
    else if (text.includes("Task") || text.includes("Answer") || text.includes("Count") || text.includes("Finish")) icon = "show-task.png";
    
    elements.mainButton.innerHTML = `<img src="../assets/${icon}" alt="${text}" class="main-button__icon">`;
    elements.mainButton.setAttribute("aria-label", text);
  }

  render() {
    const step = this.currentStep;
    const display = this.phase === "support" && this.supportPrompt ? this.supportPrompt : step;

    elements.modeChip.textContent = display.mode;
    elements.levelChip.textContent = this.getDisplayLevel(step);
    elements.missionTitle.textContent = display.title;
    elements.missionSubtitle.textContent = display.subtitle;
    elements.visualCaption.textContent = display.visual.caption;
    elements.starCount.textContent = String(this.stars);
    elements.shieldCount.textContent = `${Math.max(10, Math.round(this.shield))}%`;
    elements.feedbackStrip.textContent = this.phase === "question"
      ? "Pick the answer."
      : this.phase === "support"
        ? "Count the highlighted letters."
      : this.phase === "resolved"
        ? "Good job. Go to the next mission."
        : "Listen to the conversation.";
    elements.feedbackStrip.className = "feedback-strip";
    elements.choiceGrid.innerHTML = "";
    elements.mainButton.disabled = false;
    elements.speakButton.style.visibility = "visible";
    this.renderVisual(display.visual);

    if (step.type === "scene") {
      this.activeTask = null;
      const isLastTurn = this.turnIndex >= step.turns.length - 1;
      const text = this.stepIndex === steps.length - 1 && isLastTurn ? "Play Again" : isLastTurn ? "Continue" : "Next";
      this.setMainButtonContent(text);
      this.currentBubble = this.currentTurn || { speaker: "pixie", text: "" };
    } else if (this.phase === "turns") {
      const isLastTurn = this.turnIndex >= step.turns.length - 1;
      const text = isLastTurn ? "Show Task" : "Next";
      this.setMainButtonContent(text);
      this.currentBubble = this.currentTurn || { speaker: "pixie", text: "" };
    } else if (this.phase === "question") {
      if (!this.activeTask) {
        this.activeTask = {
          id: step.promptId,
          clicks: 0,
          hits: 0,
          misses: 0,
          replays: 0,
          startedAt: performance.now(),
          finished: false,
        };
      }
      this.currentBubble = step.questionTurn;
      elements.mainButton.disabled = true;
      this.setMainButtonContent("Pick Answer");
      this.renderChoices(step);
    } else if (this.phase === "support" && this.supportPrompt) {
      if (!this.supportState) {
        this.supportState = {
          clicks: 0,
          hits: 0,
          misses: 0,
          replays: 0,
        };
      }
      this.currentBubble = this.supportPrompt.questionTurn;
      elements.mainButton.disabled = true;
      this.setMainButtonContent("Pick Count");
      this.renderChoices(this.supportPrompt);
    } else {
      this.currentBubble = this.resolutionBubble || step.successTurn || { speaker: "pixie", text: step.success };
      elements.mainButton.disabled = false;
      const text = this.stepIndex === steps.length - 1 ? "Play Again" : this.stepIndex === steps.length - 2 ? "Finish Mission" : "Next Mission";
      this.setMainButtonContent(text);
    }

    this.updateDots();
    this.updateSpeaker(this.currentBubble.speaker, this.currentBubble.text);
    this.announce(`${this.currentBubble.speaker === "pixie" ? "Pixie" : "Dixie"} says ${this.currentBubble.text}`);
  }

  renderVisual(visual) {
    elements.visualMedia.classList.remove("visual-card__media--passage");

    if (visual.kind === "image") {
      elements.visualMedia.innerHTML = `<img src="${visual.value}" alt="${visual.caption}">`;
      return;
    }

    if (visual.kind === "passage") {
      elements.visualMedia.classList.add("visual-card__media--passage");
      elements.visualMedia.innerHTML = `<p class="visual-card__passage">${this.highlightBD(visual.value)}</p>`;
      return;
    }

    elements.visualMedia.textContent = visual.value;
  }

  highlightBD(text) {
    return text.replace(/[bd]/gi, (letter) => {
      const variant = letter.toLowerCase() === "b" ? "b" : "d";
      return `<span class="bd-letter bd-letter--${variant}">${letter}</span>`;
    });
  }

  renderChoices(step) {
    elements.choiceGrid.innerHTML = step.choices
      .map(
        (choice, index) => `
          <button class="choice-button" type="button" data-index="${index}">
            <span class="choice-button__icon">${
              choice.iconType === "image"
                ? `<img src="${choice.icon}" alt="${choice.label}">`
                : choice.icon
            }</span>
            <span class="choice-button__text">
              <strong>${choice.label}</strong>
              <span>${choice.note}</span>
            </span>
          </button>
        `,
      )
      .join("");

    elements.choiceGrid.querySelectorAll(".choice-button").forEach((button) => {
      button.addEventListener("click", () => this.handleChoice(Number(button.dataset.index), button));
    });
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
      }
      this.render();
      this.speakCurrent(false);
      return;
    }

    if (this.phase === "question" && this.activeTask && !this.activeTask.finished) {
      elements.feedbackStrip.textContent = "Pick the right answer first.";
      elements.feedbackStrip.className = "feedback-strip warn";
      return;
    }

    if (this.phase === "resolved") {
      this.stepIndex += 1;
      this.turnIndex = 0;
      this.phase = "turns";
      this.activeTask = null;
      this.supportPrompt = null;
      this.supportState = null;
      this.resolutionBubble = null;
      this.render();
      this.speakCurrent(false);
      return;
    }

    this.stepIndex += 1;
    this.turnIndex = 0;
    this.phase = "turns";
    this.render();
    this.speakCurrent(false);
  }

  handleChoice(index, button) {
    const isSupport = this.phase === "support" && this.supportPrompt;
    const step = isSupport ? this.supportPrompt : this.currentStep;
    const state = isSupport ? this.supportState : this.activeTask;

    if (!step || !state || (!isSupport && step.type !== "task") || (!isSupport && this.activeTask.finished)) {
      return;
    }

    const choice = step.choices[index];
    state.clicks += 1;

    if (choice.correct) {
      state.hits += 1;
      this.stars += 1;
      this.shield = Math.min(100, this.shield + 15 - (this.activeTask?.misses || 0) * 2);
      button.classList.add("correct");
      elements.choiceGrid.querySelectorAll(".choice-button").forEach((item) => {
        item.disabled = true;
      });
      elements.feedbackStrip.textContent = `${step.success} Tap "Next Mission".`;
      elements.feedbackStrip.className = "feedback-strip good";
      elements.missionCard.classList.remove("shake");
      elements.missionCard.classList.add("pulse");
      setTimeout(() => elements.missionCard.classList.remove("pulse"), 650);

      if (isSupport) {
        this.phase = "resolved";
        this.resolutionBubble = step.successTurn || { speaker: "pixie", text: step.success };
      } else {
        this.activeTask.finished = true;
        this.saveTelemetry();

        if (this.shouldQueueSupport(this.currentStep, this.activeTask)) {
          this.phase = "support";
          this.supportPrompt = this.createSupportPrompt(this.currentStep.promptId === 2 ? "b" : "d");
          this.supportState = {
            clicks: 0,
            hits: 0,
            misses: 0,
            replays: 0,
          };
          this.resolutionBubble = null;
        } else {
          this.phase = "resolved";
          this.resolutionBubble = step.successTurn || { speaker: "pixie", text: step.success };
        }
      }

      this.updateDots();
      this.render();
      this.speakCurrent(false);
      this.announce((this.resolutionBubble || step.successTurn)?.text || step.success);
    } else {
      state.misses += 1;
      this.shield = Math.max(20, this.shield - 4);
      button.classList.add("wrong");
      button.disabled = true;
      elements.feedbackStrip.textContent = step.fail;
      elements.feedbackStrip.className = "feedback-strip warn";
      this.currentBubble = step.failTurn || { speaker: "dixie", text: step.fail };
      this.updateSpeaker(this.currentBubble.speaker, this.currentBubble.text);
      elements.missionCard.classList.remove("shake");
      void elements.missionCard.offsetWidth;
      elements.missionCard.classList.add("shake");
      this.speakCurrent(false);
      this.announce(this.currentBubble.text);
    }

    elements.shieldCount.textContent = `${Math.round(this.shield)}%`;
    elements.starCount.textContent = String(this.stars);
  }

  saveTelemetry() {
    const step = this.currentStep;
    if (step.type !== "task" || !this.activeTask) {
      return;
    }

    const elapsed = Math.round(performance.now() - this.activeTask.startedAt);
    const accuracy = this.activeTask.clicks ? this.activeTask.hits / this.activeTask.clicks : 0;
    const missrate = this.activeTask.clicks ? this.activeTask.misses / this.activeTask.clicks : 0;

    this.telemetry.push({
      step: step.promptId,
      [`Clicks${step.promptId}`]: this.activeTask.clicks,
      [`Hits${step.promptId}`]: this.activeTask.hits,
      [`Misses${step.promptId}`]: this.activeTask.misses,
      [`Accuracy${step.promptId}`]: Number(accuracy.toFixed(2)),
      [`Missrate${step.promptId}`]: Number(missrate.toFixed(2)),
      replayCount: this.activeTask.replays,
      responseMs: elapsed,
    });

    window.pixieDixieTelemetry = this.telemetry;
    window.localStorage.setItem("pixieDixieTelemetry", JSON.stringify(this.telemetry));
  }

  shouldQueueSupport(step, taskState) {
    return Boolean(step && taskState && taskState.misses > 0 && (step.promptId === 2 || step.promptId === 3));
  }

  createSupportPrompt(letter) {
    if (letter === "b") {
      return {
        type: "task",
        bonus: true,
        mode: "Focus",
        title: "Count the B letters",
        subtitle: "Look at the bright B and D letters.",
        visual: {
          kind: "passage",
          value: "Bob and Deb bring blue bags by bed.",
          caption: "How many B letters can you see?",
        },
        questionTurn: { speaker: "pixie", text: "Count only the B letters." },
        successTurn: { speaker: "pixie", text: "Great focus! You counted the B letters." },
        failTurn: { speaker: "pixie", text: "Count the B letters again. Ignore the D letters." },
        choices: [
          { icon: "7", label: "7", note: "B letters", correct: false },
          { icon: "8", label: "8", note: "B letters", correct: true },
          { icon: "9", label: "9", note: "B letters", correct: false },
        ],
        success: "Nice counting.",
        fail: "Count the B letters again.",
      };
    }

    return {
      type: "task",
      bonus: true,
      mode: "Focus",
      title: "Count the D letters",
      subtitle: "Look at the bright B and D letters.",
      visual: {
        kind: "passage",
        value: "Dad and Bob did draw by a blue door.",
        caption: "How many D letters can you see?",
      },
      questionTurn: { speaker: "pixie", text: "Count only the D letters." },
      successTurn: { speaker: "pixie", text: "Great focus! You counted the D letters." },
      failTurn: { speaker: "pixie", text: "Count the D letters again. Ignore the B letters." },
      choices: [
        { icon: "5", label: "5", note: "D letters", correct: false },
        { icon: "6", label: "6", note: "D letters", correct: false },
        { icon: "7", label: "7", note: "D letters", correct: true },
      ],
      success: "Nice counting.",
      fail: "Count the D letters again.",
    };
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
      [
        "child",
        "kid",
        "young",
        "natural",
        "online",
        "neural",
        "enhanced",
        "google",
        "aria",
        "jenny",
        "libby",
        "sara",
        "sonia",
        "emma",
        "ana",
        "zira",
        "samantha",
        "victoria",
        "karen",
        "moira",
        "ava",
        "allison",
        "female",
        "girl",
        "google us english",
      ],
      ["male", "david", "mark", "guy", "fred", "espeak", "festival", "mbrola", "robot"],
    );

    this.characterVoices.dixie = this.pickVoice(
      [
        "child",
        "kid",
        "young",
        "natural",
        "online",
        "neural",
        "enhanced",
        "google",
        "aria",
        "jenny",
        "libby",
        "sara",
        "sonia",
        "emma",
        "ana",
        "david",
        "mark",
        "guy",
        "fred",
        "daniel",
        "male",
        "google uk english male",
        "microsoft david",
      ],
      ["espeak", "festival", "mbrola", "robot", "whisper"],
      this.characterVoices.pixie?.name,
    );

    if (!this.characterVoices.pixie) {
      this.characterVoices.pixie = this.pickFallbackVoice();
    }

    if (!this.characterVoices.dixie) {
      this.characterVoices.dixie = this.pickFallbackVoice(this.characterVoices.pixie?.name);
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

  pickFallbackVoice(excludeName = "") {
    const englishVoices = this.availableVoices.filter((voice) => /en/i.test(voice.lang));
    const candidates = englishVoices.length ? englishVoices : this.availableVoices;
    const exclude = excludeName.toLowerCase();

    return candidates.find((voice) => voice.name.toLowerCase() !== exclude) || null;
  }

  getVoiceStyle(speaker, text) {
    const excitedLine = /[!?]/.test(text);

    if (speaker === "pixie") {
      return {
        rate: excitedLine ? 1.02 : 0.97,
        pitch: excitedLine ? 1.58 : 1.48,
        volume: 1,
      };
    }

    return {
      rate: excitedLine ? 0.95 : 0.9,
      pitch: /ha ha/i.test(text) ? 1.2 : 1.12,
      volume: 1,
    };
  }

  speakCurrent(countReplay) {
    if (!this.voiceOn || !("speechSynthesis" in window)) {
      return;
    }

    const text = this.currentBubble?.text || "";
    if (!text) {
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    const speaker = this.currentBubble.speaker === "dixie" ? "dixie" : "pixie";
    const voiceStyle = this.getVoiceStyle(speaker, text);
    utterance.rate = voiceStyle.rate;
    utterance.pitch = voiceStyle.pitch;
    utterance.volume = voiceStyle.volume;

    if (!this.availableVoices.length) {
      this.prepareVoices();
    }

    const voice = speaker === "pixie" ? this.characterVoices.pixie : this.characterVoices.dixie;
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "en-US";
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);

    if (countReplay) {
      if (this.phase === "support" && this.supportState) {
        this.supportState.replays += 1;
      } else if (this.activeTask) {
        this.activeTask.replays += 1;
      }
    }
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
    this.shield = 40;
    this.activeTask = null;
    this.currentBubble = { speaker: "pixie", text: "" };
    this.supportPrompt = null;
    this.supportState = null;
    this.resolutionBubble = null;
    this.telemetry = [];
    this.startTime = performance.now();
    window.pixieDixieTelemetry = this.telemetry;
    window.localStorage.removeItem("pixieDixieTelemetry");
    elements.startOverlay.classList.remove("hidden");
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
  const game = new GalaxyRescueGame();
  game.init();
});
