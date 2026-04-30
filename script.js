/* =====================================================
   RAFI KHAN — PIXEL WORLD  |  script.js
   SECRET KEYBIND: type "RAFI" anywhere on the page
   or click the small glowing dot in the bottom-left
   ===================================================== */

/* ============ PARTICLE SYSTEM ============ */
const pCanvas = document.getElementById('particleCanvas');
const pCtx = pCanvas.getContext('2d');
let particles = [];
let particlesEnabled = true;

function resizeParticleCanvas() {
  pCanvas.width  = window.innerWidth;
  pCanvas.height = window.innerHeight;
}
resizeParticleCanvas();
window.addEventListener('resize', resizeParticleCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * pCanvas.width;
    this.y  = Math.random() * pCanvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.size   = Math.random() * 2 + 0.5;
    this.alpha  = Math.random() * 0.5 + 0.1;
    this.colors = ['#00ffcc','#ff00ff','#ffdd00','#44aaff'];
    this.color  = this.colors[Math.floor(Math.random() * this.colors.length)];
    this.life   = Math.random() * 300 + 100;
    this.age    = 0;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.age++;
    if (this.age > this.life ||
        this.x < 0 || this.x > pCanvas.width ||
        this.y < 0 || this.y > pCanvas.height) {
      this.reset();
    }
  }
  draw() {
    pCtx.globalAlpha = this.alpha;
    pCtx.fillStyle   = this.color;
    pCtx.shadowColor = this.color;
    pCtx.shadowBlur  = 6;
    pCtx.beginPath();
    pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    pCtx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function animParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  if (particlesEnabled) {
    particles.forEach(p => { p.update(); p.draw(); });
  }
  requestAnimationFrame(animParticles);
}
animParticles();

/* ============ SECRET KEYBIND ============ */
// Type "RAFI" anywhere to open the customizer
// OR click the small dot in the bottom-left corner

const SECRET_SEQUENCE = ['r','a','f','i'];
let keyBuffer = [];

document.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  keyBuffer.push(key);
  if (keyBuffer.length > SECRET_SEQUENCE.length) {
    keyBuffer.shift();
  }
  if (JSON.stringify(keyBuffer) === JSON.stringify(SECRET_SEQUENCE)) {
    toggleCustomizer();
    keyBuffer = [];
  }
});

document.getElementById('secretBtn').addEventListener('click', toggleCustomizer);

function toggleCustomizer() {
  const panel = document.getElementById('customizer');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    spawnConfetti();
  }
}

document.getElementById('closeCustomizer').addEventListener('click', () => {
  document.getElementById('customizer').classList.add('hidden');
});

