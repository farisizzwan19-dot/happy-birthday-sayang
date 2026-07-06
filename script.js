/*
  script.js
  Core interactions and animations for "Happy Birthday Sayang".

  Notes:
  - Adds decorative particles (petals, hearts).
  - Handles page transitions and all interactive features:
    envelope, typewriter, memory garden, gallery modal, gifts progress,
    love meter, cake candles, fireworks canvas, final page, and easter eggs.
  - Respects prefers-reduced-motion.
*/

/* ============================
   Utilities & Simple Helpers
   ============================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from((ctx || document).querySelectorAll(sel));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================
   Elements
   ============================ */
const loadingEl = $('#loading');
const beginBtn = $('#begin-btn');
const bgMusic = $('#bg-music');
const muteBtn = $('#mute-btn');
const pages = $$('.page');
const app = $('#app');

const envelopeEl = $('#envelope');
const letterEl = $('#letter');
const letterTextEl = $('#letter-text');
const continueLetterBtn = $('#continue-from-letter');

const gardenEl = $('#garden');
const memoryModal = $('#memory-modal');
const memoryTitle = $('#memory-title');
const memoryBody = $('#memory-body');

const polaroidStage = $('#polaroid-stage');
const photoModal = $('#photo-modal');
const photoFull = $('#photo-full');

const giftsGrid = $('#gifts');
const progressText = $('#progress-text');

const lovePercentEl = $('#love-percent');
const loveHeartEl = $('#love-heart');
const measureBtn = $('#measure-btn');
const confettiCanvas = $('#confetti-canvas');

const candlesContainer = $('#candles');
const fireworksCanvas = $('#fireworks-canvas');

const moonEl = $('#moon');
const bigHeartBtn = $('#big-heart');
const finalEnd = $('#final-end');
const finalFireworks = $('#final-fireworks');

const particleLayer = $('#particle-layer');

/* ============================
   Content (letter & memories)
   ============================ */
const letterContent = `Dear Sayang,

Another year has passed, and I’m so grateful that I get to celebrate this special day with you.

Thank you for being my safe place, my happiness, and my biggest supporter.

Thank you for staying beside me through the good days and the difficult ones.

Every smile, every laugh, every memory we’ve made has become one of the best parts of my life.

I know we’re not perfect, but I hope we continue growing together, supporting each other, and making even more beautiful memories.

I hope this birthday brings you endless happiness, good health, and all the success you dream of.

No matter what happens in the future, I want you to know that meeting you was one of the best things that ever happened to me.

Happy Birthday, Sayang.

I love you more than words can ever explain.

❤️

— Your Men
`;

// Memory titles and placeholder bodies (editable later)
const memories = [
  { title: "Our First Date ❤️", body: "I still remember every detail of our first date — your smile, our nervous laughs, the feeling that something very special had begun." },
  { title: "The Day We Laughed Together", body: "We laughed until our stomachs hurt. That day reminded me how joyful life with you is." },
  { title: "Our Late Night Calls", body: "Those late-night talks that lasted until dawn are my treasures." },
  { title: "Our Adventures", body: "From small weekend trips to big dreams — every adventure with you is sweeter." },
  { title: "I'll Always Choose You", body: "Through everything, I choose you — every day, every moment." },
  { title: "I'm Proud of You", body: "Your strength and kindness make me proud every day." },
  { title: "You Make Me Happy", body: "You bring color to ordinary days." },
  { title: "My Forever Favorite Person", body: "You are my favorite person, now and forever." }
];

/* 23 reasons placeholders */
const reasons = [
  "Your smile", "Your kindness", "Your patience", "Your laugh", "Your courage",
  "Your creativity", "Your warmth", "Your hugs", "Your cooking", "Your curiosity",
  "Your hugs (again)", "Your eyes", "Your support", "Your trust", "Your loyalty",
  "Your silly jokes", "Your late-night talks", "Your loyalty (again)", "Your voice",
  "Your caring heart", "Your strength", "Your forgiveness", "Your love"
];

