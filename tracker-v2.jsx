<!DOCTYPE html>

<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Super Bhai Bros Ultimate 🍄</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{background:#000;display:flex;align-items:center;justify-content:center;height:100vh;overflow:hidden;font-family:'Courier New',monospace}
#wrap{position:relative;width:600px;height:500px}
canvas{display:block;width:600px;height:500px;image-rendering:pixelated}

/* UI OVERLAYS */
.screen{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,0.92)}
.screen.show{display:flex}

/* MAIN MENU */
#mainMenu{background:linear-gradient(180deg,#1a0a2e 0%,#0a0a1a 100%)}
.game-title{font-size:42px;font-weight:900;background:linear-gradient(135deg,#ff6b35,#ffd166,#ff6b35);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;text-align:center;letter-spacing:4px;text-shadow:none;animation:titlePulse 2s infinite}
@keyframes titlePulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.3)}}
.subtitle{color:#aaa;font-size:12px;letter-spacing:3px;margin-bottom:32px;text-transform:uppercase}
.menu-btn{width:220px;padding:12px 0;margin:6px 0;font-size:14px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;border:2px solid;border-radius:4px;cursor:pointer;font-family:‘Courier New’,monospace;transition:all 0.15s;background:transparent}
.menu-btn:hover,.menu-btn:active{transform:scale(1.05)}
.btn-play{color:#06d6a0;border-color:#06d6a0}
.btn-play:hover{background:#06d6a020}
.btn-char{color:#ffd166;border-color:#ffd166}
.btn-char:hover{background:#ffd16620}
.btn-settings{color:#4cc9f0;border-color:#4cc9f0}
.btn-settings:hover{background:#4cc9f020}
.coins-display{position:absolute;top:12px;right:16px;color:#ffd166;font-size:14px;font-weight:bold}

/* PAUSE MENU */
#pauseMenu{background:rgba(0,0,0,0.88)}
.pause-title{color:#ffd166;font-size:32px;font-weight:900;letter-spacing:4px;margin-bottom:24px}

/* CHARACTER SELECT */
#charSelect{background:linear-gradient(180deg,#1a0a2e,#000)}
.char-grid{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;margin:16px 0}
.char-card{width:100px;padding:12px 8px;border:2px solid #333;border-radius:8px;cursor:pointer;text-align:center;transition:all 0.2s;background:#111}
.char-card.selected{border-color:#ffd166;background:#1a1500}
.char-card:hover{border-color:#666;transform:translateY(-2px)}
.char-name{font-size:11px;color:#ccc;margin-top:6px;letter-spacing:1px}
.char-cost{font-size:10px;color:#ffd166;margin-top:2px}
.char-owned{font-size:10px;color:#06d6a0;margin-top:2px}
.char-locked{font-size:10px;color:#ef476f;margin-top:2px}

/* SETTINGS */
#settingsMenu{background:linear-gradient(180deg,#0a0a1e,#000)}
.settings-title{color:#4cc9f0;font-size:28px;font-weight:900;letter-spacing:3px;margin-bottom:20px}
.settings-tabs{display:flex;gap:8px;margin-bottom:20px}
.stab{padding:8px 18px;border:1px solid #333;border-radius:4px;cursor:pointer;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#888;font-family:‘Courier New’,monospace;transition:all 0.15s}
.stab.on{border-color:#4cc9f0;color:#4cc9f0;background:#0a1a2e}
.setting-row{display:flex;align-items:center;justify-content:space-between;width:380px;padding:10px 0;border-bottom:1px solid #1a1a2e}
.setting-label{color:#ccc;font-size:12px;letter-spacing:1px}
.toggle{width:44px;height:22px;background:#333;border-radius:11px;cursor:pointer;position:relative;transition:background 0.2s}
.toggle.on{background:#06d6a0}
.toggle::after{content:’’;position:absolute;width:18px;height:18px;background:white;border-radius:50%;top:2px;left:2px;transition:left 0.2s}
.toggle.on::after{left:24px}
.slider-wrap{display:flex;align-items:center;gap:8px}
.slider{width:120px;accent-color:#4cc9f0}
.setting-panel{display:none}
.setting-panel.on{display:flex;flex-direction:column;align-items:center}
.key-row{display:flex;align-items:center;justify-content:space-between;width:380px;padding:8px 0;border-bottom:1px solid #1a1a1a}
.key-label{color:#ccc;font-size:12px}
.key-btn{padding:4px 12px;border:1px solid #4cc9f0;border-radius:4px;color:#4cc9f0;font-size:12px;cursor:pointer;font-family:‘Courier New’,monospace;min-width:60px;text-align:center}
.key-btn.listening{border-color:#ffd166;color:#ffd166;animation:blink 0.5s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}

/* HUD */
#hud{position:absolute;top:0;left:0;right:0;height:36px;background:rgba(0,0,0,0.7);display:none;align-items:center;justify-content:space-between;padding:0 12px;font-size:12px;font-weight:bold;letter-spacing:1px}
#hud.show{display:flex}
.hud-item{color:white;display:flex;align-items:center;gap:4px}

/* MOBILE CONTROLS */
#mobileCtrl{position:absolute;bottom:0;left:0;right:0;height:90px;display:none;align-items:center;justify-content:space-between;padding:0 12px;pointer-events:none}
#mobileCtrl.show{display:flex}
.dpad{display:flex;gap:6px;pointer-events:all}
.ctrl-btn{width:50px;height:50px;border-radius:10px;background:rgba(255,255,255,0.15);border:2px solid rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer;user-select:none;-webkit-user-select:none}
.ctrl-btn:active{background:rgba(255,255,255,0.3)}
.action-btns{display:flex;gap:8px;pointer-events:all}
.jump-btn{width:60px;height:60px;border-radius:50%;background:rgba(229,37,33,0.6);border:3px solid rgba(229,37,33,0.9);font-size:14px;font-weight:bold;color:white;display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none}
.pause-btn-mobile{width:40px;height:40px;border-radius:8px;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);font-size:16px;display:flex;align-items:center;justify-content:center;cursor:pointer;pointer-events:all}

/* BACK BTN */
.back-btn{position:absolute;top:12px;left:16px;color:#888;font-size:12px;cursor:pointer;letter-spacing:1px;border:1px solid #333;padding:4px 10px;border-radius:4px}
.back-btn:hover{color:#ccc;border-color:#666}

/* SHOP NOTIFICATION */
.notif{position:absolute;top:44px;left:50%;transform:translateX(-50%);background:#06d6a0;color:#000;padding:4px 14px;border-radius:20px;font-size:11px;font-weight:bold;display:none;letter-spacing:1px}
.notif.show{display:block;animation:fadeNotif 2s forwards}
@keyframes fadeNotif{0%{opacity:1}70%{opacity:1}100%{opacity:0}}
</style>

</head>
<body>
<div id="wrap">
  <canvas id="c" width="600" height="500"></canvas>

  <!-- HUD -->

  <div id="hud">
    <div class="hud-item">❤️ <span id="hLives">3</span></div>
    <div class="hud-item">🪙 <span id="hCoins">0</span></div>
    <div class="hud-item">⭐ <span id="hScore">0</span></div>
    <div class="hud-item" style="cursor:pointer" onclick="pauseGame()">⏸ PAUSE</div>
  </div>

  <!-- MOBILE CONTROLS -->

  <div id="mobileCtrl">
    <div style="display:flex;flex-direction:column;gap:4px;align-items:center">
      <div class="dpad">
        <div class="ctrl-btn" id="btnL">◀</div>
        <div class="ctrl-btn" id="btnR">▶</div>
      </div>
    </div>
    <div class="pause-btn-mobile" onclick="pauseGame()">⏸</div>
    <div class="action-btns">
      <div class="jump-btn" id="btnJ">JUMP</div>
    </div>
  </div>

  <!-- NOTIFICATION -->

  <div class="notif" id="notif"></div>

  <!-- MAIN MENU -->

  <div class="screen show" id="mainMenu">
    <div class="coins-display">🪙 <span id="totalCoins">0</span></div>
    <div class="game-title">SUPER BHAI<br>BROS ★</div>
    <div class="subtitle">Ultimate Edition</div>
    <button class="menu-btn btn-play" onclick="startGame()">▶ PLAY</button>
    <button class="menu-btn btn-char" onclick="showScreen('charSelect')">👤 CHARACTER</button>
    <button class="menu-btn btn-settings" onclick="showScreen('settingsMenu');showSettingTab('graphics')">⚙ SETTINGS</button>
  </div>

  <!-- PAUSE MENU -->

  <div class="screen" id="pauseMenu">
    <div class="pause-title">⏸ PAUSED</div>
    <button class="menu-btn btn-play" onclick="resumeGame()">▶ RESUME</button>
    <button class="menu-btn btn-settings" onclick="showScreen('settingsMenu');showSettingTab('graphics')">⚙ SETTINGS</button>
    <button class="menu-btn" style="color:#ef476f;border-color:#ef476f" onclick="quitToMenu()">✕ QUIT</button>
  </div>

  <!-- CHARACTER SELECT -->

  <div class="screen" id="charSelect">
    <div class="back-btn" onclick="showScreen('mainMenu')">← BACK</div>
    <div style="color:#ffd166;font-size:24px;font-weight:900;letter-spacing:3px;margin-bottom:4px">CHARACTER SELECT</div>
    <div style="color:#888;font-size:11px;margin-bottom:16px">BUY WITH COINS • CHOOSE YOUR HERO</div>
    <div class="char-grid" id="charGrid"></div>
    <div style="color:#aaa;font-size:11px;margin-top:8px">🪙 Total Coins: <span id="shopCoins">0</span></div>
  </div>

  <!-- SETTINGS -->

  <div class="screen" id="settingsMenu">
    <div class="back-btn" onclick="goBackFromSettings()">← BACK</div>
    <div class="settings-title">⚙ SETTINGS</div>
    <div class="settings-tabs">
      <div class="stab on" id="tab-graphics" onclick="showSettingTab('graphics')">🎨 GRAPHICS</div>
      <div class="stab" id="tab-audio" onclick="showSettingTab('audio')">🔊 AUDIO</div>
      <div class="stab" id="tab-controls" onclick="showSettingTab('controls')">🎮 CONTROLS</div>
    </div>

```
<!-- GRAPHICS -->
<div class="setting-panel on" id="panel-graphics">
  <div class="setting-row">
    <span class="setting-label">BACKGROUND EFFECTS</span>
    <div class="toggle on" id="tog-bg" onclick="toggleSetting('bg')"></div>
  </div>
  <div class="setting-row">
    <span class="setting-label">PARTICLE EFFECTS</span>
    <div class="toggle on" id="tog-particles" onclick="toggleSetting('particles')"></div>
  </div>
  <div class="setting-row">
    <span class="setting-label">SHADOWS</span>
    <div class="toggle on" id="tog-shadows" onclick="toggleSetting('shadows')"></div>
  </div>
  <div class="setting-row">
    <span class="setting-label">SCREEN SHAKE</span>
    <div class="toggle on" id="tog-shake" onclick="toggleSetting('shake')"></div>
  </div>
  <div class="setting-row">
    <span class="setting-label">QUALITY</span>
    <div class="slider-wrap">
      <span style="color:#888;font-size:11px">LOW</span>
      <input type="range" class="slider" id="qualitySlider" min="1" max="3" value="3" oninput="updateQuality(this.value)">
      <span style="color:#888;font-size:11px">HIGH</span>
    </div>
  </div>
</div>

<!-- AUDIO -->
<div class="setting-panel" id="panel-audio">
  <div class="setting-row">
    <span class="setting-label">SOUND EFFECTS</span>
    <div class="toggle on" id="tog-sfx" onclick="toggleSetting('sfx')"></div>
  </div>
  <div class="setting-row">
    <span class="setting-label">MUSIC</span>
    <div class="toggle" id="tog-music" onclick="toggleSetting('music')"></div>
  </div>
  <div class="setting-row">
    <span class="setting-label">MASTER VOLUME</span>
    <div class="slider-wrap">
      <span style="color:#888;font-size:11px">0</span>
      <input type="range" class="slider" id="volSlider" min="0" max="100" value="70">
      <span style="color:#888;font-size:11px">100</span>
    </div>
  </div>
</div>

<!-- CONTROLS -->
<div class="setting-panel" id="panel-controls">
  <div style="color:#888;font-size:11px;margin-bottom:12px;letter-spacing:1px">CLICK A KEY BUTTON THEN PRESS NEW KEY</div>
  <div id="keyBindings"></div>
  <button class="menu-btn btn-settings" style="margin-top:16px;width:200px;font-size:12px" onclick="resetKeys()">↺ RESET DEFAULTS</button>
</div>
```

  </div>
</div>

<script>
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const W = 600, H = 500;
const GAME_H = 410; // gameplay area (below HUD)

// ===== SAVE DATA =====
let save = JSON.parse(localStorage.getItem('sbbs') || '{"totalCoins":0,"owned":["bhai"],"selected":"bhai"}');
function saveGame() { localStorage.setItem('sbbs', JSON.stringify(save)); }

// ===== SETTINGS =====
let settings = JSON.parse(localStorage.getItem('sbbs_settings') || '{"bg":true,"particles":true,"shadows":true,"shake":true,"sfx":true,"music":false,"quality":3}');
let keyMap = JSON.parse(localStorage.getItem('sbbs_keys') || '{"left":"ArrowLeft","right":"ArrowRight","jump":"Space","pause":"Escape"}');
function saveSettings() { localStorage.setItem('sbbs_settings', JSON.stringify(settings)); localStorage.setItem('sbbs_keys', JSON.stringify(keyMap)); }

function toggleSetting(key) {
  settings[key] = !settings[key];
  document.getElementById('tog-'+key).classList.toggle('on', settings[key]);
  saveSettings();
}
function updateQuality(v) { settings.quality = parseInt(v); saveSettings(); }

// Key bindings UI
const KEY_NAMES = { left:'MOVE LEFT', right:'MOVE RIGHT', jump:'JUMP', pause:'PAUSE' };
let listeningFor = null;

function buildKeyBindings() {
  const el = document.getElementById('keyBindings');
  el.innerHTML = Object.keys(KEY_NAMES).map(k => `
    <div class="key-row">
      <span class="key-label">${KEY_NAMES[k]}</span>
      <div class="key-btn ${listeningFor===k?'listening':''}" id="kb_${k}" onclick="listenKey('${k}')">${keyMap[k].replace('Arrow','').replace('Key','').replace('Space','SPACE')}</div>
    </div>`).join('');
}

function listenKey(action) {
  listeningFor = action;
  buildKeyBindings();
}

document.addEventListener('keydown', e => {
  if (listeningFor) {
    keyMap[listeningFor] = e.code;
    listeningFor = null;
    saveSettings();
    buildKeyBindings();
    return;
  }
  keys[e.code] = true;
  if (e.code === keyMap.pause && gameState === 'playing') pauseGame();
  e.preventDefault();
});
document.addEventListener('keyup', e => { keys[e.code] = false; });

function resetKeys() {
  keyMap = { left:'ArrowLeft', right:'ArrowRight', jump:'Space', pause:'Escape' };
  saveSettings();
  buildKeyBindings();
}

function showSettingTab(tab) {
  document.querySelectorAll('.stab').forEach(t => t.classList.remove('on'));
  document.querySelectorAll('.setting-panel').forEach(p => p.classList.remove('on'));
  document.getElementById('tab-'+tab).classList.add('on');
  document.getElementById('panel-'+tab).classList.add('on');
  if (tab === 'controls') buildKeyBindings();
}

// ===== CHARACTERS =====
const CHARACTERS = [
  { id:'bhai',    name:'BHAI',     cost:0,    color:'#e52521', hat:'#e52521', skin:'#fdbcb4', shirt:'#e52521', pants:'#003cff' },
  { id:'ninja',   name:'NINJA',    cost:150,  color:'#111',    hat:'#111',    skin:'#fdbcb4', shirt:'#111',    pants:'#111' },
  { id:'gold',    name:'GOLDEN',   cost:300,  color:'#ffd700', hat:'#ffd700', skin:'#ffe4b5', shirt:'#ffd700', pants:'#b8860b' },
  { id:'fire',    name:'FIRE',     cost:200,  color:'#ff4500', hat:'#ff4500', skin:'#fdbcb4', shirt:'#ff6b35', pants:'#8b0000' },
  { id:'ice',     name:'ICE',      cost:250,  color:'#4cc9f0', hat:'#4cc9f0', skin:'#e0f0ff', shirt:'#4cc9f0', pants:'#0077b6' },
  { id:'galaxy',  name:'GALAXY',   cost:500,  color:'#c77dff', hat:'#c77dff', skin:'#e8d5ff', shirt:'#c77dff', pants:'#5a0080' },
];

function buildCharGrid() {
  document.getElementById('shopCoins').textContent = save.totalCoins;
  document.getElementById('totalCoins').textContent = save.totalCoins;
  const grid = document.getElementById('charGrid');
  grid.innerHTML = CHARACTERS.map(c => {
    const owned = save.owned.includes(c.id);
    const selected = save.selected === c.id;
    return `<div class="char-card ${selected?'selected':''}" onclick="selectChar('${c.id}')">
      <canvas width="60" height="60" id="prev_${c.id}"></canvas>
      <div class="char-name">${c.name}</div>
      ${owned ? `<div class="${selected?'char-owned':'char-cost'}">${selected?'✓ ACTIVE':'OWNED'}</div>` :
                `<div class="char-cost">🪙 ${c.cost}</div><div class="char-locked">${save.totalCoins>=c.cost?'TAP BUY':'LOCKED'}</div>`}
    </div>`;
  }).join('');
  // Draw previews
  CHARACTERS.forEach(c => {
    const pc = document.getElementById('prev_'+c.id);
    if (pc) drawCharPreview(pc.getContext('2d'), c);
  });
}

function drawCharPreview(pctx, c) {
  pctx.clearRect(0,0,60,60);
  pctx.save();
  pctx.translate(16, 4);
  // Hat
  pctx.fillStyle = c.hat;
  pctx.fillRect(2,0,24,8);
  pctx.fillRect(0,5,28,5);
  // Face
  pctx.fillStyle = c.skin;
  pctx.fillRect(4,10,20,10);
  // Eyes
  pctx.fillStyle='#000';
  pctx.fillRect(7,12,4,4);
  pctx.fillRect(17,12,4,4);
  // Mustache
  pctx.fillStyle='#4a2000';
  pctx.fillRect(6,18,16,3);
  // Body
  pctx.fillStyle = c.shirt;
  pctx.fillRect(2,21,24,12);
  // Pants
  pctx.fillStyle = c.pants;
  pctx.fillRect(2,33,10,10);
  pctx.fillRect(16,33,10,10);
  pctx.restore();
}

function selectChar(id) {
  const c = CHARACTERS.find(x=>x.id===id);
  if (!c) return;
  if (save.owned.includes(id)) {
    save.selected = id;
    saveGame();
    showNotif('✓ ' + c.name + ' SELECTED!');
    buildCharGrid();
  } else if (save.totalCoins >= c.cost) {
    save.totalCoins -= c.cost;
    save.owned.push(id);
    save.selected = id;
    saveGame();
    showNotif('🎉 ' + c.name + ' UNLOCKED!');
    buildCharGrid();
  } else {
    showNotif('❌ NOT ENOUGH COINS!');
  }
}

function showNotif(msg) {
  const n = document.getElementById('notif');
  n.textContent = msg;
  n.className = 'notif show';
  setTimeout(() => n.className = 'notif', 2100);
}

// ===== SCREENS =====
let prevScreen = 'mainMenu';
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('show'));
  document.getElementById(id).classList.add('show');
  if (id === 'charSelect') buildCharGrid();
  if (id === 'mainMenu') { document.getElementById('totalCoins').textContent = save.totalCoins; }
}

function goBackFromSettings() {
  showScreen(gameState === 'paused' ? 'pauseMenu' : 'mainMenu');
}

// ===== GAME STATE =====
let gameState = 'menu'; // menu, playing, paused, over, won
let keys = {};

// ===== PARTICLES =====
let particles = [];
function spawnParticles(x, y, color, n=8) {
  if (!settings.particles) return;
  for(let i=0;i<n;i++) {
    particles.push({
      x, y, vx: (Math.random()-0.5)*5, vy: -(Math.random()*4+2),
      life: 40, maxLife: 40, color, size: Math.random()*6+3
    });
  }
}
function updateParticles() {
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.2;
    p.life--;
    ctx.globalAlpha = p.life / p.maxLife;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - cameraX, p.y, p.size, p.size);
  });
  ctx.globalAlpha = 1;
}

// ===== SCREEN SHAKE =====
let shakeAmount = 0;
function doShake(amount) { if (settings.shake) shakeAmount = amount; }

// ===== SOUND =====
let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playSound(freq, duration, type='square', vol=0.3) {
  if (!settings.sfx) return;
  try {
    const ac = getAudio();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain); gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq*0.5, ac.currentTime+duration);
    gain.gain.setValueAtTime(vol * (document.getElementById('volSlider').value/100), ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+duration);
    osc.start(); osc.stop(ac.currentTime+duration);
  } catch(e){}
}
function playCoin() { playSound(800, 0.1); setTimeout(()=>playSound(1200,0.1),80); }
function playJump() { playSound(400, 0.15, 'sine'); }
function playHurt() { playSound(150, 0.3, 'sawtooth'); doShake(8); }
function playKill() { playSound(600,0.1); setTimeout(()=>playSound(900,0.15),100); }

// ===== WORLD =====
const WORLD_W = 3200;
const GRAVITY = 0.55;
const JUMP = -13;
const SPEED = 3.8;
let cameraX = 0;
let score = 0, lives = 3, coinCount = 0;
let frameCount = 0;

const platforms = [
  {x:0,y:380,w:420,h:40,type:'ground'},
  {x:470,y:380,w:350,h:40,type:'ground'},
  {x:870,y:380,w:500,h:40,type:'ground'},
  {x:1440,y:380,w:450,h:40,type:'ground'},
  {x:1960,y:380,w:600,h:40,type:'ground'},
  {x:2620,y:380,w:580,h:40,type:'ground'},
  {x:200,y:300,w:90,h:16,type:'brick'},
  {x:330,y:260,w:90,h:16,type:'question'},
  {x:500,y:290,w:110,h:16,type:'brick'},
  {x:660,y:250,w:90,h:16,type:'question'},
  {x:760,y:300,w:90,h:16,type:'brick'},
  {x:950,y:280,w:130,h:16,type:'brick'},
  {x:1100,y:240,w:90,h:16,type:'question'},
  {x:1200,y:300,w:110,h:16,type:'brick'},
  {x:1350,y:260,w:90,h:16,type:'brick'},
  {x:1500,y:280,w:130,h:16,type:'brick'},
  {x:1650,y:240,w:90,h:16,type:'question'},
  {x:1800,y:300,w:90,h:16,type:'brick'},
  {x:2000,y:260,w:110,h:16,type:'brick'},
  {x:2150,y:220,w:90,h:16,type:'question'},
  {x:2260,y:280,w:90,h:16,type:'brick'},
  {x:2400,y:250,w:110,h:16,type:'brick'},
  {x:2650,y:280,w:90,h:16,type:'brick'},
  {x:2800,y:240,w:90,h:16,type:'question'},
  {x:2920,y:300,w:90,h:16,type:'brick'},
];

let coins2 = [];
const COIN_SPOTS = [
  210,240,260,340,360,510,535,665,770,960,985,1010,1110,1210,1235,
  1360,1510,1535,1660,1810,2010,2035,2160,2270,2410,2660,2810,2930
];
COIN_SPOTS.forEach(cx => {
  const p = platforms.find(pl => pl.x <= cx && cx <= pl.x+pl.w && pl.type !== 'ground');
  coins2.push({x: cx, y: p ? p.y - 20 : 200, r:8, collected:false, anim: Math.random()*6});
});

let enemies2 = [];
const ENEMY_SPOTS = [350,550,750,1000,1250,1550,1750,2050,2300,2700,2900];
ENEMY_SPOTS.forEach(ex => {
  enemies2.push({x:ex, y:358, w:30, h:22, vx:-1.5+(Math.random()-0.5)*0.5, alive:true, deadTimer:0});
});

const flag2 = {x:3050, y:180, w:20, h:200};

// Player
const player = {
  x:60, y:340, w:28, h:46, vx:0, vy:0,
  onGround:false, dir:1, invincible:0, dead:false
};

function resetLevel() {
  player.x=60; player.y=340; player.vx=0; player.vy=0;
  player.onGround=false; player.dead=false; player.invincible=0;
  cameraX=0; particles=[];
  enemies2.forEach(e => {
    e.alive = true; e.deadTimer = 0;
    e.x = ENEMY_SPOTS[enemies2.indexOf(e)];
  });
  coins2.forEach(c => c.collected = false);
  score = 0; coinCount = 0;
}

function rectHit(ax,ay,aw,ah,bx,by,bw,bh) {
  return ax<bx+bw && ax+aw>bx && ay<by+bh && ay+ah>by;
}

function updateGame() {
  if (gameState !== 'playing') return;
  frameCount++;

  const left = keys[keyMap.left];
  const right = keys[keyMap.right];
  const jump = keys[keyMap.jump];

  if (left) { player.vx = -SPEED; player.dir = -1; }
  else if (right) { player.vx = SPEED; player.dir = 1; }
  else player.vx *= 0.75;

  if (jump && player.onGround) {
    player.vy = JUMP;
    player.onGround = false;
    playJump();
  }

  player.vy += GRAVITY;
  player.x += player.vx;
  player.y += player.vy;

  // Adjust y offset for HUD
  const YOFF = 36;

  player.onGround = false;
  platforms.forEach(p => {
    if (rectHit(player.x, player.y, player.w, player.h, p.x, p.y+YOFF, p.w, p.h)) {
      if (player.vy > 0 && player.y + player.h - player.vy <= p.y+YOFF+6) {
        player.y = p.y+YOFF - player.h;
        player.vy = 0; player.onGround = true;
      } else if (player.vy < 0 && player.y - player.vy >= p.y+YOFF+p.h-6) {
        player.y = p.y+YOFF+p.h; player.vy = 3;
      } else if (player.vx > 0) { player.x = p.x - player.w; player.vx=0; }
      else if (player.vx < 0) { player.x = p.x+p.w; player.vx=0; }
    }
  });

  if (player.x < 0) player.x = 0;
  if (player.x > WORLD_W - player.w) player.x = WORLD_W - player.w;

  // Fall off
  if (player.y > H + 60) {
    lives--;
    playHurt();
    if (lives <= 0) { gameState = 'over'; return; }
    player.x=60; player.y=340; player.vx=0; player.vy=0; cameraX=0;
    player.invincible=80;
  }

  cameraX = Math.max(0, Math.min(WORLD_W-W, player.x - W/3));

  // Coins
  coins2.forEach(c => {
    if (!c.collected && rectHit(player.x,player.y,player.w,player.h,c.x-c.r,c.y-c.r,c.r*2,c.r*2)) {
      c.collected=true; coinCount++; score+=100;
      save.totalCoins++; saveGame();
      spawnParticles(c.x, c.y, '#ffd700', 6);
      playCoin();
    }
  });

  // Enemies
  if (player.invincible > 0) player.invincible--;
  enemies2.forEach(e => {
    if (!e.alive) { if(e.deadTimer>0) e.deadTimer--; return; }
    e.x += e.vx;
    const YOFF2 = 36;
    platforms.forEach(p => {
      if (rectHit(e.x,e.y,e.w,e.h,p.x,p.y+YOFF2,p.w,p.h)) {
        e.vx *= -1; e.x += e.vx*3;
      }
    });
    if (e.x < 0 || e.x > WORLD_W) e.vx *= -1;

    if (player.invincible===0 && rectHit(player.x,player.y,player.w,player.h,e.x,e.y,e.w,e.h)) {
      if (player.vy>0 && player.y+player.h < e.y+e.h*0.5) {
        e.alive=false; e.deadTimer=20;
        player.vy=-9; score+=200;
        spawnParticles(e.x+e.w/2, e.y, '#ef476f', 10);
        playKill();
      } else {
        lives--; player.invincible=90;
        spawnParticles(player.x+player.w/2, player.y, '#ef476f', 8);
        playHurt();
        if(lives<=0) gameState='over';
      }
    }
  });

  // Flag
  if (rectHit(player.x,player.y,player.w,player.h,flag2.x,flag2.y+36,flag2.w,flag2.h)) {
    score += 5000; save.totalCoins += 20; saveGame();
    gameState='won';
  }

  // Screen shake
  if (shakeAmount > 0) shakeAmount *= 0.8;

  // Update HUD
  document.getElementById('hLives').textContent = lives;
  document.getElementById('hCoins').textContent = coinCount;
  document.getElementById('hScore').textContent = score;
}

// ===== DRAW =====
function drawBg() {
  const q = settings.quality;
  // Sky gradient
  if (settings.bg && q >= 2) {
    const grad = ctx.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,'#1a1a4e');
    grad.addColorStop(1,'#4466cc');
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = '#3355aa';
  }
  ctx.fillRect(0,36,W,H-36);

  // Stars (quality >= 2)
  if (settings.bg && q >= 2) {
    for(let i=0;i<40;i++) {
      const sx = ((i*137 - cameraX*0.1) % W + W) % W;
      const sy = 40 + (i*73) % 150;
      ctx.fillStyle = `rgba(255,255,255,${0.3+Math.sin(frameCount*0.05+i)*0.3})`;
      ctx.fillRect(sx, sy, 2, 2);
    }
  }

  // Clouds
  if (settings.bg) {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    [[100,70],[350,50],[600,80],[850,55],[1100,75]].forEach(([cx,cy],i)=>{
      const ox = ((cx - cameraX*0.3) % (W+200) + W+200) % (W+200) - 100;
      const pulse = q>=3 ? 1+Math.sin(frameCount*0.02+i)*0.02 : 1;
      ctx.save(); ctx.scale(pulse,1);
      ctx.beginPath();
      ctx.arc(ox/pulse,cy,28,0,Math.PI*2);
      ctx.arc((ox+32)/pulse,cy-10,20,0,Math.PI*2);
      ctx.arc((ox+55)/pulse,cy,24,0,Math.PI*2);
      ctx.fill(); ctx.restore();
    });
  }

  // Ground hills
  if (settings.bg) {
    ctx.fillStyle = '#225500';
    [[120,380],[380,380],[640,380],[900,380]].forEach(([hx,hy])=>{
      const ox = ((hx - cameraX*0.6)%(W+300)+W+300)%(W+300)-150;
      ctx.beginPath();
      ctx.arc(ox,hy,65,Math.PI,Math.PI*2);
      ctx.fill();
    });
  }
}

function drawPlatforms() {
  const YOFF = 36;
  platforms.forEach(p => {
    const sx = p.x - cameraX;
    if (sx+p.w<0 || sx>W) return;
    const py = p.y + YOFF;

    if (p.type==='ground') {
      if (settings.shadows && settings.quality>=2) {
        ctx.fillStyle='rgba(0,0,0,0.2)';
        ctx.fillRect(sx+4,py+4,p.w,p.h);
      }
      ctx.fillStyle='#228800';
      ctx.fillRect(sx,py,p.w,10);
      ctx.fillStyle='#aa4400';
      ctx.fillRect(sx,py+10,p.w,p.h-10);
      if (settings.quality>=2) {
        ctx.strokeStyle='#883300'; ctx.lineWidth=1;
        for(let i=0;i<p.w;i+=20){
          ctx.beginPath(); ctx.moveTo(sx+i,py+10); ctx.lineTo(sx+i,py+p.h); ctx.stroke();
        }
        ctx.beginPath(); ctx.moveTo(sx,py+22); ctx.lineTo(sx+p.w,py+22); ctx.stroke();
      }
    } else if (p.type==='brick') {
      if (settings.shadows && settings.quality>=2) {
        ctx.fillStyle='rgba(0,0,0,0.2)';
        ctx.fillRect(sx+3,py+3,p.w,p.h);
      }
      ctx.fillStyle='#bb4400';
      ctx.fillRect(sx,py,p.w,p.h);
      ctx.strokeStyle='#883300'; ctx.lineWidth=1.5;
      for(let i=0;i<p.w;i+=16){
        ctx.strokeRect(sx+i,py,16,p.h/2);
        ctx.strokeRect(sx+i+8,py+p.h/2,16,p.h/2);
      }
    } else if (p.type==='question') {
      const bob = settings.quality>=2 ? Math.sin(frameCount*0.1)*1.5 : 0;
      if (settings.shadows && settings.quality>=2) {
        ctx.fillStyle='rgba(0,0,0,0.2)';
        ctx.fillRect(sx+3,py+3+bob,p.w,p.h);
      }
      const grad = settings.quality>=2 ? ctx.createLinearGradient(sx,py,sx,py+p.h) : null;
      if (grad) { grad.addColorStop(0,'#ffcc00'); grad.addColorStop(1,'#dd8800'); ctx.fillStyle=grad; }
      else ctx.fillStyle='#ffaa00';
      ctx.fillRect(sx,py+bob,p.w,p.h);
      ctx.strokeStyle='#aa6600'; ctx.lineWidth=2;
      ctx.strokeRect(sx+2,py+2+bob,p.w-4,p.h-4);
      ctx.fillStyle='white'; ctx.font='bold 12px Courier New'; ctx.textAlign='center';
      ctx.fillText('?',sx+p.w/2,py+p.h-3+bob);
    }
  });
}

function drawCoins() {
  const YOFF=36;
  coins2.forEach(c => {
    if (c.collected) return;
    const sx = c.x - cameraX;
    if (sx<-20||sx>W+20) return;
    c.anim += 0.08;
    const bob = Math.sin(c.anim)*3;
    const glow = settings.quality>=2;
    if (glow) {
      ctx.shadowBlur=10; ctx.shadowColor='#ffd700';
    }
    ctx.fillStyle='#ffd700';
    ctx.beginPath();
    ctx.arc(sx,c.y+YOFF+bob,c.r,0,Math.PI*2);
    ctx.fill();
    ctx.shadowBlur=0;
    if (settings.quality>=2) {
      ctx.fillStyle='rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.arc(sx-2,c.y+YOFF+bob-2,c.r*0.4,0,Math.PI*2);
      ctx.fill();
    }
  });
}

function drawEnemies() {
  const YOFF=36;
  enemies2.forEach(e => {
    if (!e.alive) {
      if (e.deadTimer>0) {
        const sx=e.x-cameraX;
        ctx.fillStyle='#8b4513';
        ctx.fillRect(sx,e.y+YOFF+e.h-6,e.w,6);
      }
      return;
    }
    const sx=e.x-cameraX;
    if (sx<-40||sx>W+40) return;
    const py=e.y+YOFF;

    // Shadow
    if (settings.shadows && settings.quality>=2) {
      ctx.fillStyle='rgba(0,0,0,0.2)';
      ctx.fillRect(sx+3,py+3,e.w,e.h);
    }

    // Body
    const bodyGrad = settings.quality>=3 ? ctx.createLinearGradient(sx,py,sx+e.w,py+e.h) : null;
    if (bodyGrad) { bodyGrad.addColorStop(0,'#c4691a'); bodyGrad.addColorStop(1,'#7a3500'); ctx.fillStyle=bodyGrad; }
    else ctx.fillStyle='#8b4513';
    ctx.fillRect(sx,py,e.w,e.h);

    // Head
    ctx.fillStyle='#aa5500';
    ctx.fillRect(sx+2,py+2,e.w-4,e.h*0.55);
    // Eyes
    ctx.fillStyle='white';
    ctx.fillRect(sx+4,py+4,7,7);
    ctx.fillRect(sx+e.w-11,py+4,7,7);
    ctx.fillStyle='#000';
    ctx.fillRect(sx+6,py+6,4,4);
    ctx.fillRect(sx+e.w-9,py+6,4,4);
    // Angry brows
    ctx.strokeStyle='#000'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(sx+3,py+3); ctx.lineTo(sx+12,py+7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx+e.w-3,py+3); ctx.lineTo(sx+e.w-12,py+7); ctx.stroke();
    // Feet anim
    const fleg = Math.floor(frameCount/8)%2;
    ctx.fillStyle='#4a2000';
    ctx.fillRect(sx+(fleg?1:e.w-9),py+e.h-5,8,5);
    ctx.fillRect(sx+(fleg?e.w-9:1),py+e.h-3,8,3);
  });
}

function drawPlayer() {
  if (player.dead) return;
  if (player.invincible>0 && Math.floor(player.invincible/5)%2===0) return;

  const char = CHARACTERS.find(c=>c.id===save.selected) || CHARACTERS[0];
  const sx = player.x - cameraX;
  const py = player.y;
  const flip = player.dir===-1;
  const moving = Math.abs(player.vx)>0.5;

  ctx.save();
  if (flip) { ctx.translate(sx+player.w,py); ctx.scale(-1,1); ctx.translate(-player.w,0); }
  else { ctx.translate(sx,py); }

  const q = settings.quality;

  // Shadow
  if (settings.shadows && q>=2) {
    ctx.fillStyle='rgba(0,0,0,0.15)';
    ctx.fillRect(2,player.h-2,player.w-4,6);
  }

  // Hat
  if (q>=2) {
    const hg = ctx.createLinearGradient(0,0,player.w,8);
    hg.addColorStop(0,char.hat); hg.addColorStop(1,'#000');
    ctx.fillStyle=hg;
  } else ctx.fillStyle=char.hat;
  ctx.fillRect(2,0,player.w-4,8);
  ctx.fillRect(0,5,player.w,6);

  // Face
  ctx.fillStyle=char.skin;
  ctx.fillRect(4,11,player.w-8,12);

  // Eyes
  ctx.fillStyle='#000';
  ctx.fillRect(8,13,4,4);
  ctx.fillRect(17,13,4,4);
  if (q>=2) { ctx.fillStyle='white'; ctx.fillRect(8,13,2,2); ctx.fillRect(17,13,2,2); }

  // Mustache
  ctx.fillStyle='#4a2000';
  ctx.fillRect(6,20,16,3);

  // Body
  if (q>=3) {
    const bg = ctx.createLinearGradient(0,23,player.w,35);
    bg.addColorStop(0,char.shirt); bg.addColorStop(1,'#000');
    ctx.fillStyle=bg;
  } else ctx.fillStyle=char.shirt;
  ctx.fillRect(2,23,player.w-4,12);
  ctx.fillStyle=char.shirt;
  ctx.fillRect(0,23,5,9);
  ctx.fillRect(player.w-5,23,5,9);

  // Pants & legs
  ctx.fillStyle=char.pants;
  const lleg = Math.floor(frameCount/8)%2===0;
  if (player.onGround && moving) {
    ctx.fillRect(2,35,10,lleg?12:8);
    ctx.fillRect(14,35,10,lleg?8:12);
    ctx.fillStyle='#4a2000';
    ctx.fillRect(2,35+(lleg?12:8),10,5);
    ctx.fillRect(14,35+(lleg?8:12),10,5);
  } else {
    ctx.fillRect(2,35,10,12);
    ctx.fillRect(14,35,10,12);
    ctx.fillStyle='#4a2000';
    ctx.fillRect(2,47,10,5);
    ctx.fillRect(14,47,10,5);
  }

  // Galaxy effect
  if (char.id==='galaxy' && q>=2) {
    ctx.globalAlpha=0.3+Math.sin(frameCount*0.1)*0.2;
    ctx.fillStyle='#c77dff';
    ctx.beginPath();
    ctx.arc(player.w/2,player.h/2,player.w*0.7,0,Math.PI*2);
    ctx.fill();
    ctx.globalAlpha=1;
  }

  ctx.restore();
}

function drawFlag() {
  const sx = flag2.x - cameraX;
  if (sx<-40||sx>W+40) return;
  const YOFF=36;
  // Pole
  ctx.fillStyle='#999';
  ctx.fillRect(sx,flag2.y+YOFF,6,flag2.h);
  // Flag waving
  const wave = Math.sin(frameCount*0.1)*4;
  ctx.fillStyle='#00dd00';
  ctx.beginPath();
  ctx.moveTo(sx+6,flag2.y+YOFF);
  ctx.lineTo(sx+40+wave,flag2.y+YOFF+10);
  ctx.lineTo(sx+6,flag2.y+YOFF+22);
  ctx.fill();
  // Base
  ctx.fillStyle='#777';
  ctx.fillRect(sx-8,flag2.y+YOFF+flag2.h-8,24,8);
}

function drawGameOver() {
  ctx.fillStyle='rgba(0,0,0,0.75)';
  ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#ef476f';
  ctx.font='bold 44px Courier New';
  ctx.textAlign='center';
  ctx.fillText('GAME OVER 💀',W/2,H/2-30);
  ctx.fillStyle='white';
  ctx.font='16px Courier New';
  ctx.fillText('Score: '+score,W/2,H/2+10);
  ctx.fillText('Coins collected: '+coinCount,W/2,H/2+36);
  ctx.fillStyle='#ffd166';
  ctx.fillText('Tap / Press to return to menu',W/2,H/2+70);
}

function drawWin() {
  ctx.fillStyle='rgba(0,0,0,0.75)';
  ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#ffd166';
  ctx.font='bold 44px Courier New';
  ctx.textAlign='center';
  ctx.fillText('YOU WIN! 🎉',W/2,H/2-40);
  ctx.fillStyle='white';
  ctx.font='16px Courier New';
  ctx.fillText('Score: '+score,W/2,H/2+5);
  ctx.fillText('+20 bonus coins earned! 🪙',W/2,H/2+30);
  ctx.fillStyle='#06d6a0';
  ctx.fillText('Bhai champion ban gaya!',W/2,H/2+60);
  ctx.fillStyle='#4cc9f0';
  ctx.fillText('Tap / Press to return to menu',W/2,H/2+90);
}

// ===== LOOP =====
function loop() {
  ctx.save();
  if (shakeAmount > 0.5 && settings.shake) {
    ctx.translate(Math.random()*shakeAmount-shakeAmount/2, Math.random()*shakeAmount-shakeAmount/2);
    shakeAmount *= 0.8;
  }

  // Black bg
  ctx.fillStyle='#000';
  ctx.fillRect(0,0,W,H);

  if (gameState==='playing' || gameState==='paused') {
    drawBg();
    drawPlatforms();
    drawFlag();
    drawCoins();
    drawEnemies();
    drawPlayer();
    if (settings.particles) updateParticles();
  } else if (gameState==='over') {
    drawBg(); drawPlatforms(); drawFlag();
    drawGameOver();
  } else if (gameState==='won') {
    drawBg(); drawPlatforms(); drawFlag();
    drawWin();
  }

  ctx.restore();

  if (gameState==='playing') updateGame();
  requestAnimationFrame(loop);
}

// ===== CONTROLS =====
function startGame() {
  resetLevel(); lives=3;
  gameState='playing';
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('show'));
  document.getElementById('hud').classList.add('show');
  document.getElementById('mobileCtrl').classList.add('show');
}

function pauseGame() {
  if (gameState!=='playing') return;
  gameState='paused';
  showScreen('pauseMenu');
}

function resumeGame() {
  gameState='playing';
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('show'));
}

function quitToMenu() {
  gameState='menu';
  document.getElementById('hud').classList.remove('show');
  document.getElementById('mobileCtrl').classList.remove('show');
  showScreen('mainMenu');
}

// Click to return after game over / win
canvas.addEventListener('click', () => {
  if (gameState==='over'||gameState==='won') quitToMenu();
});

// Mobile buttons
['btnL','btnR','btnJ'].forEach(id => {
  const el = document.getElementById(id);
  const code = id==='btnL'?keyMap.left : id==='btnR'?keyMap.right : keyMap.jump;
  el.addEventListener('touchstart', e=>{e.preventDefault(); keys[code]=true;}, {passive:false});
  el.addEventListener('touchend', e=>{e.preventDefault(); keys[code]=false;}, {passive:false});
  el.addEventListener('mousedown', ()=>keys[code]=true);
  el.addEventListener('mouseup', ()=>keys[code]=false);
});

// Init settings UI
Object.keys(settings).forEach(k => {
  const el = document.getElementById('tog-'+k);
  if (el) el.classList.toggle('on', settings[k]);
});

// Start loop
loop();
</script>

</body>
</html>
