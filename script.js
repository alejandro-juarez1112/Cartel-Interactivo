/*
  BROKEN ARROWS - Interactive audiovisual poster

  AUDIO SETUP
  - Put your audio file beside index.html.
  - Change CONFIG.audio.fileName below.
  - Playback starts only after pressing "Start Experience" because browsers
    block autoplay, microphone/camera and Web Audio until a user gesture happens.

  LYRICS SETUP
  - Edit LYRICS_TIMELINE below.
  - The current text uses the lyrics provided for this local project.
  - Adjust startTime and endTime by hand if you want tighter sync.
*/

"use strict";

/* -------------------------------------------------------------------------- */
/* Global Configuration                                                       */
/* -------------------------------------------------------------------------- */

const CONFIG = {
  performance: {
    // Lower these values if the browser still struggles on older machines.
    maxPixelRatio: 1,
    visualFps: 45,
    backgroundFps: 24,
    cameraFps: 10,
    audioFps: 30,
    showParticleGlow: false,
  },
  audio: {
    fileName: "A-BA.mp3",
    defaultRate: 1,
    minRate: 0.86,
    maxRate: 1.18,
    rateSmoothing: 0.05,
  },
  palette: ["#ff149d", "#ff4aa2", "#ff7a18", "#ffe84a", "#18f7ff", "#2478ff", "#8c35ff", "#78ff65"],
  particles: {
    baseCount: 72,
    mobileCount: 42,
    maxSpeed: 1.55,
    mouseForce: 0.78,
    cameraForce: 1.85,
    audioForce: 1.55,
    spread: 1.22,
    drift: 0.034,
    twinkle: 0.42,
    maxSparks: 130,
  },
  mouse: {
    sensitivity: 1.15,
    rateInfluence: 0.08,
    distortionRadius: 220,
  },
  camera: {
    sampleWidth: 48,
    sampleHeight: 36,
    motionSensitivity: 42,
    presenceThreshold: 0.08,
  },
  lyrics: {
    // Lyrics begin 34 seconds after pressing play / song time 00:34.
    startOffset: 34,
    emptyText: "Hold on. The words arrive with the light.",
  },
  narrative: {
    introImageDuration: 30,
    fullColorAt: 118,
    colorEase: 1.7,
  },
  instrumentalLights: {
    // Absolute song-time ranges where the poster behaves like EDM concert lights.
    sections: [
      { startTime: 0, endTime: 34 },
      { startTime: 84, endTime: 120 },
      { startTime: 170, endTime: 192 },
      { startTime: 210, endTime: 234.24 },
    ],
    fireworkInterval: 620,
    maxFireworks: 5,
  },
};