/* ============================
   Modal helpers
   ============================ */
function openModal(modal) {
  modal.hidden = false;
  modal.classList.add('active');
}
function closeModal(modal) {
  modal.hidden = true;
  modal.classList.remove('active');
}

/* ============================
   Particles & Decorations
   ============================ */
function createPetals(count = 24) {
  if (prefersReducedMotion) return;
  const deco = document.getElementById('decorations');
  for (let i=0;i<count;i++){
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.position = 'absolute';
    p.style.left = Math.random()*100 + '%';
    p.style.top = -10 - Math.random()*20 + '%';
    p.style.width = `${8+Math.random()*14}px`;
    p.style.height = `${12+Math.random()*18}px`;
    p.style.background = `radial-gradient(circle at 30% 30%, #fff, ${['#ffd6e8','#fff0f5','#ffb6c1'][Math.floor(Math.random()*3)]})`;
    p.style.borderRadius = '50% 50% 40% 40%';
    p.style.opacity = 0.9;
    p.style.transform = `rotate(${Math.random()*360}deg)`;
    p.style.zIndex = '1';
    deco.appendChild(p);
    // animate falling
    const dur = 8000 + Math.random()*9000;
    p.animate([
      { transform: `translateY(0) rotate(0)` },
      { transform: `translateY(120vh) rotate(${Math.random()*720}deg)` }
    ], { duration: dur, iterations: Infinity, delay: Math.random()*4000 });
  }
}

/* Cursor heart trail */
function attachCursorTrail() {
  if (prefersReducedMotion) return;
  document.addEventListener('mousemove', (e) => {
    const heart = document.createElement('div');
    heart.className = 'cursor-heart';
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.left = (e.clientX - 8) + 'px';
    heart.style.top = (e.clientY - 8) + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = `${8 + Math.random()*12}px`;
    heart.style.opacity = 1;
    heart.style.transform = `translateY(0)`;
    particleLayer.appendChild(heart);
    const anim = heart.animate([
      { transform: 'translateY(0) scale(1)', opacity: 1 },
      { transform: 'translateY(-36px) scale(1.2)', opacity: 0 }
    ], { duration: 1200, easing: 'cubic-bezier(.2,.9,.2,1)' });
    anim.onfinish = () => heart.remove();
  });
}

/* Random floating hearts */
function spawnFloatingHearts() {
  if (prefersReducedMotion) return;
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.textContent = ['💗','💖','💕'][Math.floor(Math.random()*3)];
    h.style.position = 'fixed';
    h.style.left = Math.random()*90 + '%';
    h.style.bottom = '-40px';
    h.style.fontSize = `${10 + Math.random()*22}px`;
    h.style.opacity = 0.85;
    h.style.pointerEvents = 'none';
    h.style.zIndex = 1;
    document.body.appendChild(h);
    const duration = 7000 + Math.random()*9000;
    h.animate([{ transform: `translateY(0)`, opacity:0.9 }, { transform:`translateY(-120vh)`, opacity:0 }], { duration, easing:'linear' })
      .onfinish = () => h.remove();
  }, 1400);
}

/* Mouse sparkle trail (tiny dots) */
function attachSparkleTrail() {
  if (prefersReducedMotion) return;
  let last = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - last < 60) return;
    last = now;
    const s = document.createElement('div');
    s.className = 'spark';
    s.style.position = 'fixed';
    s.style.left = `${e.clientX}px`;
    s.style.top = `${e.clientY}px`;
    s.style.pointerEvents = 'none';
    s.style.width = '6px';
    s.style.height = '6px';
    s.style.borderRadius = '50%';
    s.style.background = 'linear-gradient(90deg,#fff5fb,#ffd6ea)';
    s.style.boxShadow = '0 6px 14px rgba(233,30,99,0.12)';
    s.style.opacity = 0.95;
    particleLayer.appendChild(s);
    s.animate([{ transform:'translateY(0) scale(1)', opacity:1 }, { transform:'translateY(-24px) scale(0.6)', opacity:0 }], { duration:700 })
      .onfinish = () => s.remove();
  });
}

