/* ===== CONFIG ===== */
const IP = "play.peaksmp.lol";
const PORT = "";
const DISCORD_URL = "https://discord.gg/pRJ9m5QG28";
const DISCORD_INVITE = "pRJ9m5QG28";
const INSTAGRAM_URL = "https://www.instagram.com/peaksmpofficial?lqvp=MWh4dmI5cjVnc21tbA==";
/* ================== */

const $ = id => document.getElementById(id);

function fixLinks() {
  document.querySelectorAll('[data-insta]').forEach(a => { a.href = INSTAGRAM_URL; a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-discord]').forEach(a => {
    a.href = DISCORD_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

function cp(b, v) {
  if (!v) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(v).catch(() => {});
  }
  const orig = b.dataset.label || b.textContent;
  b.dataset.label = orig;
  b.textContent = "✓ Copied!";
  showToast("📋 Copied: " + v);
  clearTimeout(b._t);
  b._t = setTimeout(() => b.textContent = orig, 1500);
}

const PG = window.PAGE || location.pathname.split('/').pop() || 'index.html';

const NAV = [
  ['index.html', 'Home', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>'],
  ['modes.html', 'Modes', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10 14 14 10 16 8 14 14 10 16 8 14 10 10"/></svg>'],
  ['store.html', 'Store', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></svg>'],
  ['features.html', 'Features', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'],
  ['events.html', 'Events', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>'],
  ['staff.html', 'Staff', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/></svg>']
];

const MI = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const REP = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
const PAL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></svg>';
const MUS_OFF = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><line x1="3" y1="3" x2="21" y2="21"/></svg>';
const MUS_ON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';

document.body.insertAdjacentHTML('afterbegin', `
<div class="bg"><div class="bg-glow bg-g1"></div><div class="bg-glow bg-g2"></div><div class="bg-g3"></div></div>
<canvas id="pk-3d"></canvas>
<canvas id="snow"></canvas>
<div class="xmas-bg-deco" aria-hidden="true"><span style="left:4%;top:18%;--sz:46px;--op:0.18;--dur:10s;--dl:0s">🎄</span><span style="left:89%;top:14%;--sz:38px;--op:0.18;--dur:8.5s;--dl:-1.2s">🎁</span><span style="left:12%;top:46%;--sz:34px;--op:0.20;--dur:7.5s;--dl:-0.6s">❄️</span><span style="left:87%;top:68%;--sz:44px;--op:0.16;--dur:11s;--dl:-2s">⛄</span><span style="left:7%;top:78%;--sz:36px;--op:0.17;--dur:9.2s;--dl:-1.5s">🔔</span><span style="left:78%;top:84%;--sz:30px;--op:0.22;--dur:7s;--dl:-0.8s">⭐</span><span style="left:22%;top:86%;--sz:28px;--op:0.15;--dur:8.8s;--dl:-2.4s">🍬</span><span style="left:92%;top:40%;--sz:30px;--op:0.15;--dur:9.6s;--dl:-0.3s">🎀</span></div>
<div class="xmas-lights" aria-hidden="true"><i style="--lc:#ef4444;--ld:0.00s"></i><i style="--lc:#fbbf24;--ld:0.22s"></i><i style="--lc:#38bdf8;--ld:0.44s"></i><i style="--lc:#22c55e;--ld:0.66s"></i><i style="--lc:#f472b6;--ld:0.88s"></i><i style="--lc:#ffffff;--ld:1.10s"></i><i style="--lc:#ef4444;--ld:1.32s"></i><i style="--lc:#fbbf24;--ld:1.54s"></i><i style="--lc:#38bdf8;--ld:1.76s"></i><i style="--lc:#22c55e;--ld:1.98s"></i><i style="--lc:#f472b6;--ld:2.20s"></i><i style="--lc:#ffffff;--ld:2.42s"></i><i style="--lc:#ef4444;--ld:2.64s"></i><i style="--lc:#fbbf24;--ld:2.86s"></i><i style="--lc:#38bdf8;--ld:3.08s"></i><i style="--lc:#22c55e;--ld:3.30s"></i><i style="--lc:#f472b6;--ld:3.52s"></i><i style="--lc:#ffffff;--ld:3.74s"></i></div>
<div class="hdr-wrap">
  <header class="top">
    <div class="top-in">
      <a class="brand" href="index.html">
        <span class="lg"><b>P</b><img src="logo.png" alt="PeakSMP" onerror="this.remove()"></span>
        <span class="brand-name">PEAK<em>SMP</em></span>
      </a>
      <nav class="d-nav" aria-label="Primary">
        ${NAV.map(n => `<a href="${n[0]}" class="${PG === n[0] ? 'on' : ''}">${n[2]}<span>${n[1]}</span></a>`).join('')}
      </nav>
      <div class="acts">
        <span class="hdr-live"><i class="dot"></i><span id="hdr-cnt">Online</span></span>
        <button class="ico" id="bgm-btn" aria-label="Play music" aria-pressed="false" title="Start music">${MUS_OFF}</button>
        <button class="ico" id="rb" aria-label="Replay intro" title="Replay intro">${REP}</button>
        <button class="ico" id="tb" aria-label="Switch theme" title="Switch theme">${PAL}</button>
        <button class="ico" id="mb" aria-label="Menu" aria-expanded="false">${MI}</button>
      </div>
    </div>
    <nav class="mp" id="mp">
      ${NAV.map(n => `<a href="${n[0]}" class="${PG === n[0] ? 'on' : ''}">${n[1]}</a>`).join('')}
      <a href="leaderboard.html">Leaderboard (Soon)</a>
      <a data-discord>Discord ↗</a>
      <a data-insta>Instagram ↗</a>
    </nav>
  </header>
</div>
`);

document.body.insertAdjacentHTML('beforeend', `
<nav class="dock" aria-label="Quick navigation">
  <div class="dock-in" id="dock-in">
    ${NAV.map(n => `<a href="${n[0]}" class="${PG === n[0] ? 'on' : ''}">${n[2]}<span>${n[1]}</span></a>`).join('')}
    <a href="leaderboard.html" class="${PG === 'leaderboard.html' ? 'on' : ''}"><span class="soon-tag">SOON</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55-.47.98-.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg><span>Leaderboard</span></a>
    <button class="dock-btn" type="button" onclick="cp(this,IP)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy IP</span></button>
    <a data-discord><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Discord</span></a>
    <a data-insta><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg><span>Insta</span></a>
  </div>
  <div class="dock-laser-track" aria-hidden="true"><i class="dock-laser-thumb" id="dock-laser"></i></div>
</nav>
`);

/* Multi-column Footer (PoorMC-style) */
const ft = document.querySelector('footer');
if (ft) {
  ft.className = 'pm-ft';
  ft.innerHTML = `
    <div class="ft-in">
      <div class="ft-col">
        <a class="brand" href="index.html">
          <span class="lg"><b>P</b><img src="logo.png" alt="PeakSMP" onerror="this.remove()"></span>
          <span class="brand-name">PEAK<em>SMP</em></span>
        </a>
        <p>PvP, Lifesteal and Survival on one network. Free to play on Java and Bedrock.</p>
        <div class="ft-soc">
          <a data-discord>Discord</a>
          <a data-insta>Instagram</a>
        </div>
      </div>
      <div class="ft-col">
        <h4>Play</h4>
        <a href="modes.html">Game Modes</a>
        <a href="store.html">Rank Store</a>
        <a href="features.html">Features</a>
      </div>
      <div class="ft-col">
        <h4>Community</h4>
        <a href="events.html">Events</a>
        <a href="staff.html">Staff Apply</a>
        <a data-discord>Discord ↗</a>
        <a data-insta>Instagram ↗</a>
      </div>
      <div class="ft-col">
        <h4>Join The Server</h4>
        <div class="ft-ip"><span>${IP}</span><button class="btn p" style="padding:6px 11px;font-size:12px" type="button" onclick="cp(this,IP)">Copy</button></div>
        <p>Java &amp; Bedrock · Port: ${PORT || 'Default'}</p>
      </div>
    </div>
    <div class="ft-copy">© 2026 PeakSMP™ · Minecraft Network · Not affiliated with Mojang or Microsoft.</div>
  `;
}

/* Toast helper */
function showToast(txt) {
  let el = document.getElementById('pk-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'pk-toast';
    el.className = 'pk-toast';
    document.body.appendChild(el);
  }
  el.textContent = txt;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 1450);
}

/* 2 Locked Themes ONLY: Cherry Cake (Default) & Sky Blue */
const THEMES = [
  ['berry', '🍒 Cherry Cake'],
  ['sky', '❄️ Sky Blue']
];
function setTheme(t, notify) {
  const valid = THEMES.find(x => x[0] === t) ? t : 'berry';
  document.documentElement.dataset.theme = valid;
  try { localStorage.setItem('pk-theme-v7', valid); } catch (e) {}
  const meta = THEMES.find(x => x[0] === valid);
  if (notify && meta) showToast(meta[1]);
}
let _t = null;
try { _t = localStorage.getItem('pk-theme-v7'); } catch (e) {}
setTheme(_t || 'berry', false);

$('tb').onclick = () => {
  const cur = document.documentElement.dataset.theme || 'berry';
  const i = THEMES.findIndex(x => x[0] === cur);
  setTheme(THEMES[(i + 1) % THEMES.length][0], true);
};

$('mb').onclick = e => {
  e.stopPropagation();
  const open = $('mp').classList.toggle('open');
  $('mb').setAttribute('aria-expanded', open ? 'true' : 'false');
};
addEventListener('click', e => {
  if (!e.target.closest('#mp')) {
    $('mp').classList.remove('open');
    $('mb').setAttribute('aria-expanded', 'false');
  }
});

/* Dynamic hydration + Live Server/Discord stats */
let cachedMc = null, cachedDc = null;
function applyStats() {
  const hc = $('hdr-cnt');
  const pc = $('mc-online');
  const dc = $('dc-members');
  if (cachedMc !== null) {
    if (hc) hc.textContent = cachedMc + ' online';
    if (pc) pc.textContent = cachedMc;
  }
  if (cachedDc !== null && dc) dc.textContent = cachedDc.toLocaleString();
}
function fetchLiveStats() {
  fetch(`https://api.mcsrvstat.us/3/${IP}`).then(r => r.json()).then(d => {
    if (d && d.online && d.players) {
      cachedMc = d.players.online;
      applyStats();
    }
  }).catch(() => {});
  fetch(`https://discord.com/api/v9/invites/${DISCORD_INVITE}?with_counts=true`).then(r => r.json()).then(d => {
    if (d && typeof d.approximate_member_count === 'number') {
      cachedDc = d.approximate_member_count;
      applyStats();
    }
  }).catch(() => {});
}

function hydrateAll() {
  document.querySelectorAll('[data-ip]').forEach(e => e.textContent = IP);
  document.querySelectorAll('[data-port]').forEach(e => e.textContent = PORT || 'Default');
  fixLinks();
  applyStats();
  const xEl = $('xmas');
  if (xEl) {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
    if (now > target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
    const diff = Math.max(0, target - now);
    xEl.textContent = `${Math.floor(diff / 86400000)}d ${String(Math.floor((diff / 3600000) % 24)).padStart(2, '0')}h ${String(Math.floor((diff / 60000) % 60)).padStart(2, '0')}m ${String(Math.floor((diff / 1000) % 60)).padStart(2, '0')}s`;
  }
}
hydrateAll();
fetchLiveStats();
setInterval(() => { if ($('xmas')) hydrateAll(); }, 1000);

/* Ambient falling winter particles */
(function () {
  const c = $('snow'), x = c.getContext('2d');
  if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let W, H, S = [];
  function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
  size();
  addEventListener('resize', size);
  const N = Math.min(54, Math.floor(innerWidth / 18));
  for (let i = 0; i < N; i++) {
    const z = Math.random();
    S.push({ x: Math.random() * W, y: Math.random() * H, z, r: 0.8 + z * 2.0, v: 0.25 + z * 0.75, d: Math.random() * 6.28 });
  }
  (function draw() {
    x.clearRect(0, 0, W, H);
    const th = document.documentElement.dataset.theme;
    const isLight = th === 'berry' || th === 'snow';
    for (const s of S) {
      s.d += 0.008; s.y += s.v; s.x += Math.sin(s.d) * 0.35;
      if (s.y > H + 8) { s.y = -8; s.x = Math.random() * W; }
      x.fillStyle = isLight ? `rgba(14, 116, 144, ${0.14 + s.z * 0.22})` : `rgba(186, 230, 253, ${0.16 + s.z * 0.4})`;
      x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
    }
    requestAnimationFrame(draw);
  })();
})();

/* ===== Warp-Orbit PEAKSMP Intro (Cyan/Emerald/Gold) ===== */
window.playPeakIntro = function (force) {
  if (!force && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!force) {
    let seen = false;
    try { seen = sessionStorage.getItem('pk-intro-v4') === '1'; } catch (e) {}
    if (seen) return;
  }
  const prev = document.getElementById('pk-intro');
  if (prev) prev.remove();

  const el = document.createElement('div');
  el.id = 'pk-intro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <canvas id="pi-warp"></canvas>
    <div class="wv-orbits"><div class="wv-orb wv-o1"></div><div class="wv-orb wv-o2"></div><div class="wv-orb wv-o3"></div></div>
    <div class="wv-core">
      <div class="wv-logo"><b>P</b><img src="logo.png" alt="PeakSMP" onerror="this.remove()"></div>
      <div class="wv-title">PEAK<em>SMP</em></div>
      <div class="wv-line"></div>
      <div class="wv-sub">CHRISTMAS EDITION · SEASON 3</div>
    </div>
  `;
  document.body.classList.add('intro-lock');
  document.body.appendChild(el);

  const cv = document.getElementById('pi-warp'), ctx = cv.getContext('2d');
  let W = cv.width = innerWidth, H = cv.height = innerHeight;
  const COLS = (document.documentElement.dataset.theme === 'sky') ? ['#38bdf8', '#7dd3fc', '#fbbf24', '#ffffff'] : ['#c81e3e', '#e14b68', '#f59e0b', '#fb7185'];
  const rays = Array.from({ length: 85 }, () => ({
    ang: Math.random() * 6.283, dist: Math.random() * 140,
    spd: 2.8 + Math.random() * 6.5, len: 10 + Math.random() * 20,
    col: COLS[Math.floor(Math.random() * 4)]
  }));
  let run = true;
  (function loop() {
    if (!run) return;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;
    for (const r of rays) {
      r.dist += r.spd; r.spd *= 1.015;
      if (r.dist > Math.max(W, H) * 0.72) { r.dist = 10 + Math.random() * 40; r.ang = Math.random() * 6.283; r.spd = 2.6 + Math.random() * 5; }
      ctx.strokeStyle = r.col;
      ctx.globalAlpha = Math.min(0.85, r.dist / 150);
      ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(r.ang) * r.dist, cy + Math.sin(r.ang) * r.dist);
      ctx.lineTo(cx + Math.cos(r.ang) * (r.dist + r.len), cy + Math.sin(r.ang) * (r.dist + r.len));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();

  setTimeout(() => {
    run = false;
    try { sessionStorage.setItem('pk-intro-v4', '1'); } catch (e) {}
    el.classList.add('exit');
    document.body.classList.remove('intro-lock');
    setTimeout(() => el.remove(), 820);
  }, 4200);
};
const rb = $('rb');
if (rb) rb.onclick = () => window.playPeakIntro(true);
window.playPeakIntro(false);

/* ===== Non-Stop Background Music (DEFAULT OFF — Pure Stop/Start via #bgm-btn) ===== */
(function () {
  if (window.__pkBgm) return;
  const audio = new Audio('bgm.mp3');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0;
  window.__pkBgm = audio;
  const TARGET_VOL = 0.30;
  let fadeTimer = null, isPlaying = false;

  function fadeTo(target, ms) {
    clearInterval(fadeTimer);
    const steps = 16, start = audio.volume, delta = (target - start) / steps;
    let i = 0;
    fadeTimer = setInterval(() => {
      i++;
      audio.volume = Math.max(0, Math.min(1, start + delta * i));
      if (i >= steps) clearInterval(fadeTimer);
    }, ms / steps);
  }
  function syncBtn() {
    const b = $('bgm-btn');
    if (!b) return;
    b.classList.toggle('on', isPlaying);
    b.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    b.setAttribute('aria-label', isPlaying ? 'Stop music' : 'Play music');
    b.title = isPlaying ? 'Stop music' : 'Start music';
    b.innerHTML = isPlaying ? MUS_ON : MUS_OFF;
  }
  function startMusic() {
    if (isPlaying) return;
    isPlaying = true;
    audio.volume = 0;
    audio.play().then(() => { fadeTo(TARGET_VOL, 1200); syncBtn(); showToast('🎵 Music On'); })
      .catch(() => { isPlaying = false; syncBtn(); showToast('⚠️ bgm.mp3 not found'); });
  }
  function stopMusic() {
    isPlaying = false;
    clearInterval(fadeTimer);
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0;
    syncBtn();
    showToast('⏹ Music Stopped');
  }
  const btn = $('bgm-btn');
  if (btn) btn.onclick = () => isPlaying ? stopMusic() : startMusic();
  syncBtn();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) audio.pause();
    else if (isPlaying) { audio.volume = 0; audio.play().then(() => fadeTo(TARGET_VOL, 800)).catch(() => {}); }
  });
})();

/* ===== Zero-Reload SPA Router (keeps BGM playing non-stop!) ===== */
(function () {
  const veil = document.createElement('div');
  veil.id = 'pk-veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<div class="pv-ring"><div class="pv-flake">🍒</div></div><div class="pv-lbl" id="pv-lbl">PEAKSMP</div><div class="pv-sub">PEAKSMP.STORE</div>';
  document.body.appendChild(veil);
  const lbl = $('pv-lbl');
  const LABELS = { 'index.html': 'HOME', 'modes.html': 'MODES', 'store.html': 'STORE', 'features.html': 'FEATURES', 'events.html': 'EVENTS', 'staff.html': 'STAFF', 'leaderboard.html': 'LEADERBOARD' };

  function updateNav(page) {
    document.querySelectorAll('.d-nav a, .dock a, .mp a').forEach(a => {
      const h = (a.getAttribute('href') || '').split('/').pop().split('?')[0];
      a.classList.toggle('on', h === page);
    });
    if (window.__pk3d) window.__pk3d.setPage(page);
  }

  let busy = false;
  async function navigate(href, push) {
    if (busy) return;
    busy = true;
    const page = href.split('/').pop().split('?')[0] || 'index.html';
    if (lbl) lbl.textContent = LABELS[page] || 'PEAKSMP';
    $('mp') && $('mp').classList.remove('open');
    veil.classList.add('in');
    const wait = new Promise(r => setTimeout(r, 260));
    try {
      const res = await fetch(href, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const newMain = doc.querySelector('main'), curMain = document.querySelector('main');
      if (!newMain || !curMain) throw new Error('No main');
      await wait;
      document.title = doc.title || 'PeakSMP';
      curMain.className = newMain.className;
      curMain.innerHTML = newMain.innerHTML;
      doc.querySelectorAll('body script:not([src])').forEach(oldS => {
        const s = document.createElement('script');
        s.textContent = `(function(){${oldS.textContent}})();`;
        document.body.appendChild(s);
        s.remove();
      });
      hydrateAll();
      updateNav(page);
      if (push) history.pushState({ href }, '', href);
      scrollTo(0, 0);
      setTimeout(() => { veil.classList.remove('in'); busy = false; }, 140);
    } catch (e) {
      location.href = href;
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || a.target === '_blank' || a.hasAttribute('data-discord') || a.hasAttribute('data-insta')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    navigate(href, true);
  });
  addEventListener('popstate', () => navigate(location.pathname.split('/').pop() || 'index.html', false));
})();

/* ===== Spatial UI Interaction Engine: 3D Tilt, Tap Highlight Outline, Stagger & Sparkles ===== */
window.runPkEntrance = function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('main.wrap .glass, main.wrap .pm-hero > *, main.wrap .sec-head, main.wrap .store-bar, main.wrap .tabs, main.wrap .cmp-wrap, main.wrap .pt, main.wrap .kick, main.wrap .sub');
  targets.forEach((el, i) => {
    el.classList.remove('pk-enter');
    el.style.setProperty('--d', Math.min(i * 40, 380) + 'ms');
    void el.offsetWidth;
    el.classList.add('pk-enter');
  });
};

(function () {
  const obs = new MutationObserver(() => {
    if (document.querySelector('main.wrap') && !document.querySelector('main.wrap .pk-enter')) {
      window.runPkEntrance();
    }
  });
  const m = document.querySelector('main.wrap');
  if (m) obs.observe(m, { childList: true });
})();

(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cols = ['#38bdf8', '#7dd3fc', '#fbbf24', '#ef4444', '#ffffff'];
  let activeTilt = null;

  // Spatial 3D Perspective Micro-Tilt on Desktop Hover
  if (!reduce) {
    addEventListener('pointermove', e => {
      const card = e.target.closest('.glass.hov');
      if (activeTilt && activeTilt !== card) {
        activeTilt.style.transform = '';
        activeTilt = null;
      }
      if (card && !card.classList.contains('pk-selected') && e.pointerType === 'mouse') {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-4px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 5.5).toFixed(2)}deg)`;
        activeTilt = card;
      }
    });
    addEventListener('pointerdown', e => {
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const dist = 16 + Math.random() * 22;
        const b = document.createElement('i');
        b.className = 'pk-burst';
        const c = cols[i % cols.length];
        b.style.color = c; b.style.background = c;
        b.style.left = e.clientX + 'px'; b.style.top = e.clientY + 'px';
        b.style.setProperty('--bx', Math.cos(ang) * dist + 'px');
        b.style.setProperty('--by', Math.sin(ang) * dist + 'px');
        document.body.appendChild(b);
        setTimeout(() => b.remove(), 540);
      }
    }, { passive: true });
  }

  // Card Tap Highlight with Crisp Elevated Spatial Outline
  document.addEventListener('click', e => {
    const card = e.target.closest('main .glass, main .role');
    if (!card) {
      document.querySelectorAll('.pk-selected').forEach(x => x.classList.remove('pk-selected'));
      return;
    }
    if (e.target.closest('button, input, select, textarea, summary')) return;
    const was = card.classList.contains('pk-selected');
    document.querySelectorAll('.pk-selected').forEach(x => { x.classList.remove('pk-selected'); x.style.transform = ''; });
    if (!was) card.classList.add('pk-selected');
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.runPkEntrance());
  } else {
    window.runPkEntrance();
  }
})();

/* ===== Live 3D Rotating Object Engine (Unique Shape per Page!) ===== */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.getElementById('pk-3d');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W, H;
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size();
  addEventListener('resize', size);

  // Build 3D wireframe shapes (vertices + edges)
  function makeOcta() { // Home: Christmas Star Crystal
    const v = [[0,1.45,0],[0,-1.45,0],[1.05,0,0],[-1.05,0,0],[0,0,1.05],[0,0,-1.05]];
    const e = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];
    return { v, e };
  }
  function makeCube() { // Events: Christmas Gift Box + Ribbon cross
    const s = 0.92;
    const v = [[-s,-s,-s],[s,-s,-s],[s,s,-s],[-s,s,-s],[-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s],[0,s,0],[0,-s,0],[0,0,s],[0,0,-s],[s,0,0],[-s,0,0]];
    const e = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7],[8,10],[10,9],[9,11],[11,8],[8,12],[12,9],[9,13],[13,8]];
    return { v, e };
  }
  function makeDiamond() { // Store: Cut Gem Diamond
    const v = [[0,-1.35,0],[0.95,0.28,0],[0.48,0.28,0.82],[-0.48,0.28,0.82],[-0.95,0.28,0],[-0.48,0.28,-0.82],[0.48,0.28,-0.82],[0.55,0.82,0],[0.27,0.82,0.48],[-0.27,0.82,0.48],[-0.55,0.82,0],[-0.27,0.82,-0.48],[0.27,0.82,-0.48]];
    const e = [];
    for (let i = 1; i <= 6; i++) {
      const n = i === 6 ? 1 : i + 1;
      e.push([0, i], [i, n], [i, i + 6], [i + 6, n + 6]);
    }
    return { v, e };
  }
  function makeRings() { // Modes: Interlocking 3D Portal Torus Rings
    const v = [], e = [];
    const N = 16, R = 1.15;
    for (let i = 0; i < N; i++) { const a = (i / N) * 6.283; v.push([Math.cos(a) * R, Math.sin(a) * R, 0]); e.push([i, (i + 1) % N]); }
    for (let i = 0; i < N; i++) { const a = (i / N) * 6.283; v.push([0, Math.cos(a) * R * 0.85, Math.sin(a) * R * 0.85]); e.push([N + i, N + ((i + 1) % N)]); }
    return { v, e };
  }
  function makeIco() { // Features: 3D Geodesic Core
    const t = (1 + Math.sqrt(5)) / 2;
    const raw = [[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];
    const v = raw.map(p => { const l = Math.hypot(p[0],p[1],p[2]); return [p[0]/l*1.2, p[1]/l*1.2, p[2]/l*1.2]; });
    const e = [];
    for (let i = 0; i < v.length; i++)
      for (let j = i + 1; j < v.length; j++) {
        const d = Math.hypot(v[i][0]-v[j][0], v[i][1]-v[j][1], v[i][2]-v[j][2]);
        if (d < 1.32) e.push([i, j]);
      }
    return { v, e };
  }
  function makeCrown() { // Staff: 3D Royal Pyramid Shield
    const v = [[0,1.25,0],[1.05,-0.5,1.05],[-1.05,-0.5,1.05],[-1.05,-0.5,-1.05],[1.05,-0.5,-1.05],[0,-1.25,0]];
    const e = [[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1],[5,1],[5,2],[5,3],[5,4]];
    return { v, e };
  }

  const SHAPES = {
    'index.html': makeOcta(),
    'modes.html': makeRings(),
    'store.html': makeDiamond(),
    'features.html': makeIco(),
    'events.html': makeCube(),
    'staff.html': makeCrown(),
    'leaderboard.html': makeDiamond()
  };

  window.__pk3d = {
    page: window.PAGE || 'index.html',
    setPage(p) { this.page = SHAPES[p] ? p : 'index.html'; }
  };

  let ax = 0.25, ay = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const shape = SHAPES[window.__pk3d.page] || SHAPES['index.html'];
    ax += 0.0045;
    ay += 0.0075;
    const cx = W > 820 ? W * 0.78 : W * 0.5;
    const cy = W > 820 ? H * 0.42 : H * 0.28;
    const scale = Math.min(W, H) * (W > 820 ? 0.26 : 0.30);
    const fov = 4.2;
    const isBerry = document.documentElement.dataset.theme === 'berry';
    const strokeCol = isBerry ? 'rgba(200, 30, 62, 0.26)' : 'rgba(125, 211, 252, 0.30)';
    const dotCol = isBerry ? 'rgba(225, 75, 104, 0.55)' : 'rgba(251, 191, 36, 0.62)';

    const ca = Math.cos(ay), sa = Math.sin(ay);
    const cb = Math.cos(ax), sb = Math.sin(ax);
    const proj = shape.v.map(([x, y, z]) => {
      let x1 = x * ca - z * sa;
      let z1 = x * sa + z * ca;
      let y1 = y * cb - z1 * sb;
      let z2 = y * sb + z1 * cb + 3.4;
      const k = fov / Math.max(1.2, z2);
      return [cx + x1 * scale * k * 0.52, cy + y1 * scale * k * 0.52, k];
    });

    ctx.lineWidth = 1.4;
    ctx.strokeStyle = strokeCol;
    ctx.beginPath();
    for (const [a, b] of shape.e) {
      ctx.moveTo(proj[a][0], proj[a][1]);
      ctx.lineTo(proj[b][0], proj[b][1]);
    }
    ctx.stroke();

    ctx.fillStyle = dotCol;
    for (const [px, py, k] of proj) {
      ctx.beginPath();
      ctx.arc(px, py, Math.max(2, 3.2 * k * 0.6), 0, 6.283);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ===== Scrollable Reel Dock: Butter Momentum + High-Sensitivity Wheel + Instant Laser ===== */
(function () {
  const sc = $('dock-in');
  const thumb = $('dock-laser');
  if (!sc || !thumb) return;

  let curX = 0, targetX = 0, laserRaf = 0;
  let vel = 0, momRaf = 0, isDown = false, startX = 0, lastX = 0, lastT = 0, moved = 0;
  let wheelTarget = sc.scrollLeft, wheelRaf = 0;

  function syncLaser() {
    const track = thumb.parentElement;
    if (!track) return;
    const trackW = track.clientWidth;
    const maxScroll = Math.max(0, sc.scrollWidth - sc.clientWidth);
    if (maxScroll <= 1) {
      thumb.style.width = '100%';
      targetX = 0;
    } else {
      const thumbW = Math.max(46, (sc.clientWidth / sc.scrollWidth) * trackW);
      thumb.style.width = thumbW.toFixed(1) + 'px';
      const ratio = Math.max(0, Math.min(1, sc.scrollLeft / maxScroll));
      targetX = ratio * Math.max(0, trackW - thumbW);
    }
    if (!laserRaf) laserRaf = requestAnimationFrame(laserTick);
  }

  function laserTick() {
    const diff = targetX - curX;
    if (Math.abs(diff) < 0.2) {
      curX = targetX;
      thumb.style.transform = `translate3d(${curX.toFixed(2)}px, 0, 0)`;
      laserRaf = 0;
      return;
    }
    curX += diff * 0.38;
    thumb.style.transform = `translate3d(${curX.toFixed(2)}px, 0, 0)`;
    laserRaf = requestAnimationFrame(laserTick);
  }

  function momentumTick() {
    if (Math.abs(vel) < 0.35) { vel = 0; momRaf = 0; return; }
    sc.scrollLeft += vel;
    vel *= 0.92;
    syncLaser();
    momRaf = requestAnimationFrame(momentumTick);
  }

  // Ultra-sensitive smooth wheel glide
  function wheelTick() {
    const diff = wheelTarget - sc.scrollLeft;
    if (Math.abs(diff) < 0.4) {
      sc.scrollLeft = wheelTarget;
      syncLaser();
      wheelRaf = 0;
      return;
    }
    sc.scrollLeft += diff * 0.28;
    syncLaser();
    wheelRaf = requestAnimationFrame(wheelTick);
  }

  sc.addEventListener('wheel', e => {
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (delta === 0) return;
    e.preventDefault();
    cancelAnimationFrame(momRaf); momRaf = 0; vel = 0;
    const maxScroll = Math.max(0, sc.scrollWidth - sc.clientWidth);
    if (!wheelRaf) wheelTarget = sc.scrollLeft;
    wheelTarget = Math.max(0, Math.min(maxScroll, wheelTarget + delta * 1.45));
    if (!wheelRaf) wheelRaf = requestAnimationFrame(wheelTick);
  }, { passive: false });

  // Silky pointer drag with inertia (mouse & trackpad)
  sc.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    isDown = true;
    moved = 0;
    startX = lastX = e.clientX;
    lastT = performance.now();
    vel = 0;
    cancelAnimationFrame(momRaf); momRaf = 0;
    cancelAnimationFrame(wheelRaf); wheelRaf = 0;
    sc.classList.add('dragging');
  });

  addEventListener('pointermove', e => {
    if (!isDown) return;
    const dx = e.clientX - lastX;
    const now = performance.now();
    const dt = Math.max(8, now - lastT);
    moved += Math.abs(dx);
    sc.scrollLeft -= dx * 1.25;
    vel = (-dx * 1.25) / (dt / 16);
    lastX = e.clientX;
    lastT = now;
    syncLaser();
  });

  addEventListener('pointerup', () => {
    if (!isDown) return;
    isDown = false;
    sc.classList.remove('dragging');
    if (Math.abs(vel) > 0.6 && !momRaf) momRaf = requestAnimationFrame(momentumTick);
  });

  // Prevent accidental click right after a drag flick
  sc.addEventListener('click', e => {
    if (moved > 8) {
      e.preventDefault();
      e.stopPropagation();
      moved = 0;
    }
  }, true);

  sc.addEventListener('scroll', syncLaser, { passive: true });
  addEventListener('resize', syncLaser);
  setTimeout(syncLaser, 80);
  window.syncDockLaser = syncLaser;
})();
/* ===== Reusable Mode Gallery: Butter Scroll + Blue Neon Laser + Lightbox ===== */
window.initGalleries = function () {
  document.querySelectorAll('.mgal').forEach(gal => {
    if (gal.dataset.ready === '1') return;
    gal.dataset.ready = '1';
    const sc = gal.querySelector('.mgal-sc');
    const thumb = gal.querySelector('.mgal-laser-thumb');
    if (!sc || !thumb) return;

    let curX = 0, targetX = 0, laserRaf = 0;
    let vel = 0, momRaf = 0, isDown = false, lastX = 0, lastT = 0, moved = 0;
    let wheelTarget = sc.scrollLeft, wheelRaf = 0;

    function syncLaser() {
      const track = thumb.parentElement;
      if (!track) return;
      const trackW = track.clientWidth;
      const maxScroll = Math.max(0, sc.scrollWidth - sc.clientWidth);
      if (maxScroll <= 1) {
        thumb.style.width = '100%';
        targetX = 0;
      } else {
        const thumbW = Math.max(40, (sc.clientWidth / sc.scrollWidth) * trackW);
        thumb.style.width = thumbW.toFixed(1) + 'px';
        const ratio = Math.max(0, Math.min(1, sc.scrollLeft / maxScroll));
        targetX = ratio * Math.max(0, trackW - thumbW);
      }
      if (!laserRaf) laserRaf = requestAnimationFrame(laserTick);
    }
    function laserTick() {
      const diff = targetX - curX;
      if (Math.abs(diff) < 0.2) {
        curX = targetX;
        thumb.style.transform = `translate3d(${curX.toFixed(2)}px, 0, 0)`;
        laserRaf = 0;
        return;
      }
      curX += diff * 0.38;
      thumb.style.transform = `translate3d(${curX.toFixed(2)}px, 0, 0)`;
      laserRaf = requestAnimationFrame(laserTick);
    }
    function momentumTick() {
      if (Math.abs(vel) < 0.35) { vel = 0; momRaf = 0; return; }
      sc.scrollLeft += vel;
      vel *= 0.92;
      syncLaser();
      momRaf = requestAnimationFrame(momentumTick);
    }
    function wheelTick() {
      const diff = wheelTarget - sc.scrollLeft;
      if (Math.abs(diff) < 0.4) { sc.scrollLeft = wheelTarget; syncLaser(); wheelRaf = 0; return; }
      sc.scrollLeft += diff * 0.28;
      syncLaser();
      wheelRaf = requestAnimationFrame(wheelTick);
    }

    sc.addEventListener('wheel', e => {
      // Let normal vertical mouse wheel scroll the page! Only hijack horizontal scroll or Shift+wheel
      const wantsHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!wantsHorizontal) return;
      const delta = e.shiftKey ? e.deltaY : e.deltaX;
      if (delta === 0) return;
      e.preventDefault();
      cancelAnimationFrame(momRaf); momRaf = 0; vel = 0;
      const maxScroll = Math.max(0, sc.scrollWidth - sc.clientWidth);
      if (!wheelRaf) wheelTarget = sc.scrollLeft;
      wheelTarget = Math.max(0, Math.min(maxScroll, wheelTarget + delta * 1.45));
      if (!wheelRaf) wheelRaf = requestAnimationFrame(wheelTick);
    }, { passive: false });

    sc.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      isDown = true; moved = 0;
      lastX = e.clientX; lastT = performance.now(); vel = 0;
      cancelAnimationFrame(momRaf); momRaf = 0;
      cancelAnimationFrame(wheelRaf); wheelRaf = 0;
      sc.classList.add('dragging');
    });
    addEventListener('pointermove', e => {
      if (!isDown) return;
      const dx = e.clientX - lastX;
      const now = performance.now();
      const dt = Math.max(8, now - lastT);
      moved += Math.abs(dx);
      sc.scrollLeft -= dx * 1.25;
      vel = (-dx * 1.25) / (dt / 16);
      lastX = e.clientX; lastT = now;
      syncLaser();
    });
    addEventListener('pointerup', () => {
      if (!isDown) return;
      isDown = false; sc.classList.remove('dragging');
      if (Math.abs(vel) > 0.6 && !momRaf) momRaf = requestAnimationFrame(momentumTick);
    });
    sc.addEventListener('click', e => {
      if (moved > 8) { e.preventDefault(); e.stopPropagation(); moved = 0; return; }
      const img = e.target.closest('.mgal-item img');
      if (img) window.openPkLightbox(img.src, img.alt);
    }, true);
    sc.addEventListener('scroll', syncLaser, { passive: true });
    addEventListener('resize', syncLaser);
    setTimeout(syncLaser, 80);
  });
};

window.openPkLightbox = function (src, cap) {
  let lb = $('pk-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'pk-lightbox';
    lb.innerHTML = '<button class="lb-close" type="button" aria-label="Close">×</button><img alt=""><div class="lb-cap"></div>';
    lb.onclick = e => { if (e.target === lb || e.target.classList.contains('lb-close')) lb.classList.remove('open'); };
    document.body.appendChild(lb);
  }
  lb.querySelector('img').src = src;
  lb.querySelector('img').alt = cap || '';
  lb.querySelector('.lb-cap').textContent = cap || '';
  lb.classList.add('open');
};

// Auto-init galleries on load & after SPA updates
window.initGalleries();
(function () {
  const m = document.querySelector('main.wrap');
  if (m) new MutationObserver(() => window.initGalleries()).observe(m, { childList: true });
})();