/*
  Editable lyric timeline.
  Times are relative to CONFIG.lyrics.startOffset. With startOffset: 34,
  startTime: 0 appears at song time 00:34. mode: "lift", "fracture",
  "whisper" or "solid".
*/
const LYRICS_TIMELINE = [
  // Verse 1: one designed lyric block every 4 seconds.
  { startTime: 0.0, endTime: 4.0, text: "You stripped your love down to the wire", mode: "whisper", accent: 0.75 },
  { startTime: 4.0, endTime: 8.0, text: "Fire shy and cold alone outside", mode: "whisper", accent: 0.82 },
  { startTime: 8.0, endTime: 12.0, text: "You stripped it right down to the wire", mode: "solid", accent: 0.9 },
  { startTime: 12.0, endTime: 16.0, text: "But I see you behind those tired eyes", mode: "solid", accent: 1 },
  { startTime: 16.0, endTime: 20.0, text: "Now as you wade through shadows that live in your heart", mode: "whisper", accent: 0.82 },
  { startTime: 20.0, endTime: 24.0, text: "You'll find the light that leads home", mode: "lift", accent: 1.05 },
  { startTime: 24.0, endTime: 28.0, text: "Cause I see you for you and your beautiful scars", mode: "solid", accent: 0.95 },
  { startTime: 28.0, endTime: 32.0, text: "So take my hand, don't let go", mode: "lift", accent: 1.1 },

  // Chorus: tighter blocks, 3-4 seconds each.
  { startTime: 32.0, endTime: 35.5, text: "Cause it's not too late, it's not too late", mode: "fracture", accent: 1.18 },
  { startTime: 35.5, endTime: 39.0, text: "I, I see the hope in your heart", mode: "lift", accent: 1.35 },
  { startTime: 39.0, endTime: 42.8, text: "And sometimes you lose and sometimes you're shooting", mode: "solid", accent: 1 },
  { startTime: 42.8, endTime: 46.3, text: "Broken arrows in the dark", mode: "fracture", accent: 1.45 },
  { startTime: 46.3, endTime: 50.0, text: "But I, I see the hope in your heart", mode: "lift", accent: 1.3 },

  // Drop: 50.0-86.0 relative / 84.0-120.0 absolute. No text.

  // Verse 2: one designed lyric block every 4 seconds.
  { startTime: 86.0, endTime: 90.0, text: "I've seen the darkness in the light", mode: "whisper", accent: 0.82 },
  { startTime: 90.0, endTime: 94.0, text: "The kind of blue that leaves you lost and blind", mode: "solid", accent: 0.9 },
  { startTime: 94.0, endTime: 98.0, text: "The only thing that's black and white", mode: "fracture", accent: 1 },
  { startTime: 98.0, endTime: 102.0, text: "Is that you don't have to walk alone this time", mode: "lift", accent: 1.05 },
  { startTime: 102.0, endTime: 106.0, text: "We have to tear down walls that live in your heart", mode: "fracture", accent: 1.1 },
  { startTime: 106.0, endTime: 110.0, text: "To find someone you call home", mode: "whisper", accent: 0.86 },
  { startTime: 110.0, endTime: 114.0, text: "Now you see me for me and my beautiful scars", mode: "solid", accent: 0.96 },
  { startTime: 114.0, endTime: 118.0, text: "So take my hand, don't let go", mode: "lift", accent: 1.12 },

  // Chorus: tighter blocks, 3-4 seconds each.
  { startTime: 118.0, endTime: 121.5, text: "Cause it's not too late, it's not too late", mode: "fracture", accent: 1.22 },
  { startTime: 121.5, endTime: 125.0, text: "I, I see the hope in your heart", mode: "lift", accent: 1.36 },
  { startTime: 125.0, endTime: 128.8, text: "And sometimes you lose and sometimes you're shooting", mode: "solid", accent: 1 },
  { startTime: 128.8, endTime: 132.4, text: "Broken arrows in the dark", mode: "fracture", accent: 1.48 },
  { startTime: 132.4, endTime: 136.0, text: "But I, I see the hope in your heart", mode: "lift", accent: 1.3 },

  // Drop: 136.0-158.0 relative / 170.0-192.0 absolute. No text.

  // Final chorus: short, direct blocks.
  { startTime: 158.0, endTime: 161.5, text: "It's not too late, it's not too late", mode: "fracture", accent: 1.28 },
  { startTime: 161.5, endTime: 165.0, text: "I see the hope in your heart", mode: "lift", accent: 1.3 },
  { startTime: 165.0, endTime: 168.8, text: "Sometimes you're losing, sometimes shooting", mode: "solid", accent: 1.05 },
  { startTime: 168.8, endTime: 172.5, text: "Broken arrows in the dark", mode: "fracture", accent: 1.5 },
  { startTime: 172.5, endTime: 176.0, text: "Hohoo", mode: "whisper", accent: 0.8 },
];

/* -------------------------------------------------------------------------- */
/* DOM References                                                             */
/* -------------------------------------------------------------------------- */

const backgroundCanvas = document.querySelector("#backgroundCanvas");
const energyCanvas = document.querySelector("#energyCanvas");
const backgroundContext = backgroundCanvas.getContext("2d");
const energyContext = energyCanvas.getContext("2d");
const audioElement = document.querySelector("#song");
const cameraVideo = document.querySelector("#cameraVideo");
const cameraSampler = document.querySelector("#cameraSampler");
const cameraContext = cameraSampler.getContext("2d", { willReadFrequently: true });
const startButton = document.querySelector("#startButton");
const pauseButton = document.querySelector("#pauseButton");
const cameraButton = document.querySelector("#cameraButton");
const lyricText = document.querySelector("#lyricText");
const introMark = document.querySelector("#introMark");
const audioStatus = document.querySelector("#audioStatus");
const rateStatus = document.querySelector("#rateStatus");
const cameraStatus = document.querySelector("#cameraStatus");

/* -------------------------------------------------------------------------- */
/* State                                                                      */
/* -------------------------------------------------------------------------- */

const state = {
  width: 1,
  height: 1,
  pixelRatio: 1,
  time: 0,
  lastFrameTime: 0,
  lastBackgroundDraw: -Infinity,
  lastCameraSample: -Infinity,
  lastAudioSample: -Infinity,
  lastVisualFrame: -Infinity,
  lastFireworkLaunch: -Infinity,
  particles: [],
  sparks: [],
  fireworks: [],
  activeLyricIndex: -1,
  mouse: {
    x: 0.5,
    y: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    speed: 0,
    down: false,
  },
  audio: {
    context: null,
    analyser: null,
    source: null,
    frequencyData: null,
    level: 0,
    bass: 0,
    pulse: 0,
    ready: false,
    targetRate: CONFIG.audio.defaultRate,
  },
  camera: {
    enabled: false,
    previousFrame: null,
    motion: 0,
    presence: 0,
  },
};

/* -------------------------------------------------------------------------- */
/* Utilities                                                                  */
/* -------------------------------------------------------------------------- */

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (from, to, amount) => from + (to - from) * amount;
const random = (min, max) => min + Math.random() * (max - min);
const pick = (items) => items[Math.floor(Math.random() * items.length)];