/* ============================
   Page Transitions
   ============================ */
function showPage(id) {
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
  // small scroll to top for mobile
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================
   Begin button and music controls
   ============================ */
let musicStarted = false;
beginBtn.addEventListener('click', async () => {
  // hide loading overlay
  if (!musicStarted) {
    try {
      await bgMusic.play();
      musicStarted = true;
      muteBtn.textContent = '🔊';
      muteBtn.setAttribute('aria-pressed','false');
    } catch(e) {
      // playback prevented until interaction (but begin click is an interaction) - ignore
    }
  }
  showPage('page-envelope');
  // animate envelope entrance
  envelopeEl.animate([{ transform:'translateY(60px) scale(.96)', opacity:0 }, { transform:'translateY(0) scale(1)', opacity:1 }], { duration:700, easing:'cubic-bezier(.2,.9,.2,1)' });
  // generate petals and hearts
  createPetals(26);
  spawnFloatingHearts();
});

// mute/unmute
muteBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    muteBtn.textContent = '🔊';
    muteBtn.setAttribute('aria-pressed','false');
  } else {
    bgMusic.pause();
    muteBtn.textContent = '🔇';
    muteBtn.setAttribute('aria-pressed','true');
  }
});

/* ============================
   Envelope & Typewriter
   ============================ */
function openEnvelope() {
  envelopeEl.classList.add('open');
  // show letter
  setTimeout(() => {
    letterEl.style.display = 'flex';
    typeText(letterContent, letterTextEl, 22).then(() => {
      continueLetterBtn.hidden = false;
    });
  }, 600);
}

if (envelopeEl) {
  envelopeEl.addEventListener('click', openEnvelope);
  envelopeEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') openEnvelope();
  });
}

/* Typewriter effect */
async function typeText(text, el, speed = 40) {
  el.textContent = '';
  for (let i=0;i<text.length;i++) {
    el.textContent += text[i];
    if (!prefersReducedMotion) await sleep(speed + Math.random()*30);
  }
}

/* Continue to garden */
continueLetterBtn.addEventListener('click', () => {
  showPage('page-garden');
  initGarden();
});

/* ============================
   Memory Garden
   ============================ */
function initGarden() {
  if (gardenEl.dataset.inited) return;
  gardenEl.dataset.inited = 'true';
  memories.forEach((m, idx) => {
    const f = document.createElement('div');
    f.className = 'flower';
    f.innerHTML = `
      <div class="bloom" data-index="${idx}" role="button" tabindex="0" aria-label="${m.title}">
        <img src="assets/flower.png" alt="" style="width:74%;height:74%;object-fit:contain"/>
      </div>
      <h4>${m.title}</h4>
    `;
    // click handler
    f.querySelector('.bloom').addEventListener('click', () => openMemory(idx));
    f.querySelector('.bloom').addEventListener('keydown', (e) => { if (e.key === 'Enter') openMemory(idx); });
    gardenEl.appendChild(f);
  });

  // Add butterflies motion
  if (!prefersReducedMotion) {
    for (let i=0;i<4;i++){
      const b = document.createElement('div');
      b.className = 'butterfly';
      b.style.position = 'absolute';
      b.style.left = `${10 + i*20}%`;
      b.style.top = `${20 + i*12}%`;
      b.style.width = '48px';
      b.style.height = '48px';
      b.style.pointerEvents = 'none';
      b.innerHTML = '🦋';
      b.style.fontSize = '28px';
      b.style.opacity = 0.9;
      gardenEl.appendChild(b);
      b.animate([{ transform:'translate(0,0) rotate(0)' }, { transform:`translate(${Math.random()*200-100}px, ${Math.random()*-120+80}px) rotate(${Math.random()*40-20}deg)` }, { transform:'translate(0,0) rotate(0)'}], { duration:8000 + Math.random()*8000, iterations:Infinity, direction:'alternate', easing:'ease-in-out' });
    }
  }
}

