class FocusTracker {
  constructor(options) {
    this.toggleButton = options.toggleButton;
    this.panel = options.panel;
    this.badge = options.badge;
    this.detail = options.detail;
    this.timerValue = options.timerValue;
    this.progressBar = options.progressBar;
    this.coordinates = options.coordinates;
    this.cameraHost = options.cameraHost;
    this.placeholder = options.placeholder;
    this.landmarkCanvas = options.landmarkCanvas;
    this.mapCanvas = options.mapCanvas;
    this.onDistracted = options.onDistracted || (() => {});
    this.onStateChange = options.onStateChange || (() => {});
    this.distractionThreshold = options.distractionThreshold || 5000;

    this.enabled = false;
    this.stream = null;
    this.video = null;
    this.faceMesh = null;
    this.processing = false;
    this.loopFrame = 0;
    this.monitorInterval = null;
    this.lastFaceAt = 0;
    this.lastGazeAt = 0;
    this.distractionStartedAt = 0;
    this.alertSent = false;
    this.calibrationFrames = 0;
    this.closedEyeFrames = 0;
    this.latestMetrics = null;
    this.smoothedRelative = { x: 0, y: 0 };
    this.gazeTrail = [];
    this.telemetry = [];
    this.landmarkCtx = this.landmarkCanvas.getContext("2d");
    this.mapCtx = this.mapCanvas.getContext("2d");

    this.leftEyeIndices = [33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246];
    this.rightEyeIndices = [362, 382, 381, 380, 374, 373, 390, 249, 263, 466, 388, 387, 386, 385, 384, 398];
    this.leftIrisIndices = [468, 469, 470, 471, 472];
    this.rightIrisIndices = [473, 474, 475, 476, 477];

    this.handleToggle = this.handleToggle.bind(this);
    this.handleResize = this.handleResize.bind(this);
  }

  init() {
    this.toggleButton.addEventListener("click", this.handleToggle);
    window.addEventListener("resize", this.handleResize);
    this.drawMap();
    window.pixieDixieFocusTelemetry = this.telemetry;
  }

  async handleToggle() {
    if (this.enabled) {
      await this.stop();
      return;
    }

    await this.start();
  }

  async start() {
    const localhostUrl = this.getLocalhostUrl();
    if (window.location.protocol !== "https:" && window.location.hostname === "127.0.0.1") {
      this.showError(`Open this page with ${localhostUrl}. Camera AI blocks 127.0.0.1 over plain HTTP.`);
      return;
    }

    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost") {
      this.showError("Camera AI needs HTTPS or http://localhost for the webcam tracker.");
      return;
    }

    if (typeof window.FaceMesh !== "function") {
      this.showError("MediaPipe FaceMesh did not load.");
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      this.showError("This browser does not expose webcam access.");
      return;
    }

    this.panel.hidden = false;
    this.panel.classList.add("is-visible");
    this.panel.dataset.state = "booting";
    this.updateToggle(true, "Starting...");
    this.setTrackerState("Booting", "Opening camera and face landmarks...", 0);