function setCanvasSize(canvas, context) {
  canvas.width = Math.floor(state.width * state.pixelRatio);
  canvas.height = Math.floor(state.height * state.pixelRatio);
  canvas.style.width = `${state.width}px`;
  canvas.style.height = `${state.height}px`;
  context.setTransform(state.pixelRatio, 0, 0, state.pixelRatio, 0, 0);
}

function colorWithAlpha(hexColor, alpha) {
  const red = parseInt(hexColor.slice(1, 3), 16);
  const green = parseInt(hexColor.slice(3, 5), 16);
  const blue = parseInt(hexColor.slice(5, 7), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

/* -------------------------------------------------------------------------- */
/* Audio                                                                      */
/* -------------------------------------------------------------------------- */

function setupAudio() {
  audioElement.src = CONFIG.audio.fileName;
  audioElement.crossOrigin = "anonymous";
}

function createAudioGraph() {
  if (state.audio.context) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  state.audio.context = new AudioContextClass();
  state.audio.analyser = state.audio.context.createAnalyser();
  state.audio.analyser.fftSize = 256;
  state.audio.analyser.smoothingTimeConstant = 0.76;
  state.audio.frequencyData = new Uint8Array(state.audio.analyser.frequencyBinCount);
  state.audio.source = state.audio.context.createMediaElementSource(audioElement);
  state.audio.source.connect(state.audio.analyser);
  state.audio.analyser.connect(state.audio.context.destination);
}

async function playAudio() {
  createAudioGraph();
  await state.audio.context.resume();
  await audioElement.play();
  state.audio.ready = true;
  pauseButton.disabled = false;
  pauseButton.textContent = "Pause";
  audioStatus.textContent = "audio playing";
  lyricText.textContent = "";
}

function pauseAudio() {
  audioElement.pause();
  pauseButton.textContent = "Resume";
  audioStatus.textContent = "audio paused";
}

async function resumeAudio() {
  if (state.audio.context) await state.audio.context.resume();
  await audioElement.play();
  pauseButton.textContent = "Pause";
  audioStatus.textContent = "audio playing";
}

function updateAudioAnalysis() {
  const audioInterval = 1000 / CONFIG.performance.audioFps;
  if (state.time - state.lastAudioSample < audioInterval) return;
  state.lastAudioSample = state.time;

  if (!state.audio.analyser || !state.audio.frequencyData) {
    state.audio.level = lerp(state.audio.level, 0.12, 0.02);
    state.audio.bass = lerp(state.audio.bass, 0.08, 0.02);
    state.audio.pulse = lerp(state.audio.pulse, 0.1, 0.02);
    return;
  }

  state.audio.analyser.getByteFrequencyData(state.audio.frequencyData);

  let total = 0;
  let bassTotal = 0;
  const bassBins = Math.max(8, Math.floor(state.audio.frequencyData.length * 0.12));

  for (let index = 0; index < state.audio.frequencyData.length; index += 1) {
    const value = state.audio.frequencyData[index] / 255;
    total += value;
    if (index < bassBins) bassTotal += value;
  }

  const rawLevel = total / state.audio.frequencyData.length;
  const rawBass = bassTotal / bassBins;
  state.audio.level = lerp(state.audio.level, rawLevel, 0.24);
  state.audio.bass = lerp(state.audio.bass, rawBass, 0.28);
  state.audio.pulse = lerp(state.audio.pulse, Math.max(rawLevel, rawBass * 0.9), 0.34);
}

function updatePlaybackRate() {
  const mouseTempo = (state.mouse.targetX - 0.5) * CONFIG.mouse.rateInfluence;
  const cameraTempo = state.camera.motion * 0.12;
  const holdBrake = state.mouse.down ? -0.1 : 0;
  const targetRate = clamp(
    CONFIG.audio.defaultRate + mouseTempo + cameraTempo + holdBrake,
    CONFIG.audio.minRate,
    CONFIG.audio.maxRate
  );

  state.audio.targetRate = lerp(state.audio.targetRate, targetRate, CONFIG.audio.rateSmoothing);
  audioElement.playbackRate = state.audio.targetRate;
  rateStatus.textContent = `rate ${state.audio.targetRate.toFixed(2)}x`;
}

/* -------------------------------------------------------------------------- */
/* Mouse Input                                                                */
/* -------------------------------------------------------------------------- */

function updateMousePosition(event) {
  const nextX = clamp(event.clientX / state.width, 0, 1);
  const nextY = clamp(event.clientY / state.height, 0, 1);
  state.mouse.speed = Math.hypot(nextX - state.mouse.targetX, nextY - state.mouse.targetY);
  state.mouse.targetX = nextX;
  state.mouse.targetY = nextY;
}

function bindMouseInput() {
  window.addEventListener("pointermove", updateMousePosition);
  window.addEventListener("pointerdown", () => {
    state.mouse.down = true;
    spawnSparkBurst(state.mouse.x * state.width, state.mouse.y * state.height, 18);
  });
  window.addEventListener("pointerup", () => {
    state.mouse.down = false;
  });
}

function updateMouseSmoothing() {
  state.mouse.x = lerp(state.mouse.x, state.mouse.targetX, 0.12);
  state.mouse.y = lerp(state.mouse.y, state.mouse.targetY, 0.12);
  const shiftX = `${(state.mouse.x - 0.5) * -28}px`;
  const shiftY = `${(state.mouse.y - 0.5) * -18}px`;
  document.documentElement.style.setProperty("--mouse-shift-x", shiftX);
  document.documentElement.style.setProperty("--mouse-shift-y", shiftY);
}

/* -------------------------------------------------------------------------- */
/* Camera Input                                                               */
/* -------------------------------------------------------------------------- */

async function enableCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 320 },
        height: { ideal: 240 },
        facingMode: "user",
      },
      audio: false,
    });

    cameraVideo.srcObject = stream;
    await cameraVideo.play();
    state.camera.enabled = true;
    cameraButton.textContent = "Camera Active";
    cameraStatus.textContent = "camera active";
  } catch (error) {
    cameraStatus.textContent = "camera blocked";
    console.warn("Camera could not be enabled:", error);
  }
}