function openMemory(idx) {
  const m = memories[idx];
  if (!m) return;
  memoryTitle.textContent = m.title;
  memoryBody.textContent = m.body;
  openModal(memoryModal);
}
memoryModal.querySelector('.modal-close').addEventListener('click', () => closeModal(memoryModal));

/* ============================
   Polaroid Gallery
   ============================ */
function initGallery() {
  if (polaroidStage.dataset.inited) return;
  polaroidStage.dataset.inited = 'true';
  // Assume 8 photos
  const photoCount = 8;
  for (let i=1;i<=photoCount;i++){
    const el = document.createElement('div');
    el.className = 'polaroid';
    const img = document.createElement('img');
    img.src = `assets/photos/photo${i}.jpg`;
    img.alt = `Photo ${i}`;
    const caption = document.createElement('div');
    caption.className = 'caption';
    caption.textContent = ['Sweet Moment','Candid Smile','Adventure','Late Night','Our Laughter','We Together','Favorite Day','Memories'][i-1] || `Photo ${i}`;
    el.appendChild(img);
    el.appendChild(caption);
    // random placement
    const left = Math.random()*70 + 5;
    const top = Math.random()*60 + 5;
    const rotate = Math.random()*40 - 20;
    el.style.left = `${left}%`; el.style.top = `${top}%`;
    el.style.transform = `rotate(${rotate}deg)`;
    el.style.zIndex = Math.floor(Math.random()*10)+2;
    // hover effects handled by CSS transform on hover
    el.addEventListener('click', () => openPhoto(img.src, caption.textContent));
    polaroidStage.appendChild(el);
  }
}

function openPhoto(src, caption) {
  photoFull.src = src;
  openModal(photoModal);
  // heart particles
  spawnHeartBurst(30);
}
photoModal.querySelector('.modal-close').addEventListener('click', () => closeModal(photoModal));

/* Heart burst for clicks */
function spawnHeartBurst(count = 20) {
  if (prefersReducedMotion) return;
  for (let i=0;i<count;i++){
    const h = document.createElement('div');
    h.className = 'burst-heart';
    h.textContent = '💘';
    h.style.position = 'fixed';
    h.style.left = (window.innerWidth/2 + (Math.random()*360-180)) + 'px';
    h.style.top = (window.innerHeight/2 + (Math.random()*240-120)) + 'px';
    h.style.pointerEvents = 'none';
    h.style.fontSize = `${8 + Math.random()*26}px`;
    document.body.appendChild(h);
    const dur = 800 + Math.random()*600;
    h.animate([{ transform:'translateY(0) scale(1)', opacity:1 }, { transform:`translateY(${ -200 - Math.random()*200 }px) scale(0.6)`, opacity:0 }], { duration:dur, easing:'cubic-bezier(.2,.9,.2,1)' }).onfinish = () => h.remove();
  }
}

/* ============================
   Gifts (23) & Progress
   ============================ */
let giftsOpened = 0;
function initGifts() {
  if (giftsGrid.dataset.inited) return;
  giftsGrid.dataset.inited = 'true';
  for (let i=0;i<23;i++){
    const g = document.createElement('div');
    g.className = 'gift';
    g.dataset.index = i;
    g.innerHTML = `
      <div class="ribbon"></div>
      <div class="label">Gift ${i+1}</div>
      <div class="reason">${reasons[i] || 'Reason ' + (i+1)}</div>
    `;
    g.addEventListener('click', () => openGift(g));
    giftsGrid.appendChild(g);
  }
  updateProgress();
}

