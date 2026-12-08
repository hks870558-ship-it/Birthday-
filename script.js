// Generate glowing fairy lights around the gift box
(function renderFairyLights() {
  const container = document.getElementById("fairyLights");
  if (!container) return;

  const points = [
    [16, 42], [24, 24], [35, 14], [48, 10], [62, 14], [74, 24], [82, 40],
    [18, 62], [28, 76], [40, 84], [54, 86], [68, 80], [79, 66], [85, 52]
  ];

  points.forEach(([x, y], index) => {
    const bulb = document.createElement("span");
    bulb.className = "fairy-bulb";
    bulb.style.left = `${x}%`;
    bulb.style.top = `${y}%`;
    bulb.style.animationDelay = `${(index * 0.18) % 2.2}s`;
    container.appendChild(bulb);
  });
})();

// Confetti Canvas Engine
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count = 110) {
  const colors = ["#ff4f93", "#ff9ec7", "#ffd166", "#ffffff", "#d62b6d", "#ffcad4"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -15 - Math.random() * 120,
      size: 6 + Math.random() * 7,
      speedY: 2.2 + Math.random() * 3.8,
      speedX: -2 + Math.random() * 4,
      rotation: Math.random() * Math.PI * 2,
      spin: -0.08 + Math.random() * 0.16,
      color: colors[Math.floor(Math.random() * colors.length)],
      isCircle: Math.random() > 0.55
    });
  }

  if (!animationId) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.y < canvas.height + 30);

  for (const p of particles) {
    p.x += p.speedX;
    p.y += p.speedY;
    p.rotation += p.spin;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;

    if (p.isCircle) {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  }

  if (particles.length > 0) {
    animationId = requestAnimationFrame(animateConfetti);
  } else {
    animationId = null;
  }
}

// Gentle Web Audio "Happy Birthday" Melody
function playBirthdayMelody() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const audioCtx = new AudioCtx();
  // Notes in Hz (C4, D4, E4, F4, G4, A4, Bb4, C5)
  const notes = [
    { freq: 261.63, dur: 0.28 },
    { freq: 261.63, dur: 0.22 },
    { freq: 293.66, dur: 0.45 },
    { freq: 261.63, dur: 0.45 },
    { freq: 349.23, dur: 0.45 },
    { freq: 329.63, dur: 0.8 },
    { freq: 261.63, dur: 0.28 },
    { freq: 261.63, dur: 0.22 },
    { freq: 293.66, dur: 0.45 },
    { freq: 261.63, dur: 0.45 },
    { freq: 392.00, dur: 0.45 },
    { freq: 349.23, dur: 0.85 }
  ];

  let startTime = audioCtx.currentTime + 0.05;

  notes.forEach((note) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(note.freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.11, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + note.dur);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + note.dur + 0.02);

    startTime += note.dur + 0.04;
  });
}

// Surprise Trigger (CTA Button & Gift Box)
const giftStage = document.getElementById("giftStage");
const openSurpriseBtn = document.getElementById("openSurpriseBtn");

function triggerSurprise() {
  giftStage.classList.add("opened");
  launchConfetti(130);
  playBirthdayMelody();

  setTimeout(() => {
    document.getElementById("wishes").scrollIntoView({ behavior: "smooth" });
  }, 650);
}

openSurpriseBtn.addEventListener("click", triggerSurprise);
giftStage.addEventListener("click", triggerSurprise);

// Active Nav Highlight on Scroll
const navLinks = document.querySelectorAll(".nav-link[data-section]");
const sections = ["home", "wishes", "cake", "letter"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 180;
  let currentId = "home";

  for (const sec of sections) {
    if (scrollPos >= sec.offsetTop) {
      currentId = sec.id;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === currentId);
  });
});

// Interactive Cake Candles
const candles = document.querySelectorAll(".candle");
const cakeStatus = document.getElementById("cakeStatus");
const relightBtn = document.getElementById("relightBtn");

function updateCakeStatus() {
  const litCount = document.querySelectorAll(".candle:not(.blown)").length;
  if (litCount === 0) {
    cakeStatus.textContent = "All wishes made! Happy Birthday celebration 🎉";
    launchConfetti(120);
  } else {
    cakeStatus.textContent = `${litCount} candle${litCount > 1 ? "s" : ""} lit — tap a flame to make your wish ✨`;
  }
}

candles.forEach((candle) => {
  candle.addEventListener("click", () => {
    candle.classList.toggle("blown");
    updateCakeStatus();
  });
});

relightBtn.addEventListener("click", () => {
  candles.forEach((c) => c.classList.remove("blown"));
  updateCakeStatus();
});

// Customize Modal Logic
const modal = document.getElementById("customizeModal");
const openMoreBtn = document.getElementById("openMoreBtn");
const brandBadge = document.getElementById("brandBadge");
const closeModalBtn = document.getElementById("closeModalBtn");
const customizeForm = document.getElementById("customizeForm");
const playTuneBtn = document.getElementById("playTuneBtn");

const inputName = document.getElementById("inputName");
const inputSubtext = document.getElementById("inputSubtext");
const inputLetter = document.getElementById("inputLetter");
const inputSign = document.getElementById("inputSign");

const navName = document.getElementById("navName");
const tagName = document.getElementById("tagName");
const heroName = document.getElementById("heroName");
const heroSubtext = document.getElementById("heroSubtext");
const letterName = document.getElementById("letterName");
const letterBody = document.getElementById("letterBody");
const letterSign = document.getElementById("letterSign");

function openModal() {
  inputName.value = heroName.textContent.trim();
  inputSubtext.value = heroSubtext.innerText.trim();
  inputLetter.value = letterBody.textContent.trim();
  inputSign.value = letterSign.textContent.trim();
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

openMoreBtn.addEventListener("click", openModal);
brandBadge.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
playTuneBtn.addEventListener("click", playBirthdayMelody);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

customizeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const cleanName = inputName.value.trim() || "Shraddha";
  const cleanSubtext = inputSubtext.value.trim();
  const cleanLetter = inputLetter.value.trim();
  const cleanSign = inputSign.value.trim();

  navName.textContent = cleanName;
  tagName.textContent = cleanName;
  heroName.textContent = cleanName;
  letterName.textContent = cleanName;
  document.title = `Happy Birthday ${cleanName}! ♡`;

  if (cleanSubtext) {
    heroSubtext.innerHTML = cleanSubtext.replace(/\n/g, "<br />");
  }
  if (cleanLetter) {
    letterBody.textContent = cleanLetter;
  }
  if (cleanSign) {
    letterSign.textContent = cleanSign;
  }

  closeModal();
  launchConfetti(70);
});