function updateCameraMotion() {
  const cameraInterval = 1000 / CONFIG.performance.cameraFps;
  if (state.time - state.lastCameraSample < cameraInterval) return;
  state.lastCameraSample = state.time;

  if (!state.camera.enabled || cameraVideo.readyState < 2) {
    state.camera.motion = lerp(state.camera.motion, 0, 0.08);
    return;
  }

  const sampleWidth = CONFIG.camera.sampleWidth;
  const sampleHeight = CONFIG.camera.sampleHeight;
  cameraSampler.width = sampleWidth;
  cameraSampler.height = sampleHeight;
  cameraContext.drawImage(cameraVideo, 0, 0, sampleWidth, sampleHeight);

  const frame = cameraContext.getImageData(0, 0, sampleWidth, sampleHeight).data;
  const previous = state.camera.previousFrame;
  let difference = 0;
  let brightness = 0;

  if (previous) {
    for (let index = 0; index < frame.length; index += 4) {
      const currentLight = (frame[index] + frame[index + 1] + frame[index + 2]) / 3;
      const previousLight = (previous[index] + previous[index + 1] + previous[index + 2]) / 3;
      difference += Math.abs(currentLight - previousLight);
      brightness += currentLight;
    }
  }

  state.camera.previousFrame = new Uint8ClampedArray(frame);
  const pixelCount = sampleWidth * sampleHeight;
  const rawMotion = previous ? difference / pixelCount / CONFIG.camera.motionSensitivity : 0;
  const rawPresence = brightness / pixelCount / 255;

  state.camera.motion = lerp(state.camera.motion, clamp(rawMotion, 0, 1), 0.32);
  state.camera.presence = lerp(state.camera.presence, rawPresence > CONFIG.camera.presenceThreshold ? 1 : 0, 0.08);
  cameraStatus.textContent = `motion ${state.camera.motion.toFixed(2)}`;
}

/* -------------------------------------------------------------------------- */
/* Particle System                                                            */
/* -------------------------------------------------------------------------- */

function createParticle() {
  const angle = random(0, Math.PI * 2);
  const speed = random(0.28, CONFIG.particles.maxSpeed);
  const fromEdge = Math.random() < 0.36;
  const edge = Math.floor(random(0, 4));
  const depth = random(0.18, 1);
  const radius = random(0.65, 2.6) + depth * random(0.4, 1.9);

  let x = random(-state.width * 0.1, state.width * 1.1);
  let y = random(-state.height * 0.1, state.height * 1.1);

  if (fromEdge) {
    if (edge === 0) {
      x = random(-state.width * 0.08, state.width * 1.08);
      y = random(-state.height * 0.16, -10);
    } else if (edge === 1) {
      x = random(state.width + 10, state.width * 1.16);
      y = random(-state.height * 0.08, state.height * 1.08);
    } else if (edge === 2) {
      x = random(-state.width * 0.08, state.width * 1.08);
      y = random(state.height + 10, state.height * 1.16);
    } else {
      x = random(-state.width * 0.16, -10);
      y = random(-state.height * 0.08, state.height * 1.08);
    }
  }

  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    originAngle: angle,
    radius,
    depth,
    hue: pick(CONFIG.palette),
    life: random(0.35, 1),
    twinkleOffset: random(0, Math.PI * 2),
  };
}

function rebuildParticles() {
  const count = state.width < 760 ? CONFIG.particles.mobileCount : CONFIG.particles.baseCount;
  state.particles = Array.from({ length: count }, createParticle);
}