function openGift(giftEl) {
  if (giftEl.classList.contains('opened')) return;
  giftEl.classList.add('opened');
  giftsOpened++;
  updateProgress();
  // small heart burst
  spawnHeartBurst(12);
  // glow all when every gift opened
  if (giftsOpened === 23) {
    $$('.gift').forEach(el => el.classList.add('glow'));
  }
}

function updateProgress() {
  progressText.textContent = `${giftsOpened} / 23`;
}

/* ============================
   Love Meter
   ============================ */
function animateLoveMeter() {
  // Heart beats and percent rolls up dramatically
  measureBtn.disabled = true;
  if (!prefersReducedMotion) loveHeartEl.classList.add('pulse');
  let value = 0;
  const target = 100000; // as per spec roll to huge %
  const step = Math.ceil(target / 140);
  const interval = setInterval(() => {
    value += step;
    if (value >= target) {
      clearInterval(interval);
      lovePercentEl.textContent = "100000%";
      setTimeout(() => {
        lovePercentEl.textContent = "Infinity Love ♾❤️";
        // confetti
        runConfetti(confettiCanvas);
      }, 600);
    } else {
      lovePercentEl.textContent = value.toLocaleString() + '%';
    }
  }, prefersReducedMotion ? 20 : 24);
}

/* Confetti - light implementation */
function runConfetti(canvasEl) {
  if (!canvasEl) return;
  if (prefersReducedMotion) return;
  const ctx = canvasEl.getContext('2d');
  canvasEl.width = innerWidth; canvasEl.height = innerHeight;
  const pieces = [];
  const colors = ['#ffb6c1','#ffd6e8','#fff0f5','#ffc1d6','#ff8fb2'];
  for (let i=0;i<120;i++){
    pieces.push({
      x: Math.random()*canvasEl.width,
      y: Math.random()*canvasEl.height - canvasEl.height,
      r: 4 + Math.random()*8,
      color: colors[Math.floor(Math.random()*colors.length)],
      dx: Math.random()*4-2,
      dy: 2 + Math.random()*6,
      rot: Math.random()*360
    });
  }
  let frames = 0;
  function render() {
    frames++;
    ctx.clearRect(0,0,canvasEl.width,canvasEl.height);
    for (let p of pieces){
      p.x += p.dx; p.y += p.dy; p.rot += 4;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rot * Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*0.6);
      ctx.restore();
    }
    if (frames < 220) requestAnimationFrame(render);
    else ctx.clearRect(0,0,canvasEl.width,canvasEl.height);
  }
  render();
}

/* ============================
   Cake & Fireworks
   ============================ */
let candlesOut = 0;
function initCake() {
  if (candlesContainer.dataset.inited) return;
  candlesContainer.dataset.inited = 'true';
  for (let i=0;i<23;i++){
    const c = document.createElement('div');
    c.className = 'candle';
    c.dataset.index = i;
    const flame = document.createElement('div');
    flame.className = 'flame';
    c.appendChild(flame);
    c.addEventListener('click', () => blowCandle(c));
    candlesContainer.appendChild(c);
  }
}

function blowCandle(candleEl) {
  if (candleEl.classList.contains('blow')) return;
  candleEl.classList.add('blow');
  candlesOut++;
  // small pop
  setTimeout(() => {
    if (candlesOut >= 23) {
      // fireworks and confetti
      startFireworks();
      runConfetti(fireworksCanvas);
      // play music louder or flourish - ensure music already started
      try { bgMusic.currentTime = bgMusic.currentTime; } catch(e) {}
    }
  }, 120);
}

