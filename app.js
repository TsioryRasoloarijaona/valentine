// =========================
// 1) Reveal on scroll
// =========================
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// =========================
// 2) Start button scroll
// =========================
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
});

// =========================
// 3) Music toggle
// =========================
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");
let musicOn = false;

musicBtn.addEventListener("click", async () => {
  try {
    if (!musicOn) {
      await bgm.play();
      musicOn = true;
      musicBtn.textContent = "♫ Music: On";
    } else {
      bgm.pause();
      musicOn = false;
      musicBtn.textContent = "♫ Music: Off";
    }
  } catch (err) {
    alert("Clique sur Start puis réessaie (le navigateur bloque parfois l'autoplay).");
  }
});

// =========================
// 4) Typewriter (letter)
// =========================
const typeEl = document.getElementById("typeText");

const letterText =
    `Hey toi ❤️

tu sais j'aurais vraiment aimer t'offrir un beau cadeau
pour ce Saint Valentin mais je suis tellement 
désolé de ne pas pouvoir t'offrir ce cadeau.

Saches que nos disputes et nos ruptures ne font que renforcer mon amour pour toi. 
Merci pour ta douceur, ton rire, ta présence, et même tes prise de tete 😄.
Je promets de continuer à t’aimer…

Bonne Saint-Valentin.`;

function typeWriter(text, speed = 18) {
  let i = 0;
  const tick = () => {
    typeEl.textContent = text.slice(0, i++);
    if (i <= text.length) setTimeout(tick, speed);
  };
  tick();
}

// =========================
// 5) Envelope open + MAGIC FX (breeze + dust)
// =========================
const envelope = document.getElementById("envelope");
const envHint = document.getElementById("envHint");
const envDust = document.getElementById("envDust");

let letterTyped = false;

function spawnDustBurst(n = 42) {
  if (!envDust) return;

  const dustEmojis = ["✨","💫","⭐","🤍","✨","💖"];
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    p.className = "dust";
    p.textContent = dustEmojis[Math.floor(Math.random() * dustEmojis.length)];

    // random directions
    const dx = (Math.random() * 380 - 190).toFixed(0) + "px";
    const dy = (Math.random() * 280 - 200).toFixed(0) + "px";
    p.style.setProperty("--dx", dx);
    p.style.setProperty("--dy", dy);

    // random size + delay
    p.style.fontSize = (10 + Math.random() * 14).toFixed(0) + "px";
    p.style.animationDelay = (Math.random() * 120).toFixed(0) + "ms";

    envDust.appendChild(p);
    setTimeout(() => p.remove(), 1400);
  }
}

if (envelope) {
  envelope.addEventListener("click", () => {
    envelope.classList.add("open");
    if (envHint) envHint.textContent = "Je t’aime ❤️";

    // MAGIC: breeze is handled by CSS (.envelope.open::after)
    // MAGIC: dust burst
    spawnDustBurst(48);

    if (!letterTyped) {
      letterTyped = true;
      typeEl.textContent = "";
      typeWriter(letterText, 18);
    }
  }, { once: false });
}

// =========================
// 6) Bouton "Un petit message" - Animation fumée rose
// =========================
const messageBtn = document.getElementById("messageBtn");
const smokeOverlay = document.getElementById("smokeOverlay");
const smokeParticles = document.getElementById("smokeParticles");
const messageToast = document.getElementById("messageToast");