function spawnSparkBurst(x, y, amount) {
  const availableSlots = Math.max(0, CONFIG.particles.maxSparks - state.sparks.length);
  const burstAmount = Math.min(amount, availableSlots);

  for (let index = 0; index < burstAmount; index += 1) {
    const angle = random(0, Math.PI * 2);
    const speed = random(1.8, 6.8);
    state.sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: random(1.5, 4.2),
      hue: pick(CONFIG.palette),
      life: 1,
      decay: random(0.018, 0.038),
    });
  }
}

function spawnFirework() {
  if (state.fireworks.length >= CONFIG.instrumentalLights.maxFireworks) return;

  const startX = random(state.width * 0.12, state.width * 0.88);
  const color = pick(CONFIG.palette);

  state.fireworks.push({
    x: startX,
    y: state.height + 18,
    previousX: startX,
    previousY: state.height + 18,
    vx: random(-0.8, 0.8),
    vy: random(-8.2, -5.8),
    targetY: random(state.height * 0.24, state.height * 0.52),
    hue: color,
    radius: random(2.2, 3.8),
    life: 1,
  });
}

function updateInstrumentalFireworks(isInstrumental) {
  if (!isInstrumental) return;

  const beatBoost = clamp(state.audio.pulse * 280, 0, 180);
  const interval = CONFIG.instrumentalLights.fireworkInterval - beatBoost;

  if (state.time - state.lastFireworkLaunch > interval) {
    state.lastFireworkLaunch = state.time;
    spawnFirework();
  }
}

function updateParticles() {
  const mouseX = state.mouse.x * state.width;
  const mouseY = state.mouse.y * state.height;
  const centerPull = state.camera.presence * 0.002;
  const energy = state.audio.level * CONFIG.particles.audioForce + state.camera.motion * CONFIG.particles.cameraForce;
  const spreadPush = CONFIG.particles.spread * (0.003 + energy * 0.004);
  const centerX = state.width * 0.5;
  const centerY = state.height * 0.5;

  for (const particle of state.particles) {
    const dx = particle.x - mouseX;
    const dy = particle.y - mouseY;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const force = clamp(1 - distance / CONFIG.mouse.distortionRadius, 0, 1);
    const swirl = force * CONFIG.particles.mouseForce * CONFIG.mouse.sensitivity;
    const fromCenterX = particle.x - centerX;
    const fromCenterY = particle.y - centerY;
    const centerDistance = Math.max(1, Math.hypot(fromCenterX, fromCenterY));
    const breathing = Math.sin(state.time * 0.0011 + particle.twinkleOffset) * CONFIG.particles.drift;

    particle.vx += (-dy / distance) * swirl * 0.065;
    particle.vy += (dx / distance) * swirl * 0.065;
    particle.vx += (state.width * 0.5 - particle.x) * centerPull * particle.depth;
    particle.vy += (state.height * 0.5 - particle.y) * centerPull * particle.depth;
    particle.vx += (fromCenterX / centerDistance) * spreadPush * particle.depth;
    particle.vy += (fromCenterY / centerDistance) * spreadPush * particle.depth;
    particle.vx += Math.cos(state.time * 0.0014 + particle.originAngle * 2.7) * (CONFIG.particles.drift + energy * 0.035 + breathing);
    particle.vy += Math.sin(state.time * 0.0017 + particle.originAngle * 2.2) * (CONFIG.particles.drift + energy * 0.03 - breathing);
    particle.vx *= 0.972;
    particle.vy *= 0.972;
    particle.x += particle.vx * (1 + energy * particle.depth);
    particle.y += particle.vy * (1 + energy * particle.depth);

    const margin = 90;
    if (particle.x < -margin) particle.x = state.width + margin;
    if (particle.x > state.width + margin) particle.x = -margin;
    if (particle.y < -margin) particle.y = state.height + margin;
    if (particle.y > state.height + margin) particle.y = -margin;
  }

  for (let index = state.fireworks.length - 1; index >= 0; index -= 1) {
    const firework = state.fireworks[index];
    firework.previousX = firework.x;
    firework.previousY = firework.y;
    firework.x += firework.vx;
    firework.y += firework.vy;
    firework.vy += 0.055;
    firework.life -= 0.006;

    if (firework.y <= firework.targetY || firework.vy >= -0.4 || firework.life <= 0) {
      spawnSparkBurst(firework.x, firework.y, 18 + Math.round(state.audio.pulse * 18));
      state.fireworks.splice(index, 1);
    }
  }

  for (let index = state.sparks.length - 1; index >= 0; index -= 1) {
    const spark = state.sparks[index];
    spark.x += spark.vx;
    spark.y += spark.vy;
    spark.vx *= 0.965;
    spark.vy *= 0.965;
    spark.life -= spark.decay;
    if (spark.life <= 0) state.sparks.splice(index, 1);
  }
}

/* -------------------------------------------------------------------------- */
/* Lyrics                                                                     */
/* -------------------------------------------------------------------------- */

function getCurrentLyricIndex(time) {
  const lyricTime = time - CONFIG.lyrics.startOffset;
  return LYRICS_TIMELINE.findIndex((lyric) => lyricTime >= lyric.startTime && lyricTime < lyric.endTime);
}