/* Fireworks canvas (light) */
function startFireworks() {
  if (prefersReducedMotion) return;
  const c = fireworksCanvas;
  if (!c) return;
  c.width = innerWidth; c.height = innerHeight;
  const ctx = c.getContext('2d');
  const particles = [];
  function explode(x,y) {
    const hue = Math.random()*360;
    const count = 40 + Math.random()*40;
    for (let i=0;i<count;i++){
      const rad = Math.random()*Math.PI*2;
      const vel = 1 + Math.random()*5;
      particles.push({
        x, y,
        vx: Math.cos(rad)*vel,
        vy: Math.sin(rad)*vel,
        life: 60 + Math.random()*60,
        color: `hsl(${hue} ${Math.random()*60+30}% 60%)`
      });
    }
  }
  // explode multiple times
  const timer = setInterval(() => {
    explode(Math.random()*c.width*0.8 + c.width*0.1, Math.random()*c.height*0.6 + c.height*0.1);
  }, 550);
  let frames = 0;
  function loop() {
    frames++;
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(0,0,c.width,c.height);
    for (let p of particles){
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.03;
      p.life--;
      ctx.globalAlpha = Math.max(0, p.life/120);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x,p.y,2.5,0,Math.PI*2);
      ctx.fill();
    }
    // cleanup
    for (let i=particles.length-1;i>=0;i--) if (particles[i].life<=0) particles.splice(i,1);
    if (frames < 1000) requestAnimationFrame(loop);
    else { clearInterval(timer); ctx.clearRect(0,0,c.width,c.height); }
  }
  loop();
}

/* ============================
   Final Page interactions
   ============================ */
function finalHeartExplosion() {
  // generate many tiny hearts
  for (let i=0;i<700;i++){
    const h = document.createElement('div');
    h.className = 'tiny-heart';
    h.textContent = ['❤','💖','💞'][Math.floor(Math.random()*3)];
    h.style.position = 'fixed';
    h.style.left = (window.innerWidth/2 + (Math.random()*1200-600)) + 'px';
    h.style.top = (window.innerHeight/2 + (Math.random()*800-400)) + 'px';
    h.style.fontSize = `${6 + Math.random()*12}px`;
    h.style.pointerEvents = 'none';
    document.body.appendChild(h);
    const dur = 1200 + Math.random()*1400;
    h.animate([{ transform:'translateY(0) scale(1)', opacity:1 }, { transform:`translateY(${ - (100 + Math.random()*800) }px) scale(0.6)`, opacity:0 }], { duration:dur, easing:'cubic-bezier(.2,.9,.2,1)' }).onfinish = () => h.remove();
  }
  // show THE END after a pause
  setTimeout(() => {
    finalEnd.hidden = false;
  }, 1800);
}

/* Moon double-click easter egg */
moonEl.addEventListener('dblclick', () => {
  showFloatingMessage("You're My Favorite Person ❤️");
});

/* Big heart button */
bigHeartBtn.addEventListener('click', () => {
  finalHeartExplosion();
});

/* Secret keyboard easter egg: press 'I' */
document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'i') {
    showFloatingMessage('I Love You ❤️');
  }
});

/* Floating message overlay */
function showFloatingMessage(text) {
  const m = document.createElement('div');
  m.className = 'floating-msg';
  m.textContent = text;
  Object.assign(m.style, {
    position:'fixed', left:'50%', top:'20%', transform:'translate(-50%,-50%)', padding:'14px 22px',
    background:'linear-gradient(90deg,#fff0f5,#ffd6ea)', borderRadius:'16px', zIndex:9999,
    boxShadow:'0 12px 40px rgba(233,30,99,0.12)', fontWeight:700, fontSize:'20px'
  });
  document.body.appendChild(m);
  setTimeout(() => {
    m.animate([{ opacity:1, transform:'translate(-50%,-50%) scale(1)' }, { opacity:0, transform:'translate(-50%,-70%) scale(.9)' }], { duration:1200 }).onfinish = () => m.remove();
  }, 900);
}

/* ============================
   Page lifecycle: init sections lazily
   ============================ */