// Créer les particules de fumée
function createSmokeParticles(count = 80) {
  smokeParticles.innerHTML = "";

  // Ajouter le fond de fumée
  const smokeBg = document.createElement("div");
  smokeBg.className = "smoke-bg";
  smokeParticles.appendChild(smokeBg);

  // Créer plusieurs vagues de particules pour remplir l'écran
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "smoke-particle";

    // Position de départ répartie sur tout l'écran
    const startX = Math.random() * 100;
    const startY = 60 + Math.random() * 50; // Plus bas pour monter

    // Direction vers le haut avec mouvement latéral
    const tx = (Math.random() * 150 - 75) + "px";
    const ty = -(150 + Math.random() * 250) + "px";

    // Taille plus grande pour plus de couverture
    const size = 150 + Math.random() * 300;

    particle.style.left = startX + "%";
    particle.style.top = startY + "%";
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.setProperty("--tx", tx);
    particle.style.setProperty("--ty", ty);
    particle.style.animationDelay = (Math.random() * 2000) + "ms";
    particle.style.animationDuration = (4 + Math.random() * 3) + "s";

    smokeParticles.appendChild(particle);
  }

  // Deuxième vague de particules pour plus de densité
  for (let i = 0; i < count / 2; i++) {
    const particle = document.createElement("div");
    particle.className = "smoke-particle";

    const startX = Math.random() * 100;
    const startY = 40 + Math.random() * 60;

    const tx = (Math.random() * 100 - 50) + "px";
    const ty = -(100 + Math.random() * 200) + "px";

    const size = 200 + Math.random() * 250;

    particle.style.left = startX + "%";
    particle.style.top = startY + "%";
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.setProperty("--tx", tx);
    particle.style.setProperty("--ty", ty);
    particle.style.animationDelay = (500 + Math.random() * 1500) + "ms";
    particle.style.animationDuration = (5 + Math.random() * 2) + "s";

    smokeParticles.appendChild(particle);
  }
}

// Ouvrir l'animation de fumée
function openSmokeMessage() {
  // Créer les particules (plus nombreuses)
  createSmokeParticles(100);

  // Activer l'overlay
  smokeOverlay.classList.add("active");

  // Après 3s (fumée a envahi l'écran), montrer le toast progressivement
  setTimeout(() => {
    smokeOverlay.classList.add("show-toast");
  }, 3000);
}

// Fermer l'animation
function closeSmokeMessage() {
  smokeOverlay.classList.add("closing");

  setTimeout(() => {
    smokeOverlay.classList.remove("active", "show-toast", "closing");
    smokeParticles.innerHTML = "";
  }, 1000);
}

// Event listeners
if (messageBtn) {
  messageBtn.addEventListener("click", openSmokeMessage);
}

if (smokeOverlay) {
  smokeOverlay.addEventListener("click", (e) => {
    // Fermer si on clique en dehors du toast ou sur l'overlay
    if (e.target === smokeOverlay || e.target.classList.contains("smoke-bg") || e.target.classList.contains("smoke-particles")) {
      closeSmokeMessage();
    }
  });
}

// Fermer avec Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && smokeOverlay.classList.contains("active")) {
    closeSmokeMessage();
  }
});

// =========================
// 7) Hearts particles (canvas)
// =========================
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
let W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

const hearts = [];
function rnd(min, max) { return Math.random() * (max - min) + min; }

function spawnHeart(x = rnd(0, W), y = H + 20, vy = rnd(0.6, 1.4), size = rnd(8, 18)) {
  hearts.push({
    x, y,
    vx: rnd(-0.25, 0.25),
    vy,
    size,
    rot: rnd(0, Math.PI),
    vr: rnd(-0.02, 0.02),
    life: rnd(220, 420)
  });
}
for (let i = 0; i < 60; i++) spawnHeart(rnd(0, W), rnd(0, H), rnd(0.4, 1.2), rnd(8, 16));

function drawHeart(x, y, s, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s / 18, s / 18);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(0, -6, -18, -6, -18, 6);
  ctx.bezierCurveTo(-18, 18, 0, 24, 0, 34);
  ctx.bezierCurveTo(0, 24, 18, 18, 18, 6);
  ctx.bezierCurveTo(18, -6, 0, -6, 0, 6);
  ctx.closePath();
  ctx.fillStyle = "rgba(220,40,80,0.8)";
  ctx.fill();
  ctx.restore();
}

function loop() {
  ctx.clearRect(0, 0, W, H);

  const g = ctx.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, Math.max(W, H) * 0.7);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = hearts.length - 1; i >= 0; i--) {
    const p = hearts[i];
    p.y -= p.vy;
    p.x += p.vx;
    p.rot += p.vr;
    p.life -= 1;

    drawHeart(p.x, p.y, p.size, p.rot);

    if (p.y < -30 || p.life <= 0) {
      hearts.splice(i, 1);
      spawnHeart();
    }
  }
  requestAnimationFrame(loop);
}
loop();

function burstHearts(n = 120) {
  for (let i = 0; i < n; i++) {
    spawnHeart(
        W / 2 + rnd(-40, 40),
        H / 2 + rnd(-20, 20),
        rnd(1.6, 3.8),
        rnd(10, 22)
    );
  }
}