function isInstrumentalMoment(time) {
  return CONFIG.instrumentalLights.sections.some((section) => time >= section.startTime && time < section.endTime);
}

function updateLyrics() {
  const currentTime = audioElement.currentTime || 0;
  const lyricIndex = getCurrentLyricIndex(currentTime);
  const isInstrumental = state.audio.ready && (lyricIndex === -1 || isInstrumentalMoment(currentTime));

  if (lyricIndex === state.activeLyricIndex) {
    if (state.audio.ready && lyricIndex === -1 && lyricText.textContent) lyricText.textContent = "";
    return;
  }
  state.activeLyricIndex = lyricIndex;

  const lyric = LYRICS_TIMELINE[lyricIndex];
  lyricText.className = "lyric-text";
  void lyricText.offsetWidth;

  if (!lyric) {
    lyricText.textContent = state.audio.ready || isInstrumental ? "" : "Press play to ignite the poster";
    lyricText.classList.add("mode-whisper");
    return;
  }

  lyricText.textContent = lyric.text;
  lyricText.classList.add("is-entering", `mode-${lyric.mode || "solid"}`);
  if ((lyric.accent || 0) > 1) lyricText.classList.add("is-pulse");
  spawnSparkBurst(state.width * 0.5, state.height * 0.5, Math.round(14 * (lyric.accent || 1)));
}

/* -------------------------------------------------------------------------- */
/* Narrative Color Reveal                                                     */
/* -------------------------------------------------------------------------- */

function updateNarrativeReveal() {
  const songTime = state.audio.ready ? audioElement.currentTime || 0 : 0;
  const rawProgress = clamp(songTime / CONFIG.narrative.fullColorAt, 0, 1);
  const colorProgress = Math.pow(rawProgress, CONFIG.narrative.colorEase);
  const grayAmount = 1 - colorProgress;
  const saturationAmount = lerp(0.12, 1.12, colorProgress);
  const contrastAmount = lerp(1.08, 1, colorProgress);
  const introFadeOut = clamp((CONFIG.narrative.introImageDuration - songTime) / 3.5, 0, 1);
  const introVisible = state.audio.ready && songTime < CONFIG.narrative.introImageDuration ? introFadeOut : 0;

  document.documentElement.style.setProperty("--gray-amount", grayAmount.toFixed(3));
  document.documentElement.style.setProperty("--saturation-amount", saturationAmount.toFixed(3));
  document.documentElement.style.setProperty("--contrast-amount", contrastAmount.toFixed(3));
  document.documentElement.style.setProperty("--intro-mark-opacity", introVisible.toFixed(3));
  document.documentElement.style.setProperty("--intro-mark-scale", (0.96 + colorProgress * 0.08).toFixed(3));

  document.documentElement.classList.toggle("mood-shadow", colorProgress < 0.28);
  document.documentElement.classList.toggle("mood-rise", colorProgress >= 0.28 && colorProgress < 0.68);
  document.documentElement.classList.toggle("mood-light", colorProgress >= 0.68);

  introMark.toggleAttribute("hidden", introVisible <= 0.01);
}

/* -------------------------------------------------------------------------- */
/* Drawing: Background                                                        */
/* -------------------------------------------------------------------------- */