document.addEventListener('DOMContentLoaded', async () => {
  // Hide loading after small delay
  await sleep(700);
  loadingEl.style.display = 'none';
  // attach trails
  attachCursorTrail();
  attachSparkleTrail();
  // connect more page event triggers
  // when envelope letter done continue button already shows; add handler
  continueLetterBtn.addEventListener('click', () => {
    showPage('page-garden');
    initGarden();
  });

  // Garden finished => gallery button can be a UI element, but we'll detect a click on a memory modal close to advance for demo
  // For simplicity add gestures to progress through pages by clicking top-bar rightmost (not present): Instead, add hot navigation for demo:
  // After user opens some gifts, they can press keyboard arrows to navigate
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      // find current and go next
      const active = document.querySelector('.page.active');
      const ids = ['page-landing','page-envelope','page-garden','page-gallery','page-gifts','page-love','page-cake','page-final'];
      const idx = ids.indexOf(active.id);
      if (idx < ids.length-1) showPage(ids[idx+1]);
    } else if (e.key === 'ArrowLeft') {
      const active = document.querySelector('.page.active');
      const ids = ['page-landing','page-envelope','page-garden','page-gallery','page-gifts','page-love','page-cake','page-final'];
      const idx = ids.indexOf(active.id);
      if (idx > 0) showPage(ids[idx-1]);
    }
  });

  // Initialize some things lazily
  // When garden page becomes visible, init gallery, gifts, love, cake as user moves through
  const observer = new MutationObserver((mut) => {
    const active = document.querySelector('.page.active');
    if (!active) return;
    if (active.id === 'page-garden') {
      // garden already inited by continue click, but ensure gallery next initialization
      initGallery();
    } else if (active.id === 'page-gallery') {
      initGallery();
    } else if (active.id === 'page-gifts') {
      initGifts();
    } else if (active.id === 'page-love') {
      // attach measure button
      measureBtn.addEventListener('click', animateLoveMeter, { once: true });
    } else if (active.id === 'page-cake') {
      initCake();
    } else if (active.id === 'page-final') {
      // attach final fireworks on entrance
      if (!prefersReducedMotion) startFireworks();
    }
  });

  observer.observe(app, { attributes:true, subtree:true, attributeFilter:['class'] });

  // Gallery modal close
  photoModal.querySelector('.modal-close').addEventListener('click', () => closeModal(photoModal));

  // Gift progress text initially set
  updateProgress();

  // Show landing first
  showPage('page-landing');
});

/* ============================
   Accessibility & Resize
   ============================ */
window.addEventListener('resize', () => {
  // resize canvas if present
  [confettiCanvas, fireworksCanvas, finalFireworks].forEach(c => {
    if (c) { c.width = window.innerWidth; c.height = window.innerHeight; }
  });
});

/* ============================
   Extra small style elements via JS (to avoid heavy CSS for every particle)
   ============================ */
/* Add simple style rules for ephemeral classes used in JS */
(function injectStyles(){
  const css = `
    .cursor-heart { transition: transform .9s linear, opacity .9s linear; z-index:999; }
    .spark { border-radius:50%; }
    .floating-heart { font-size:18px; opacity:0.85; z-index:0; }
    .burst-heart { z-index:1200; pointer-events:none; }
    .tiny-heart { z-index:9999; pointer-events:none; }
    .floating-msg { animation: floatIn .8s ease forwards; }
    @keyframes floatIn { from { transform: translate(-50%,-80%) scale(.95); opacity:0 } to { transform: translate(-50%,-50%) scale(1); opacity:1 } }
    .petal { filter: drop-shadow(0 8px 18px rgba(233,30,99,0.06)); }
    .butterfly { z-index:2; }
    .floating-msg { border: 1px solid rgba(255,255,255,0.4); }
  `;
  const s = document.createElement('style');
  s.textContent = css;
  document.head.appendChild(s);
})();

/* End of script.js */