// =========================
// 8) Photo click - FLASHCARD MYSTÉRIEUX
// =========================
const effectEmojis = {
  birds: ["🕊️", "🦅", "🐦", "✨", "☁️", "🌤️", "🪶"],
  flowers: ["🌸", "🌷", "🌺", "🌹", "💐", "🌻", "🌼", "💮"],
  bigheart: ["❤️", "💗", "💖", "💘", "💝", "💕", "💓", "💞"],
  kisses: ["💋", "😘", "💕", "❤️", "😍", "🥰", "💏", "💑"],
  sparkles: ["✨", "⭐", "💫", "🌟", "⚡", "🔮", "💎", "🤍"],
  mix: ["❤️", "💋", "🌸", "✨", "🕊️", "💖", "🌹", "💫"]
};

// Créer l'overlay flashcard
function createFlashcardOverlay() {
  const overlay = document.createElement("div");
  overlay.className = "flashcard-overlay";
  overlay.id = "flashcardOverlay";
  overlay.innerHTML = `
    <div class="flashcard-emojis"></div>
    <div class="flashcard-halo"></div>
    <span class="flashcard-text">✨</span>
  `;
  document.body.appendChild(overlay);
  return overlay;
}

// Générer des emojis qui volent partout sur l'écran
function spawnFlashcardEmojis(container, emojis, count = 60) {
  container.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const emoji = document.createElement("span");
    emoji.className = "flashcard-emoji";
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // Position de départ aléatoire sur tout l'écran
    const startX = Math.random() * 100;
    const startY = Math.random() * 100;

    // Direction aléatoire
    const tx = (Math.random() * 400 - 200) + "px";
    const ty = (Math.random() * 400 - 200) + "px";
    const rot = (Math.random() * 720 - 360) + "deg";

    emoji.style.left = startX + "%";
    emoji.style.top = startY + "%";
    emoji.style.setProperty("--tx", tx);
    emoji.style.setProperty("--ty", ty);
    emoji.style.setProperty("--rot", rot);
    emoji.style.fontSize = (2 + Math.random() * 3) + "rem";
    emoji.style.animationDelay = (Math.random() * 1500) + "ms";
    emoji.style.animationDuration = (2 + Math.random() * 1.5) + "s";

    container.appendChild(emoji);
  }

  // Ajouter des cercles qui s'étendent
  for (let i = 0; i < 5; i++) {
    const ring = document.createElement("div");
    ring.className = "flashcard-ring";
    ring.style.animationDelay = (i * 400) + "ms";
    container.appendChild(ring);
  }
}

// Ouvrir le flashcard avec animation
function openFlashcard(photo, effectType) {
  let overlay = document.getElementById("flashcardOverlay");
  if (!overlay) {
    overlay = createFlashcardOverlay();
  }

  const emojis = effectEmojis[effectType] || effectEmojis.mix;
  const container = overlay.querySelector(".flashcard-emojis");
  const text = overlay.querySelector(".flashcard-text");

  // Changer le texte central selon l'effet
  const centerEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  text.textContent = centerEmoji;

  // Activer l'overlay
  overlay.classList.remove("fading");
  overlay.classList.add("active");

  // Spawner les emojis
  spawnFlashcardEmojis(container, emojis, 70);

  // Étape 1: À 2.5s, commencer la transition de sortie
  setTimeout(() => {
    // Commencer à faire disparaître l'overlay progressivement
    overlay.classList.add("fading");

    // Commencer à révéler la photo (état intermédiaire)
    photo.classList.add("revealing");
  }, 2500);

  // Étape 2: À 3.5s, révéler complètement la photo
  setTimeout(() => {
    photo.classList.remove("revealing");
    photo.classList.add("revealed");
  }, 3500);

  // Étape 3: À 4s, fermer complètement l'overlay et nettoyer
  setTimeout(() => {
    overlay.classList.remove("active", "fading");

    // Nettoyer le conteneur après la disparition
    setTimeout(() => {
      container.innerHTML = "";
    }, 300);
  }, 4000);
}

// Extraire le type d'effet depuis la photo
document.querySelectorAll(".photo").forEach((ph) => {
  ph.addEventListener("click", () => {
    // Ne rien faire si déjà révélée
    if (ph.classList.contains("revealed")) return;

    const effectType = ph.dataset.effect || "mix";
    openFlashcard(ph, effectType);
  });
});