function drawBackground() {
  const backgroundInterval = 1000 / CONFIG.performance.backgroundFps;
  if (state.time - state.lastBackgroundDraw < backgroundInterval) return;
  state.lastBackgroundDraw = state.time;

  const ctx = backgroundContext;
  const level = state.audio.level;
  const bass = state.audio.bass;
  const motion = state.camera.motion;
  const mouseX = state.mouse.x * state.width;
  const mouseY = state.mouse.y * state.height;

  ctx.clearRect(0, 0, state.width, state.height);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#050509";
  ctx.fillRect(0, 0, state.width, state.height);

  const gradients = [
    { x: mouseX, y: mouseY, radius: state.width * (0.32 + level * 0.14), color: "#ff149d", alpha: 0.32 + level * 0.4 },
    { x: state.width * 0.78, y: state.height * (0.2 + Math.sin(state.time * 0.0004) * 0.08), radius: state.width * 0.42, color: "#18f7ff", alpha: 0.2 + bass * 0.35 },
    { x: state.width * 0.28, y: state.height * 0.82, radius: state.width * (0.34 + motion * 0.18), color: "#ff7a18", alpha: 0.22 + motion * 0.42 },
    { x: state.width * 0.64, y: state.height * 0.62, radius: state.width * 0.3, color: "#78ff65", alpha: 0.12 + level * 0.22 },
  ];

  ctx.globalCompositeOperation = "lighter";
  for (const glow of gradients) {
    const radial = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.radius);
    radial.addColorStop(0, colorWithAlpha(glow.color, glow.alpha));
    radial.addColorStop(0.48, colorWithAlpha(glow.color, glow.alpha * 0.28));
    radial.addColorStop(1, colorWithAlpha(glow.color, 0));
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, state.width, state.height);
  }

  ctx.globalAlpha = 0.16 + level * 0.18;
  ctx.strokeStyle = "rgba(255, 248, 236, 0.18)";
  ctx.lineWidth = 1;
  for (let line = 0; line < 7; line += 1) {
    const y = (line / 10) * state.height + Math.sin(state.time * 0.0008 + line) * 18;
    ctx.beginPath();
    for (let x = -40; x <= state.width + 40; x += 58) {
      const wave = Math.sin(x * 0.008 + state.time * 0.001 + line) * (16 + bass * 36);
      if (x === -40) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/* -------------------------------------------------------------------------- */
/* Drawing: Middleground                                                      */
/* -------------------------------------------------------------------------- */

function drawEnergyField() {
  const ctx = energyContext;
  const level = state.audio.level;
  const pulse = state.audio.pulse;
  const mouseX = state.mouse.x * state.width;
  const mouseY = state.mouse.y * state.height;
  const songTime = audioElement.currentTime || 0;
  const instrumental = state.audio.ready && (isInstrumentalMoment(songTime) || getCurrentLyricIndex(songTime) === -1);

  ctx.clearRect(0, 0, state.width, state.height);
  ctx.globalCompositeOperation = "lighter";

  if (instrumental) drawConcertLights(ctx, pulse, level, songTime);

  for (const particle of state.particles) {
    const twinkle = 0.62 + Math.sin(state.time * 0.004 + particle.twinkleOffset) * CONFIG.particles.twinkle;
    const alpha = clamp(0.1 + particle.depth * 0.38 + level * 0.48 + twinkle * 0.18, 0, 0.95);
    const radius = particle.radius * (0.82 + twinkle * 0.38 + pulse * 2.4) * particle.depth;
    const trailLength = clamp(5 + Math.hypot(particle.vx, particle.vy) * 7, 6, 28);
    const velocityLength = Math.max(0.001, Math.hypot(particle.vx, particle.vy));
    const trailX = particle.x - (particle.vx / velocityLength) * trailLength;
    const trailY = particle.y - (particle.vy / velocityLength) * trailLength;

    ctx.beginPath();
    ctx.strokeStyle = colorWithAlpha(particle.hue, alpha * 0.32);
    ctx.lineWidth = Math.max(0.7, radius * 0.42);
    ctx.moveTo(trailX, trailY);
    ctx.lineTo(particle.x, particle.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.fillStyle = colorWithAlpha(particle.hue, alpha);
    if (CONFIG.performance.showParticleGlow) {
      ctx.shadowColor = particle.hue;
      ctx.shadowBlur = 10 + pulse * 22;
    }
    ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  drawFireworkRockets(ctx);

  ctx.lineWidth = 1.4 + pulse * 4;
  for (let ring = 0; ring < 4; ring += 1) {
    const radius = 80 + ring * 76 + pulse * 190 + state.camera.motion * 110;
    ctx.beginPath();
    ctx.strokeStyle = colorWithAlpha(CONFIG.palette[(ring * 2 + 1) % CONFIG.palette.length], 0.22 - ring * 0.035);
    ctx.arc(mouseX, mouseY, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (const spark of state.sparks) {
    ctx.beginPath();
    ctx.fillStyle = colorWithAlpha(spark.hue, spark.life);
    if (CONFIG.performance.showParticleGlow) {
      ctx.shadowColor = spark.hue;
      ctx.shadowBlur = 14;
    }
    ctx.arc(spark.x, spark.y, spark.radius * spark.life, 0, Math.PI * 2);
    ctx.fill();
  }

  drawBeatVectors(ctx, pulse);
  ctx.shadowBlur = 0;
}

function drawFireworkRockets(ctx) {
  for (const firework of state.fireworks) {
    const gradient = ctx.createLinearGradient(firework.previousX, firework.previousY, firework.x, firework.y);
    gradient.addColorStop(0, colorWithAlpha(firework.hue, 0));
    gradient.addColorStop(1, colorWithAlpha(firework.hue, 0.78));

    ctx.beginPath();
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2.4;
    ctx.moveTo(firework.previousX, firework.previousY);
    ctx.lineTo(firework.x, firework.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.fillStyle = colorWithAlpha("#fff8ec", 0.82);
    ctx.arc(firework.x, firework.y, firework.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawConcertLights(ctx, pulse, level, songTime) {
  const beamCount = state.width < 760 ? 5 : 8;
  const sweep = songTime * 0.9;
  const strobe = Math.pow(pulse, 1.8);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (let index = 0; index < beamCount; index += 1) {
    const originX = (index / Math.max(1, beamCount - 1)) * state.width;
    const sway = Math.sin(sweep + index * 0.82) * state.width * 0.24;
    const targetX = state.width * 0.5 + sway;
    const targetY = state.height * (0.58 + Math.sin(sweep * 0.7 + index) * 0.12);
    const color = CONFIG.palette[index % CONFIG.palette.length];
    const beamWidth = 34 + strobe * 90;
    const gradient = ctx.createLinearGradient(originX, 0, targetX, targetY);

    gradient.addColorStop(0, colorWithAlpha(color, 0.04 + level * 0.12));
    gradient.addColorStop(0.42, colorWithAlpha(color, 0.16 + strobe * 0.28));
    gradient.addColorStop(1, colorWithAlpha(color, 0));

    ctx.beginPath();
    ctx.moveTo(originX - beamWidth, 0);
    ctx.lineTo(originX + beamWidth, 0);
    ctx.lineTo(targetX + beamWidth * 0.35, targetY);
    ctx.lineTo(targetX - beamWidth * 0.35, targetY);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
  }

  ctx.globalAlpha = 0.16 + strobe * 0.34;
  ctx.fillStyle = colorWithAlpha("#fff8ec", 0.22);
  for (let flash = 0; flash < 5; flash += 1) {
    const x = ((flash * 0.23 + songTime * 0.08) % 1) * state.width;
    ctx.fillRect(x, 0, 2 + strobe * 8, state.height);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function drawBeatVectors(ctx, pulse) {
  const centerX = state.width * 0.5;
  const centerY = state.height * 0.5;
  const rays = 16;
  const cameraExpansion = state.camera.motion * 180;

  for (let index = 0; index < rays; index += 1) {
    const angle = (index / rays) * Math.PI * 2 + state.time * 0.00024;
    const inner = 90 + Math.sin(state.time * 0.001 + index) * 22;
    const outer = inner + 140 + pulse * 360 + cameraExpansion;
    const startX = centerX + Math.cos(angle) * inner;
    const startY = centerY + Math.sin(angle) * inner;
    const endX = centerX + Math.cos(angle) * outer;
    const endY = centerY + Math.sin(angle) * outer;
    const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
    gradient.addColorStop(0, colorWithAlpha("#fff8ec", 0));
    gradient.addColorStop(0.5, colorWithAlpha(CONFIG.palette[index % CONFIG.palette.length], 0.26 + pulse * 0.42));
    gradient.addColorStop(1, colorWithAlpha("#fff8ec", 0));

    ctx.beginPath();
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1 + pulse * 3;
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
}

/* -------------------------------------------------------------------------- */
/* Render Loop                                                                */
/* -------------------------------------------------------------------------- */

function render(frameTime = 0) {
  const visualInterval = 1000 / CONFIG.performance.visualFps;
  if (frameTime - state.lastVisualFrame < visualInterval) {
    requestAnimationFrame(render);
    return;
  }

  state.time = frameTime;
  state.lastFrameTime = frameTime - state.lastVisualFrame;
  state.lastVisualFrame = frameTime;

  updateMouseSmoothing();
  updateCameraMotion();
  updateAudioAnalysis();
  updatePlaybackRate();
  updateInstrumentalFireworks(state.audio.ready && (isInstrumentalMoment(audioElement.currentTime || 0) || getCurrentLyricIndex(audioElement.currentTime || 0) === -1));
  updateParticles();
  updateLyrics();
  updateNarrativeReveal();
  drawBackground();
  drawEnergyField();

  requestAnimationFrame(render);
}

/* -------------------------------------------------------------------------- */
/* Resize                                                                     */
/* -------------------------------------------------------------------------- */

function resize() {
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  state.pixelRatio = Math.min(window.devicePixelRatio || 1, CONFIG.performance.maxPixelRatio);
  setCanvasSize(backgroundCanvas, backgroundContext);
  setCanvasSize(energyCanvas, energyContext);
  rebuildParticles();
}

/* -------------------------------------------------------------------------- */
/* Events                                                                     */
/* -------------------------------------------------------------------------- */

function bindControls() {
  startButton.addEventListener("click", async () => {
    try {
      if (audioElement.ended) audioElement.currentTime = 0;
      await playAudio();
      startButton.textContent = "Experience Live";
      startButton.disabled = true;
      spawnSparkBurst(state.width * 0.5, state.height * 0.5, 28);
    } catch (error) {
      audioStatus.textContent = "add audio file";
      console.warn("Audio could not start. Check CONFIG.audio.fileName:", error);
    }
  });

  pauseButton.addEventListener("click", async () => {
    if (audioElement.paused) await resumeAudio();
    else pauseAudio();
  });

  cameraButton.addEventListener("click", enableCamera);

  audioElement.addEventListener("ended", () => {
    pauseButton.textContent = "Replay";
    audioStatus.textContent = "audio ended";
    startButton.disabled = false;
    startButton.textContent = "Replay Experience";
  });

  window.addEventListener("resize", resize);
}

/* -------------------------------------------------------------------------- */
/* Init                                                                       */
/* -------------------------------------------------------------------------- */

function init() {
  setupAudio();
  resize();
  bindMouseInput();
  bindControls();
  render();
}

init();