    try {
      await this.ensureVideo();
      await this.startCamera();
      await this.ensureFaceMesh();

      this.enabled = true;
      this.lastFaceAt = 0;
      this.lastGazeAt = 0;
      this.distractionStartedAt = 0;
      this.alertSent = false;
      this.calibrationFrames = 0;
      this.closedEyeFrames = 0;
      this.latestMetrics = null;
      this.smoothedRelative = { x: 0, y: 0 };
      this.gazeTrail = [];
      this.clearLandmarks();
      this.mountCamera();
      this.startProcessingLoop();
      this.startMonitoring();
      this.updateToggle(true, "Eye Tracker On");
      this.coordinates.textContent = "Calibrating gaze...";
      this.setTrackerState("Searching", "FaceMesh is live. Keep both eyes visible for calibration.", 0);
      this.onStateChange({ level: "idle", text: "FaceMesh tracker is on." });
    } catch (error) {
      this.showError("The webcam or face landmark model could not start.");
    }
  }

  async stop() {
    this.enabled = false;
    this.processing = false;
    this.stopMonitoring();
    this.stopProcessingLoop();
    this.stopCamera();
    this.lastFaceAt = 0;
    this.lastGazeAt = 0;
    this.distractionStartedAt = 0;
    this.alertSent = false;
    this.calibrationFrames = 0;
    this.closedEyeFrames = 0;
    this.latestMetrics = null;
    this.smoothedRelative = { x: 0, y: 0 };
    this.gazeTrail = [];

    this.panel.dataset.state = "off";
    this.panel.classList.remove("is-live");
    this.panel.classList.remove("is-visible");
    this.panel.hidden = true;
    this.placeholder.hidden = false;
    this.cameraHost.replaceChildren(this.placeholder, this.landmarkCanvas);
    this.updateToggle(false, "Eye Tracker Off");
    this.setTrackerState("Idle", "Tracker is off.", 0);
    this.coordinates.textContent = "Waiting for eyes...";
    this.clearLandmarks();
    this.drawMap();
    this.onStateChange({ level: "idle", text: "Focus tracker is off." });
  }

  showError(message) {
    this.enabled = false;
    this.processing = false;
    this.stopMonitoring();
    this.stopProcessingLoop();
    this.stopCamera();
    this.panel.hidden = false;
    this.panel.classList.add("is-visible");
    this.panel.dataset.state = "error";
    this.panel.classList.remove("is-live");
    this.updateToggle(false, "Eye Tracker Off");
    this.setTrackerState("Error", message, 1);
    this.coordinates.textContent = "Tracker unavailable";
    this.placeholder.hidden = false;
    this.cameraHost.replaceChildren(this.placeholder, this.landmarkCanvas);
    this.clearLandmarks();
    this.drawMap();
    this.onStateChange({ level: "warn", text: message });
  }

  updateToggle(isOn, label) {
    this.toggleButton.textContent = label;
    this.toggleButton.setAttribute("aria-pressed", String(isOn));
    this.toggleButton.classList.toggle("is-active", isOn);
  }

  async ensureVideo() {
    if (this.video) {
      return;
    }

    this.video = document.createElement("video");
    this.video.className = "focus-tracker__video";
    this.video.autoplay = true;
    this.video.muted = true;
    this.video.playsInline = true;
  }

  async startCamera() {
    this.stopCamera();
    this.stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 640 },
        height: { ideal: 480 },
      },
      audio: false,
    });

    this.video.srcObject = this.stream;
    await this.video.play();
    await this.waitForVideoMetadata();
    this.syncCanvasSizes();
  }

  stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }

    if (this.video) {
      this.video.srcObject = null;
    }
  }

  waitForVideoMetadata() {
    return new Promise((resolve) => {
      if (this.video.videoWidth && this.video.videoHeight) {
        resolve();
        return;
      }

      const onLoaded = () => {
        this.video.removeEventListener("loadedmetadata", onLoaded);
        resolve();
      };

      this.video.addEventListener("loadedmetadata", onLoaded);
    });
  }

  async ensureFaceMesh() {
    if (this.faceMesh) {
      return;
    }

    this.faceMesh = new window.FaceMesh({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
    });

    this.faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.65,
      minTrackingConfidence: 0.65,
    });

    this.faceMesh.onResults((results) => this.handleResults(results));
  }

  mountCamera() {
    this.placeholder.hidden = true;
    this.cameraHost.replaceChildren(this.video, this.landmarkCanvas);
    this.syncCanvasSizes();
  }

  syncCanvasSizes() {
    const width = this.video?.videoWidth || 640;
    const height = this.video?.videoHeight || 480;
    this.landmarkCanvas.width = width;
    this.landmarkCanvas.height = height;
  }

  startProcessingLoop() {
    this.stopProcessingLoop();

    const step = async () => {
      if (!this.enabled) {
        return;
      }

      if (!this.processing && this.video?.readyState >= 2) {
        this.processing = true;
        try {
          await this.faceMesh.send({ image: this.video });
        } catch (error) {
          this.showError("The face landmark model stopped responding.");
          return;
        } finally {
          this.processing = false;
        }
      }

      this.loopFrame = window.requestAnimationFrame(step);
    };

    this.loopFrame = window.requestAnimationFrame(step);
  }

  stopProcessingLoop() {
    if (this.loopFrame) {
      window.cancelAnimationFrame(this.loopFrame);
      this.loopFrame = 0;
    }
  }

  startMonitoring() {
    this.stopMonitoring();
    this.monitorInterval = window.setInterval(() => this.updateAttentionState(), 160);
    window.pixieDixieFocusTelemetry = this.telemetry;
  }

  stopMonitoring() {
    if (this.monitorInterval) {
      window.clearInterval(this.monitorInterval);
      this.monitorInterval = null;
    }
  }

  handleResults(results) {
    this.syncCanvasSizes();
    this.clearLandmarks();

    const face = results.multiFaceLandmarks?.[0];
    if (!face) {
      this.latestMetrics = null;
      return;
    }

    const metrics = this.extractMetrics(face);
    if (!metrics) {
      this.latestMetrics = null;
      return;
    }

    const now = performance.now();
    this.lastFaceAt = now;
    this.lastGazeAt = now;
    this.calibrationFrames += 1;
    this.closedEyeFrames = metrics.ear < 0.19 ? this.closedEyeFrames + 1 : 0;
    metrics.eyesClosed = this.closedEyeFrames >= 4;
    this.updateSmoothedGaze(metrics);
    metrics.focused = this.isFocused(metrics);
    this.latestMetrics = metrics;

    this.drawFaceOverlay(metrics);
    this.pushGazePoint(metrics.gazeMapPoint, now);
    this.coordinates.textContent = `gaze ${Math.round(metrics.gazeMapPoint.x * 100)}% · ${Math.round(metrics.gazeMapPoint.y * 100)}%`;
    this.drawMap();
  }

  extractMetrics(face) {
    const leftEyePoints = this.indicesToPoints(face, this.leftEyeIndices);
    const rightEyePoints = this.indicesToPoints(face, this.rightEyeIndices);
    const leftIrisPoints = this.indicesToPoints(face, this.leftIrisIndices);
    const rightIrisPoints = this.indicesToPoints(face, this.rightIrisIndices);

    if (!leftEyePoints.length || !rightEyePoints.length || !leftIrisPoints.length || !rightIrisPoints.length) {
      return null;
    }

    const leftEyeBox = this.pointsToBox(leftEyePoints);
    const rightEyeBox = this.pointsToBox(rightEyePoints);
    const leftPupil = this.averagePoint(leftIrisPoints);
    const rightPupil = this.averagePoint(rightIrisPoints);
    const faceCenter = this.averagePoint([face[1], face[6], face[168], face[195]].map((landmark) => this.landmarkToPoint(landmark)));
    const faceCenterNormalized = this.averagePoint([face[1], face[6], face[168], face[195]].map((landmark) => ({
      x: landmark.x,
      y: landmark.y,
    })));

    const leftRelative = this.relativeToEye(leftPupil, leftEyeBox);
    const rightRelative = this.relativeToEye(rightPupil, rightEyeBox);
    const avgX = (leftRelative.x + rightRelative.x) / 2;
    const avgY = (leftRelative.y + rightRelative.y) / 2;
    const ear = this.calculateEar(face);

    return {
      face,
      leftEyePoints,
      rightEyePoints,
      leftEyeBox,
      rightEyeBox,
      leftPupil,
      rightPupil,
      faceCenter,
      faceCenterNormalized,
      avgX,
      avgY,
      ear,
      eyesClosed: false,
      lookingAway: false,
      gazeMapPoint: { x: 0.5, y: 0.5 },
      focusReason: "Calibrating eye landmarks.",
    };
  }

  updateAttentionState() {
    if (!this.enabled) {
      return;
    }

    const now = performance.now();
    const faceVisible = now - this.lastFaceAt <= 1200;
    const tabInactive = document.visibilityState === "hidden";

    if (tabInactive) {
      this.markDistracted("Game tab is not active.", now);
      return;
    }

    if (!faceVisible || !this.latestMetrics) {
      this.markDistracted("Eyes are not visible.", now);
      return;
    }

    if (this.calibrationFrames < 12) {
      this.distractionStartedAt = 0;
      this.alertSent = false;
      this.panel.dataset.state = "booting";
      this.panel.classList.remove("is-live");
      this.setTrackerState("Calibrating", "Face landmarks found. Keep both eyes steady for a moment.", 0);
      this.onStateChange({ level: "idle", text: "Calibrating eye landmarks." });
      return;
    }

    if (this.latestMetrics.eyesClosed) {
      this.markDistracted("Eyes are closed.", now);
      return;
    }

    if (this.latestMetrics.focused) {
      this.distractionStartedAt = 0;
      this.alertSent = false;
      this.panel.dataset.state = "focused";
      this.panel.classList.add("is-live");
      this.setTrackerState("Focused", "Eye landmarks are active and the child is looking at the screen.", 0);
      this.onStateChange({ level: "good", text: "Student is focused on the screen." });
      return;
    }

    this.markDistracted(this.latestMetrics.focusReason || "Gaze moved away from the mission screen.", now);
  }

  markDistracted(reason, now) {
    if (!this.distractionStartedAt) {
      this.distractionStartedAt = now;
    }

    const elapsed = now - this.distractionStartedAt;
    const progress = Math.min(elapsed / this.distractionThreshold, 1);
    const secondsLeft = Math.max(0, (this.distractionThreshold - elapsed) / 1000);

    this.panel.dataset.state = "warn";
    this.panel.classList.remove("is-live");
    this.setTrackerState("Watching", reason, progress, secondsLeft);
    this.onStateChange({ level: "warn", text: reason });

    if (elapsed >= this.distractionThreshold && !this.alertSent) {
      this.alertSent = true;
      this.telemetry.push({
        startedAtMs: Math.round(this.distractionStartedAt),
        alertedAtMs: Math.round(now),
        reason,
      });
      window.pixieDixieFocusTelemetry = this.telemetry;
      this.onDistracted({ reason, seconds: Number((elapsed / 1000).toFixed(1)) });
    }
  }

  setTrackerState(title, detail, progress, secondsLeft = this.distractionThreshold / 1000) {
    this.badge.textContent = title;
    this.detail.textContent = detail;
    this.timerValue.textContent = `${secondsLeft.toFixed(1)}s`;
    this.progressBar.style.transform = `scaleX(${Math.max(0, Math.min(progress, 1))})`;
  }

  drawFaceOverlay(metrics) {
    this.drawEyeShape(metrics.leftEyePoints, "rgba(115, 215, 255, 0.9)");
    this.drawEyeShape(metrics.rightEyePoints, "rgba(115, 215, 255, 0.9)");
    this.drawEyeBox(metrics.leftEyeBox, "Left Eye");
    this.drawEyeBox(metrics.rightEyeBox, "Right Eye");
    this.drawPupil(metrics.leftPupil, "Left Pupil");
    this.drawPupil(metrics.rightPupil, "Right Pupil");

    this.landmarkCtx.beginPath();
    this.landmarkCtx.strokeStyle = "rgba(143, 240, 169, 0.4)";
    this.landmarkCtx.lineWidth = 2;
    this.landmarkCtx.moveTo(metrics.leftPupil.x, metrics.leftPupil.y);
    this.landmarkCtx.lineTo(metrics.rightPupil.x, metrics.rightPupil.y);
    this.landmarkCtx.stroke();

    this.drawStatusOverlay(metrics);
  }

  drawEyeShape(points, color) {
    if (!points.length) {
      return;
    }

    this.landmarkCtx.beginPath();
    this.landmarkCtx.strokeStyle = color;
    this.landmarkCtx.lineWidth = 2;
    this.landmarkCtx.moveTo(points[0].x, points[0].y);
    for (let index = 1; index < points.length; index += 1) {
      this.landmarkCtx.lineTo(points[index].x, points[index].y);
    }
    this.landmarkCtx.closePath();
    this.landmarkCtx.stroke();

    points.forEach((point) => {
      this.landmarkCtx.beginPath();
      this.landmarkCtx.fillStyle = "rgba(244, 251, 255, 0.92)";
      this.landmarkCtx.arc(point.x, point.y, 1.8, 0, Math.PI * 2);
      this.landmarkCtx.fill();
    });
  }

  drawEyeBox(box, label) {
    this.landmarkCtx.save();
    this.landmarkCtx.strokeStyle = "rgba(255, 203, 89, 0.95)";
    this.landmarkCtx.fillStyle = "rgba(255, 203, 89, 0.1)";
    this.landmarkCtx.lineWidth = 2;
    this.landmarkCtx.beginPath();
    this.drawRoundedRect(this.landmarkCtx, box.x, box.y, box.width, box.height, 12);
    this.landmarkCtx.fill();
    this.landmarkCtx.stroke();

    this.drawCanvasTag(label, box.x + box.width / 2, Math.max(18, box.y - 12), {
      fill: "rgba(7, 24, 43, 0.94)",
      stroke: "rgba(255, 203, 89, 0.75)",
      text: "#f4fbff",
    });
    this.landmarkCtx.restore();
  }

  drawPupil(point, label) {
    this.landmarkCtx.beginPath();
    this.landmarkCtx.strokeStyle = "rgba(143, 240, 169, 0.96)";
    this.landmarkCtx.lineWidth = 2;
    this.landmarkCtx.arc(point.x, point.y, 8, 0, Math.PI * 2);
    this.landmarkCtx.stroke();

    this.landmarkCtx.beginPath();
    this.landmarkCtx.fillStyle = "#8ff0a9";
    this.landmarkCtx.arc(point.x, point.y, 3.5, 0, Math.PI * 2);
    this.landmarkCtx.fill();

    this.drawCanvasTag(label, point.x, point.y + 20, {
      fill: "rgba(7, 24, 43, 0.9)",
      stroke: "rgba(143, 240, 169, 0.82)",
      text: "#ebfff4",
    });
  }

  pushGazePoint(gazePoint, now) {
    const point = {
      x: gazePoint.x * window.innerWidth,
      y: gazePoint.y * window.innerHeight,
      time: now,
    };

    this.gazeTrail.push(point);
    if (this.gazeTrail.length > 36) {
      this.gazeTrail.shift();
    }
  }

  clearLandmarks() {
    this.landmarkCtx.clearRect(0, 0, this.landmarkCanvas.width, this.landmarkCanvas.height);
  }

  drawMap() {
    const width = this.mapCanvas.width;
    const height = this.mapCanvas.height;
    this.mapCtx.clearRect(0, 0, width, height);

    const gradient = this.mapCtx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "rgba(85, 209, 216, 0.22)");
    gradient.addColorStop(1, "rgba(255, 203, 89, 0.08)");
    this.mapCtx.fillStyle = gradient;
    this.mapCtx.fillRect(0, 0, width, height);

    this.mapCtx.strokeStyle = "rgba(255,255,255,0.08)";
    this.mapCtx.lineWidth = 1;
    for (let column = 1; column < 4; column += 1) {
      const x = (width / 4) * column;
      this.mapCtx.beginPath();
      this.mapCtx.moveTo(x, 0);
      this.mapCtx.lineTo(x, height);
      this.mapCtx.stroke();
    }
    for (let row = 1; row < 3; row += 1) {
      const y = (height / 3) * row;
      this.mapCtx.beginPath();
      this.mapCtx.moveTo(0, y);
      this.mapCtx.lineTo(width, y);
      this.mapCtx.stroke();
    }

    if (!this.gazeTrail.length) {
      this.mapCtx.fillStyle = "rgba(244, 251, 255, 0.7)";
      this.mapCtx.font = "600 14px Trebuchet MS";
      this.mapCtx.textAlign = "center";
      this.mapCtx.fillText("Live gaze trail appears here", width / 2, height / 2);
      return;
    }

    this.gazeTrail.forEach((point, index) => {
      const alpha = (index + 1) / this.gazeTrail.length;
      const x = (point.x / Math.max(window.innerWidth, 1)) * width;
      const y = (point.y / Math.max(window.innerHeight, 1)) * height;
      this.mapCtx.beginPath();
      this.mapCtx.fillStyle = `rgba(255, 203, 89, ${0.15 + alpha * 0.75})`;
      this.mapCtx.arc(x, y, 3 + alpha * 4, 0, Math.PI * 2);
      this.mapCtx.fill();
    });

    const latest = this.gazeTrail[this.gazeTrail.length - 1];
    const latestX = (latest.x / Math.max(window.innerWidth, 1)) * width;
    const latestY = (latest.y / Math.max(window.innerHeight, 1)) * height;

    this.mapCtx.beginPath();
    this.mapCtx.fillStyle = "#8ff0a9";
    this.mapCtx.arc(latestX, latestY, 6, 0, Math.PI * 2);
    this.mapCtx.fill();

    this.mapCtx.beginPath();
    this.mapCtx.strokeStyle = "rgba(143, 240, 169, 0.65)";
    this.mapCtx.lineWidth = 2;
    this.mapCtx.arc(latestX, latestY, 12, 0, Math.PI * 2);
    this.mapCtx.stroke();
  }

  indicesToPoints(face, indices) {
    return indices.map((index) => this.landmarkToPoint(face[index]));
  }

  landmarkToPoint(landmark) {
    return {
      x: landmark.x * this.landmarkCanvas.width,
      y: landmark.y * this.landmarkCanvas.height,
    };
  }

  calculateEar(face) {
    const leftA = this.landmarkDistance(face[159], face[145]);
    const leftB = this.landmarkDistance(face[158], face[153]);
    const leftC = this.landmarkDistance(face[33], face[133]);
    const rightA = this.landmarkDistance(face[386], face[374]);
    const rightB = this.landmarkDistance(face[385], face[380]);
    const rightC = this.landmarkDistance(face[362], face[263]);
    const leftEar = leftC > 0 ? (leftA + leftB) / (2 * leftC) : 0.25;
    const rightEar = rightC > 0 ? (rightA + rightB) / (2 * rightC) : 0.25;
    return (leftEar + rightEar) / 2;
  }

  landmarkDistance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  averagePoint(points) {
    const sum = points.reduce(
      (total, point) => ({
        x: total.x + point.x,
        y: total.y + point.y,
      }),
      { x: 0, y: 0 },
    );

    return {
      x: sum.x / points.length,
      y: sum.y / points.length,
    };
  }

  pointsToBox(points) {
    const xs = points.map((point) => point.x);
    const ys = points.map((point) => point.y);
    const xMin = Math.min(...xs);
    const xMax = Math.max(...xs);
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    const padding = 12;
    const x = Math.max(0, xMin - padding);
    const y = Math.max(0, yMin - padding);
    const width = Math.min(this.landmarkCanvas.width - x, xMax - xMin + padding * 2);
    const height = Math.min(this.landmarkCanvas.height - y, yMax - yMin + padding * 2);

    return {
      x,
      y,
      width,
      height,
    };
  }

  relativeToEye(pupil, box) {
    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;

    return {
      x: (pupil.x - centerX) / Math.max(box.width / 2, 1),
      y: (pupil.y - centerY) / Math.max(box.height / 2, 1),
    };
  }

  clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  updateSmoothedGaze(metrics) {
    if (this.calibrationFrames <= 1) {
      this.smoothedRelative = {
        x: metrics.avgX,
        y: metrics.avgY,
      };
    } else {
      this.smoothedRelative = {
        x: this.smoothedRelative.x * 0.72 + metrics.avgX * 0.28,
        y: this.smoothedRelative.y * 0.72 + metrics.avgY * 0.28,
      };
    }

    metrics.smoothedAvgX = this.smoothedRelative.x;
    metrics.smoothedAvgY = this.smoothedRelative.y;
    metrics.gazeMapPoint = {
      x: this.clamp(0.5 - metrics.smoothedAvgX * 1.18, 0.04, 0.96),
      y: this.clamp(0.5 + metrics.smoothedAvgY * 1.22, 0.04, 0.96),
    };
  }

  isFocused(metrics) {
    const centeredFace =
      metrics.faceCenterNormalized.x >= 0.18 &&
      metrics.faceCenterNormalized.x <= 0.82 &&
      metrics.faceCenterNormalized.y >= 0.14 &&
      metrics.faceCenterNormalized.y <= 0.86;

    const lookingAway =
      Math.abs(metrics.smoothedAvgX) > 0.18 ||
      Math.abs(metrics.smoothedAvgY) > 0.16;

    metrics.lookingAway = lookingAway;
    metrics.centeredFace = centeredFace;

    if (metrics.eyesClosed) {
      metrics.focusReason = "Eyes are closed.";
      return false;
    }

    if (!centeredFace) {
      metrics.focusReason = "Face moved away from the center.";
      return false;
    }

    if (lookingAway) {
      metrics.focusReason = "Eyes moved away from the mission screen.";
      return false;
    }

    metrics.focusReason = "Eyes are on the mission screen.";
    return true;
  }

  drawStatusOverlay(metrics) {
    const label = metrics.eyesClosed
      ? `Eyes Closed · EAR ${metrics.ear.toFixed(2)}`
      : metrics.lookingAway
        ? "Looking Away"
        : `Tracking · EAR ${metrics.ear.toFixed(2)}`;

    const fill = metrics.eyesClosed
      ? "rgba(255, 138, 138, 0.18)"
      : metrics.lookingAway
        ? "rgba(255, 203, 89, 0.18)"
        : "rgba(143, 240, 169, 0.18)";

    const stroke = metrics.eyesClosed
      ? "rgba(255, 138, 138, 0.7)"
      : metrics.lookingAway
        ? "rgba(255, 203, 89, 0.72)"
        : "rgba(143, 240, 169, 0.72)";

    this.drawCanvasTag(label, 96, this.landmarkCanvas.height - 18, {
      fill,
      stroke,
      text: "#f4fbff",
      align: "left",
    });
  }

  drawCanvasTag(text, x, y, options = {}) {
    const fill = options.fill || "rgba(7, 24, 43, 0.92)";
    const stroke = options.stroke || "rgba(255,255,255,0.24)";
    const color = options.text || "#f4fbff";
    const align = options.align || "center";
    const paddingX = 10;

    this.landmarkCtx.save();
    this.landmarkCtx.font = "700 11px Trebuchet MS";
    this.landmarkCtx.textAlign = align;
    this.landmarkCtx.textBaseline = "middle";
    const width = this.landmarkCtx.measureText(text).width;
    const rectWidth = width + paddingX * 2;
    const rectHeight = 24;
    const rectX = align === "left" ? x : x - rectWidth / 2;
    const rectY = y - rectHeight / 2;

    this.landmarkCtx.beginPath();
    this.drawRoundedRect(this.landmarkCtx, rectX, rectY, rectWidth, rectHeight, 12);
    this.landmarkCtx.fillStyle = fill;
    this.landmarkCtx.fill();
    this.landmarkCtx.strokeStyle = stroke;
    this.landmarkCtx.lineWidth = 1.5;
    this.landmarkCtx.stroke();

    this.landmarkCtx.fillStyle = color;
    const textX = align === "left" ? x + paddingX : x;
    this.landmarkCtx.save();
    this.landmarkCtx.translate(textX, y + 1);
    this.landmarkCtx.scale(-1, 1);
    this.landmarkCtx.textAlign = align === "left" ? "right" : align;
    this.landmarkCtx.fillText(text, 0, 0);
    this.landmarkCtx.restore();
    this.landmarkCtx.restore();
  }

  handleResize() {
    this.syncCanvasSizes();
    this.clearLandmarks();
    this.drawMap();
  }

  getLocalhostUrl() {
    const url = new URL(window.location.href);
    url.hostname = "localhost";
    return url.toString();
  }

  drawRoundedRect(ctx, x, y, width, height, radius) {
    const r = Math.max(0, Math.min(radius, width / 2, height / 2));
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

window.FocusTracker = FocusTracker;