/* mini confetti when panel opens */
function spawnConfetti() {
  const emojis = ['⭐','💥','🎮','✨','🔥','⚡'];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.cssText = `
      position:fixed; z-index:9998; pointer-events:none;
      left:${Math.random()*100}vw; top:-30px;
      font-size:${Math.random()*1.5+1}rem;
      animation: confettiFall ${Math.random()*2+1.5}s ease forwards;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }
  if (!document.querySelector('#confettiStyle')) {
    const s = document.createElement('style');
    s.id = 'confettiStyle';
    s.textContent = `@keyframes confettiFall {
      to { transform: translateY(110vh) rotate(720deg); opacity: 0; }
    }`;
    document.head.appendChild(s);
  }
}

/* ============ CUSTOMIZER LOGIC ============ */

// Color swatches
document.querySelectorAll('.color-swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    const color = sw.dataset.color;
    document.documentElement.style.setProperty('--accent', color);
    // Recalculate glow
    document.documentElement.style.setProperty('--glow', `0 0 12px ${color}, 0 0 30px ${color}55`);
    document.documentElement.style.setProperty('--border', `${color}55`);
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    sw.classList.add('active');
  });
});

// Background buttons
document.querySelectorAll('.bg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.body.style.background = btn.dataset.bg;
    document.documentElement.style.setProperty('--bg', btn.dataset.bg);
    document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Font size
document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.documentElement.style.fontSize = `${btn.dataset.scale * 16}px`;
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Scanlines toggle
const toggleScanlines = document.getElementById('toggleScanlines');
toggleScanlines.addEventListener('click', () => {
  const sl = document.querySelector('.scanlines');
  const isOn = toggleScanlines.classList.contains('on');
  toggleScanlines.classList.toggle('on', !isOn);
  toggleScanlines.classList.toggle('off', isOn);
  toggleScanlines.textContent = isOn ? 'OFF' : 'ON';
  sl.style.display = isOn ? 'none' : 'block';
});

// Particles toggle
const toggleParticles = document.getElementById('toggleParticles');
toggleParticles.addEventListener('click', () => {
  particlesEnabled = !particlesEnabled;
  const isOn = particlesEnabled;
  toggleParticles.classList.toggle('on', isOn);
  toggleParticles.classList.toggle('off', !isOn);
  toggleParticles.textContent = isOn ? 'ON' : 'OFF';
});

/* ============ GAME TABS ============ */
document.querySelectorAll('.game-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.game-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.mini-game').forEach(g => g.classList.remove('active-game'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.game).classList.add('active-game');
  });
});

/* ========================================
   GAME 1 — REFLEX CLICKER
   Click the target as fast as possible!
   ======================================== */
const reflexArea   = document.getElementById('reflexArea');
const reflexMsg    = document.getElementById('reflexMsg');
const reflexTarget = document.getElementById('reflexTarget');
const reflexBest   = document.getElementById('reflexBest');
const reflexLast   = document.getElementById('reflexLast');
const reflexStart  = document.getElementById('reflexStart');

let reflexState    = 'idle';  // idle | waiting | ready
let reflexTimer    = null;
let reflexShowTime = null;
let reflexBestMs   = Infinity;

reflexStart.addEventListener('click', startReflex);

function startReflex() {
  if (reflexState !== 'idle') return;
  reflexState = 'waiting';
  reflexMsg.textContent = '⏳ Wait for it...';
  reflexTarget.classList.add('hidden');
  reflexStart.disabled = true;

  const delay = 1500 + Math.random() * 3000;
  reflexTimer = setTimeout(() => {
    // Place target at random position inside area
    const areaW = reflexArea.clientWidth  - 80;
    const areaH = reflexArea.clientHeight - 80;
    reflexTarget.style.left = (20 + Math.random() * areaW) + 'px';
    reflexTarget.style.top  = (20 + Math.random() * areaH) + 'px';
    reflexTarget.classList.remove('hidden');
    reflexMsg.textContent = '⚡ CLICK IT!';
    reflexShowTime = Date.now();
    reflexState    = 'ready';
  }, delay);
}

reflexTarget.addEventListener('click', () => {
  if (reflexState !== 'ready') return;
  const ms = Date.now() - reflexShowTime;
  reflexLast.textContent = ms + ' ms';
  if (ms < reflexBestMs) {
    reflexBestMs = ms;
    reflexBest.textContent = ms + ' ms';
  }
  let rating = ms < 200 ? '🔥 INSANE!' : ms < 350 ? '⚡ GREAT!' : ms < 500 ? '👍 GOOD' : '🐢 SLOW...';
  reflexMsg.textContent = `${ms}ms — ${rating}`;
  reflexTarget.classList.add('hidden');
  reflexState = 'idle';
  reflexStart.disabled = false;
});

// Early click penalty
reflexArea.addEventListener('click', (e) => {
  if (reflexState !== 'waiting') return;
  clearTimeout(reflexTimer);
  reflexMsg.textContent = '🚫 TOO EARLY! Try again.';
  reflexTarget.classList.add('hidden');
  reflexState = 'idle';
  reflexStart.disabled = false;
});

/* ========================================
   GAME 2 — SNAKE
   ======================================== */
const snakeCanvas = document.getElementById('snakeCanvas');
const sCtx        = snakeCanvas.getContext('2d');
const TILE        = 20;
const COLS        = snakeCanvas.width  / TILE;
const ROWS        = snakeCanvas.height / TILE;

let snake, dir, food, snakeInterval, snakeRunning;
let snakeScoreEl = document.getElementById('snakeScore');
let snakeBestEl  = document.getElementById('snakeBest');
let snakeBestVal = 0;
let snakeScoreVal = 0;

document.getElementById('snakeStart').addEventListener('click', startSnake);

// Keyboard controls
document.addEventListener('keydown', (e) => {
  if (!snakeRunning) return;
  const map = {
    ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right',
    w:'up', s:'down', a:'left', d:'right'
  };
  const newDir = map[e.key];
  if (!newDir) return;
  const opposites = { up:'down', down:'up', left:'right', right:'left' };
  if (newDir !== opposites[dir]) dir = newDir;
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) e.preventDefault();
});

function startSnake() {
  clearInterval(snakeInterval);
  snake = [{ x: 10, y: 10 }];
  dir   = 'right';
  snakeScoreVal = 0;
  snakeScoreEl.textContent = '0';
  snakeRunning  = true;
  placeFood();
  snakeInterval = setInterval(snakeTick, 130);
}

function placeFood() {
  do {
    food = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
  } while (snake.some(s => s.x === food.x && s.y === food.y));
}

function snakeTick() {
  const head = { ...snake[0] };
  if (dir === 'up')    head.y--;
  if (dir === 'down')  head.y++;
  if (dir === 'left')  head.x--;
  if (dir === 'right') head.x++;

  // Wall collision
  if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) {
    return gameOverSnake();
  }
  // Self collision
  if (snake.some(s => s.x === head.x && s.y === head.y)) {
    return gameOverSnake();
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    snakeScoreVal++;
    snakeScoreEl.textContent = snakeScoreVal;
    if (snakeScoreVal > snakeBestVal) {
      snakeBestVal = snakeScoreVal;
      snakeBestEl.textContent = snakeBestVal;
    }
    placeFood();
  } else {
    snake.pop();
  }
  drawSnake();
}

function gameOverSnake() {
  snakeRunning = false;
  clearInterval(snakeInterval);
  sCtx.fillStyle = 'rgba(0,0,0,0.7)';
  sCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
  sCtx.fillStyle = '#ff4444';
  sCtx.font      = '20px "Press Start 2P"';
  sCtx.textAlign = 'center';
  sCtx.fillText('GAME OVER', snakeCanvas.width/2, snakeCanvas.height/2 - 20);
  sCtx.fillStyle = '#00ffcc';
  sCtx.font      = '11px "Press Start 2P"';
  sCtx.fillText('SCORE: ' + snakeScoreVal, snakeCanvas.width/2, snakeCanvas.height/2 + 20);
  sCtx.fillText('PRESS START', snakeCanvas.width/2, snakeCanvas.height/2 + 50);
}

function drawSnake() {
  sCtx.fillStyle = '#000';
  sCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);

  // Grid dots
  sCtx.fillStyle = 'rgba(0,255,204,0.05)';
  for (let x = 0; x < COLS; x++) {
    for (let y = 0; y < ROWS; y++) {
      sCtx.fillRect(x * TILE + TILE/2 - 1, y * TILE + TILE/2 - 1, 2, 2);
    }
  }

  // Food
  sCtx.fillStyle = '#ff4444';
  sCtx.shadowColor = '#ff4444';
  sCtx.shadowBlur  = 12;
  sCtx.fillRect(food.x * TILE + 2, food.y * TILE + 2, TILE - 4, TILE - 4);
  sCtx.shadowBlur = 0;

  // Snake body
  snake.forEach((seg, i) => {
    const bright = i === 0 ? '#00ffcc' : `hsl(${160 + i * 3}, 100%, ${60 - i}%)`;
    sCtx.fillStyle  = bright;
    sCtx.shadowColor = i === 0 ? '#00ffcc' : 'transparent';
    sCtx.shadowBlur  = i === 0 ? 10 : 0;
    sCtx.fillRect(seg.x * TILE + 1, seg.y * TILE + 1, TILE - 2, TILE - 2);
  });
  sCtx.shadowBlur = 0;
}

// Draw initial screen
sCtx.fillStyle = '#000';
sCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
sCtx.fillStyle = '#00ffcc';
sCtx.font      = '10px "Press Start 2P"';
sCtx.textAlign = 'center';
sCtx.fillText('PRESS START', snakeCanvas.width/2, snakeCanvas.height/2);

/* ========================================
   GAME 3 — MEMORY MATCH
   Match all 8 pairs of emoji cards!
   ======================================== */
const EMOJIS = ['🎮','⚔️','🛡️','💥','🔥','⭐','🎯','👾'];
let memCards = [], memFlipped = [], memMatched = 0, memMoves = 0, memLocked = false;

function buildMemoryGame() {
  const grid = document.getElementById('memoryGrid');
  grid.innerHTML = '';
  memFlipped = []; memMatched = 0; memMoves = 0; memLocked = false;
  document.getElementById('memoryMatches').textContent = '0';
  document.getElementById('memoryMoves').textContent   = '0';

  const deck = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);
  memCards = [];

  deck.forEach((emoji, i) => {
    const card = document.createElement('div');
    card.classList.add('mem-card');
    card.dataset.emoji = emoji;
    card.dataset.index = i;
    card.innerHTML = `
      <div class="card-front">?</div>
      <div class="card-back">${emoji}</div>
    `;
    card.addEventListener('click', flipMemCard);
    grid.appendChild(card);
    memCards.push(card);
  });
}

function flipMemCard() {
  if (memLocked) return;
  if (this.classList.contains('flipped') || this.classList.contains('matched')) return;
  this.classList.add('flipped');
  memFlipped.push(this);

  if (memFlipped.length === 2) {
    memLocked = true;
    memMoves++;
    document.getElementById('memoryMoves').textContent = memMoves;

    const [a, b] = memFlipped;
    if (a.dataset.emoji === b.dataset.emoji) {
      a.classList.add('matched');
      b.classList.add('matched');
      memMatched++;
      document.getElementById('memoryMatches').textContent = memMatched;
      memFlipped = [];
      memLocked  = false;
      if (memMatched === 8) {
        setTimeout(() => {
          alert(`🎉 YOU WIN!\n\nAll pairs found in ${memMoves} moves!`);
        }, 300);
      }
    } else {
      setTimeout(() => {
        a.classList.remove('flipped');
        b.classList.remove('flipped');
        memFlipped = [];
        memLocked  = false;
      }, 900);
    }
  }
}

document.getElementById('memoryStart').addEventListener('click', buildMemoryGame);
buildMemoryGame();

/* ============ SMOOTH SCROLL ============ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ============ NAV ACTIVE HIGHLIGHT ============ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('nav ul li a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => {
        l.style.color = l.getAttribute('href') === '#' + entry.target.id
          ? 'var(--accent)'
          : '';
        l.style.textShadow = l.getAttribute('href') === '#' + entry.target.id
          ? 'var(--glow)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

/* ============ CURSOR TRAIL ============ */
document.addEventListener('mousemove', (e) => {
  if (!particlesEnabled) return;
  if (Math.random() > 0.7) return; // Only 30% of moves
  const dot = document.createElement('div');
  const colors = ['#00ffcc', '#ff00ff', '#ffdd00'];
  const col = colors[Math.floor(Math.random() * colors.length)];
  dot.style.cssText = `
    position:fixed; z-index:9990; pointer-events:none;
    left:${e.clientX}px; top:${e.clientY}px;
    width:5px; height:5px; border-radius:50%;
    background:${col}; box-shadow:0 0 8px ${col};
    transform:translate(-50%,-50%);
    animation:trailFade .5s ease forwards;
  `;
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 500);
});

if (!document.querySelector('#trailStyle')) {
  const s = document.createElement('style');
  s.id = 'trailStyle';
  s.textContent = `@keyframes trailFade {
    from { opacity:1; transform:translate(-50%,-50%) scale(1); }
    to   { opacity:0; transform:translate(-50%,-50%) scale(0); }
  }`;
  document.head.appendChild(s);
}

console.log(`
%c██████╗ █████╗ ███████╗██╗
%c██╔══██╗██╔══██╗██╔════╝██║
%c██████╔╝███████║█████╗  ██║
%c██╔══██╗██╔══██║██╔══╝  ██║
%c██║  ██║██║  ██║██║     ██║
%c╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝
%cRafi Khan | Pixel World | 8th Grade Coder
%c[Secret: type "rafi" to unlock settings]
`, 
'color:#00ffcc','color:#00ffcc','color:#ff00ff',
'color:#ffdd00','color:#ff00ff','color:#00ffcc',
'color:#fff','color:#555'
);
