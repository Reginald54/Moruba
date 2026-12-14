collection, doc, setDoc, getDoc, updateDoc, deleteDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
/
=========================================================================
FIREBASE CONFIG FOR GITHUB PAGES (PASTE YOUR FREE SPARK PLAN KEYS HERE)
=========================================================================
Leave as-is when previewing in Canvas (auto-detected). When hosting as
index.html on GitHub Pages, paste your Firebase Web App config below:
*/
const CUSTOM_FIREBASE_CONFIG = {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_PROJECT.firebaseapp.com",
projectId: "YOUR_PROJECT_ID",
storageBucket: "YOUR_PROJECT.appspot.com",
messagingSenderId: "YOUR_SENDER_ID",
appId: "YOUR_APP_ID"
};
=========================================================================
PAYSTACK PAYMENT PAGE LINKS (CREATOR CONFIGURATION)
=========================================================================
*/
const PAYSTACK_LINKS = {
// Boards
baobab_wood: "",
sunset_slate: "",
ndebele_art: "",
obsidian_gold: "",
// Stones
marula_seeds: "",
crimson_jasper: "",
malachite_gems: "",
royal_gold: ""
};
Fallback Support / Creator Unlock Codes (case-insensitive).
Give a buyer the matching code if their internet drops after Paystack payment.
*/
const SUPPORT_CODES = {
"MORUBA-BAOBAB": "baobab_wood",
"MORUBA-SLATE": "sunset_slate",
"MORUBA-NDEBELE": "ndebele_art",
"MORUBA-GOLD": "obsidian_gold",
"MORUBA-MARULA": "marula_seeds",
"MORUBA-JASPER": "crimson_jasper",
"MORUBA-MALACHITE": "malachite_gems",
"MORUBA-NUGGETS": "royal_gold"
};
(function () {
'use strict';
// ========================================================================
 // 1. CATALOG: BOARDS (High Card Cost) & STONES (Lower Card Cost)
// =========================================================================
const BOARDS = [
{
id: 'red_clay',
type: 'board',
name: 'Red Clay Earth',
cards: 0,
price: 0,
desc: 'Warm carved Limpopo red-brown clay earth.',
swatch: 'linear-gradient(135deg, #7c4228, #3b1c0f)'
},
{
id: 'baobab_wood',
type: 'board',
name: 'Baobab Carved Wood',
cards: 55,
price: 25,
desc: 'Deep polished baobab timber grain & warm brass trim.',
swatch: 'linear-gradient(135deg, #5e3416, #241106)'
},
{
id: 'sunset_slate',
type: 'board',
name: 'Limpopo Sunset Slate',
cards: 80,
price: 30,
desc: 'Twilight charcoal slate with burnt-orange sunset glow.',
swatch: 'linear-gradient(135deg, #2d2a3d, #fb923c)'
},
{
id: 'ndebele_art',
type: 'board',
name: 'Ndebele Heritage Art',
cards: 110,
price: 35,
desc: 'Carved ebony framed with vibrant geometric Ndebele accents.',
swatch: 'linear-gradient(135deg, #1b1918 35%, #ef4444 60%, #facc15 80%, #38bdf8 100%)'
},
{
id: 'obsidian_gold',
type: 'board',
name: 'Royal Obsidian & Gold',
cards: 150,
price: 45,
desc: 'Matte volcanic obsidian stone with shimmering gold pit rings.',
swatch: 'linear-gradient(135deg, #1c1b1a 45%, #fde047 100%)'
}
];
const STONES = [
{
id: 'river_pebbles',
type: 'stone',
name: 'River Pebbles',
cards: 0,
price: 0,
desc: 'Natural smooth slate and warm tan pebbles.',
palette: ['#d6c7b2', '#b89f82', '#94a3b8', '#c7b095'],
stroke: '#332419',
shape: 'pebble'
},
  {
    id: 'marula_seeds',
type: 'stone',
name: 'Marula Seeds',
cards: 12,
price: 10,
desc: 'Warm glossy golden-amber marula seeds.',
palette: ['#f59e0b', '#d97706', '#fbbf24', '#b45309'],
stroke: '#451a03',
shape: 'seed'
},
{
id: 'crimson_jasper',
type: 'stone',
name: 'Crimson Jasper',
cards: 18,
price: 12,
desc: 'Rich polished ruby-terracotta stones.',
palette: ['#ef4444', '#dc2626', '#fb7185', '#991b1b'],
stroke: '#450a0a',
shape: 'pebble'
},
{
id: 'malachite_gems',
type: 'stone',
name: 'Malachite Gems',
cards: 25,
price: 15,
desc: 'Vibrant emerald-banded green gems.',
palette: ['#10b981', '#34d399', '#059669', '#6ee7b7'],
stroke: '#064e3b',
shape: 'gem'
},
{
id: 'royal_gold',
type: 'stone',
name: 'Royal Gold Nuggets',
cards: 35,
price: 20,
desc: 'Gleaming metallic gold nuggets with highlights.',
palette: ['#fde047', '#facc15', '#eab308', '#fef08a'],
stroke: '#713f12',
shape: 'nugget'
}
];
const DAILY_REWARDS = [2, 3, 4, 5, 6, 8, 15];
const COMPETITIONS = {
kraal_cup: {
id: 'kraal_cup',
name: 'Village Kraal Cup',
subtitle: '3-Round Knockout • Beginner Friendly',
roundReward: 2,
trophyBonus: 10,
rounds: [
{ title: 'Quarterfinal', opponent: 'Village Youth', ai: 'casual' },
{ title: 'Semifinal', opponent: 'Kraal Elder', ai: 'medium' },
{ title: 'Final', opponent: 'Kraal Champion', ai: 'tactical' }
]
},
chiefs_cup: {
id: 'chiefs_cup',
name: "Limpopo Chief's Cup",
subtitle: '3-Round Pro Knockout • High Stakes',
roundReward: 4,
trophyBonus: 20,
rounds: [
{ title: 'Quarterfinal', opponent: 'Iron Induna', ai: 'tactical' },
{ title: 'Semifinal', opponent: 'Highland Master', ai: 'tactical' },
{ title: 'Final', opponent: 'Paramount Chief', ai: 'tactical' }
]
},
daily_blitz: {
id: 'daily_blitz',
name: 'Daily Blitz Challenge',
subtitle: 'Once Per Day • 3 Stones/Pit vs Tactical AI',
jackpot: 12,
opponent: 'Blitz Champion',
ai: 'tactical'
}
};
// =========================================================================
// 2. PERSISTENCE (localStorage: moruba_village_v2)
//const STORAGE_KEY = 'moruba_village_v2';
function getTodayKey() {
const d = new Date();
return `{d.getFullYear()}-{String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function getYesterdayKey() {
const d = new Date();
d.setDate(d.getDate() - 1);
return `{d.getFullYear()}-{String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const defaultProfile = () => ({
cards: 0,
nickname: 'VillagePlayer',
unlockedBoards: ['red_clay'],
unlockedStones: ['river_pebbles'],
equippedBoard: 'red_clay',
equippedStone: 'river_pebbles',
dailyStreak: 0,
lastClaimDate: '',
questsDate: getTodayKey(),
quests: {
win1: { progress: 0, target: 1, reward: 3, claimed: false, label: 'Win 1 Match' },
cap12: { progress: 0, target: 12, reward: 4, claimed: false, label: 'Capture 12 Stones Today' },
comp1: { progress: 0, target: 1, reward: 3, claimed: false, label: 'Play a Competition or Online Match' }
},
compProgress: {
kraal_cup: 0,
chiefs_cup: 0,
daily_blitz_date: ''
},
lifetimeWins: 0,
seenOnboarding: false
});
let profile = defaultProfile();
function loadProfile() {
try {
const raw = localStorage.getItem(STORAGE_KEY);
if (raw) {
const parsed = JSON.parse(raw);
profile = {
...defaultProfile(),
...parsed,
unlockedBoards: Array.from(new Set(['red_clay', ...(parsed.unlockedBoards || [])])),
unlockedStones: Array.from(new Set(['river_pebbles', ...(parsed.unlockedStones || [])])),
compProgress: { ...defaultProfile().compProgress, ...(parsed.compProgress || {}) }
};
}
} catch (e) {
profile = defaultProfile();
}
checkDailyReset();
}
function checkDailyReset() {
const today = getTodayKey();
if (profile.questsDate !== today) {
profile.questsDate = today;
profile.quests = defaultProfile().quests;
saveProfile();
}
}
function saveProfile() {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
} catch (e) {}
}
// =========================================================================
// 3. WEB AUDIO SYNTHESIZER
// =========================================================================
const Sound = {
ctx: null,
muted: false,
init() {
if (!this.ctx) {
const AudioCtx = window.AudioContext || window.webkitAudioContext;
if (AudioCtx) this.ctx = new AudioCtx();
}
if (this.ctx && this.ctx.state === 'suspended') {
this.ctx.resume().catch(() => {});
}
},
clack(boost = 0) {
if (this.muted) return;
this.init();
if (!this.ctx) return;
const now = this.ctx.currentTime;
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'triangle';
osc.frequency.setValueAtTime(255 + Math.random() * 50 + boost, now);
osc.frequency.exponentialRampToValueAtTime(92, now + 0.045);
gain.gain.setValueAtTime(0.2, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
osc.connect(gain);
gain.connect(this.ctx.destination);
osc.start(now);
osc.stop(now + 0.06);
},
capture() {
if (this.muted) return;
this.init();
if (!this.ctx) return;
const now = this.ctx.currentTime;
[340, 460, 680].forEach((f, i) => {
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'triangle';
osc.frequency.setValueAtTime(f, now + i * 0.055);
gain.gain.setValueAtTime(0.18, now + i * 0.055);
gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.22);
osc.connect(gain);
gain.connect(this.ctx.destination);
osc.start(now + i * 0.055);
osc.stop(now + i * 0.055 + 0.24);
});
},
  fanfare() {
if (this.muted) return;
this.init();
if (!this.ctx) return;
const now = this.ctx.currentTime;
[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
const osc = this.ctx.createOscillator();
const gain = this.ctx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(f, now + i * 0.085);
gain.gain.setValueAtTime(0.2, now + i * 0.085);
gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.34);
osc.connect(gain);
gain.connect(this.ctx.destination);
osc.start(now + i * 0.085);
osc.stop(now + i * 0.085 + 0.35);
});
}
};
// =========================================================================
// 4. CONFETTI & FLOATING CALLOUTS
// =========================================================================
function launchConfetti() {
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const colors = ['#facc15', '#fb923c', '#34d399', '#38bdf8', '#f472b6'];
const parts = Array.from({ length: 80 }, () => ({
x: canvas.width * (0.2 + Math.random() * 0.6),
y: canvas.height * 0.35,
vx: (Math.random() - 0.5) * 11,
vy: (Math.random() - 0.85) * 12,
size: 5 + Math.random() * 6,
color: colors[Math.floor(Math.random() * colors.length)],
rot: Math.random() * 6.28,
vRot: (Math.random() - 0.5) * 0.25,
life: 1
}));
function tick() {
ctx.clearRect(0, 0, canvas.width, canvas.height);
let alive = false;
for (const p of parts) {
if (p.life \<= 0) continue;
alive = true;
p.x += p.vx;
p.y += p.vy;
p.vy += 0.26;
p.rot += p.vRot;
p.life -= 0.015;
ctx.save();
ctx.globalAlpha = Math.max(0, p.life);
ctx.translate(p.x, p.y);
ctx.rotate(p.rot);
ctx.fillStyle = p.color;
ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
ctx.restore();
}
if (alive) requestAnimationFrame(tick);
else ctx.clearRect(0, 0, canvas.width, canvas.height);
}
requestAnimationFrame(tick);
}
function showFloatingCallout(text, colorClass = 'text-yellow-300') {
const el = document.createElement('div');
el.className = `floating-callout px-4 py-1.5 rounded-full bg-black/80 border border-amber-400/50 font-extrabold text-sm sm:text-base shadow-2xl ${colorClass}`;
el.textContent = text;
document.body.appendChild(el);
setTimeout(() => el.remove(), 1150);
}
// =========================================================================
 // 5. GAME STATE & CORE MORUBA ENGINE
// =========================================================================
const config = {
cols: 8,
stones: 2,
capture: 'both', // 'both' | 'inner'
freePick: false,
mode: 'tactical' // 'casual' | 'medium' | 'tactical' | 'pvp'
};
const state = {
board: [],
currentPlayer: 1,
captured: { 1: 0, 2: 0 },
animating: false,
gameOver: false,
awaitingFreePick: false,
activeComp: null, // { id, roundIndex, opponentName, ai }
online: null, // { roomId, myPlayer: 1|2, hostName, guestName, moveCount, lastReactionTs, rematchVotes: {} }
shopTab: 'boards',
pendingCheckoutItem: null
};
// =========================================================================
// 5B. FIREBASE CLOUD FIRESTORE INITIALIZATION & ONLINE STATE
// =========================================================================
const fb = {
ready: false,
db: null,
auth: null,
user: null,
roomsCol: null,
unsubPublic: null,
unsubRoom: null
};
async function initFirebase() {
try {
let fbConfig = null;
let isCanvasEnv = false;
if (typeof __firebase_config !== 'undefined' && __firebase_config) {
fbConfig = JSON.parse(_firebase_config);
isCanvasEnv = true;
} else if (CUSTOM_FIREBASE_CONFIG.apiKey && !CUSTOM_FIREBASE_CONFIG.apiKey.includes('YOUR')) {
fbConfig = CUSTOM_FIREBASE_CONFIG;
}
if (!fbConfig) {
document.getElementById('firebaseSetupBanner').classList.remove('hidden');
document.getElementById('onlineConnText').textContent = 'Offline Mode — Paste Firebase config to enable online play';
document.getElementById('onlineStatusDot').className = 'absolute top-1.5 right-2 sm:right-5 w-2 h-2 rounded-full bg-amber-400';
document.getElementById('btnCreateRoom').disabled = true;
document.getElementById('btnJoinCode').disabled = true;
return;
}
const app = initializeApp(fbConfig);
fb.db = getFirestore(app);
fb.auth = getAuth(app);
if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
const cred = await signInWithCustomToken(fb.auth, __initial_auth_token);
fb.user = cred.user;
} else {
const cred = await signInAnonymously(fb.auth);
fb.user = cred.user;
}
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
fb.roomsCol = isCanvasEnv
? collection(fb.db, 'artifacts', appId, 'public', 'data', 'moruba_rooms')
: collection(fb.db, 'moruba_rooms');
fb.ready = true;
document.getElementById('onlineConnText').textContent = 'Connected • Ready for Live Matches';
document.getElementById('onlineStatusDot').className = 'absolute top-1.5 right-2 sm:right-5 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]';
subscribePublicRooms();
// Auto-join if ?room=MRB-XXX is in URL
const params = new URLSearchParams(window.location.search);
const roomParam = params.get('room');
if (roomParam) {
document.getElementById('joinCodeInput').value = roomParam.toUpperCase();
document.getElementById('onlineModal').classList.remove('hidden');
joinRoomByCode(roomParam.toUpperCase());
}
} catch (err) {
console.error('Firebase init error:', err);
document.getElementById('onlineConnText').textContent = 'Connection failed — check Firebase rules/config';
document.getElementById('onlineStatusDot').className = 'absolute top-1.5 right-2 sm:right-5 w-2 h-2 rounded-full bg-red-500';
}
}
function getRoomDocRef(roomId) {
return doc(fb.roomsCol, roomId);
}
function generateRoomCode() {
const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let code = 'MRB-';
for (let i = 0; i \< 3; i++) code += chars[Math.floor(Math.random() * chars.length)];
return code;
}
function subscribePublicRooms() {
if (!fb.ready || !fb.user) return;
if (fb.unsubPublic) fb.unsubPublic();
fb.unsubPublic = onSnapshot(fb.roomsCol, (snap) => {
const waiting = [];
snap.forEach(d => {
const data = d.data();
if (data.isPublic && data.status === 'waiting' && data.hostUid !== fb.user.uid) {
waiting.push({ id: d.id, ...data });
}
});
waiting.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
renderPublicRooms(waiting);
}, (err) => {
console.error('Public rooms listener error:', err);
});
}
function renderPublicRooms(rooms) {
document.getElementById('publicRoomsCount').textContent = `{rooms.length} waiting\`;
const list = document.getElementById('publicRoomsList');
if (!rooms.length) {
list.innerHTML = \`\\&lt;div class="rounded-xl p-3 bg-stone-950/50 border border-white/10 text-center text-xs text-stone-400"&gt;No public rooms waiting right now. Create one above!\\&lt;/div&gt;\`;
return;
}
list.innerHTML = rooms.map(r =&gt; \`
\\&lt;div class="rounded-xl p-2.5 bg-stone-950/80 border border-emerald-400/25 flex items-center justify-between gap-2"&gt;
\\&lt;div class="min-w-0"&gt;
\\&lt;div class="text-xs font-bold text-emerald-200 truncate"&gt;{r.hostName || 'Player'} \<span class="text-amber-300 font-mono">({r.id})\\&lt;/span&gt;\\&lt;/div&gt;
\\&lt;div class="text-[10px] text-stone-400"&gt;4×{r.cols || 8} • ${r.stones || 2} stones • {r.capture === 'inner' ? 'Inner Only' : 'Inner+Outer'}\\&lt;/div&gt;
\\&lt;/div&gt;
\\&lt;button data-join-public="{r.id}" class="touch-btn px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-extrabold text-white shrink-0">Join\</button>
\</div>
`).join('');
list.querySelectorAll('[data-join-public]').forEach(btn => {
btn.addEventListener('click', () => joinRoomByCode(btn.dataset.joinPublic));
});
}
async function createOnlineRoom() {
if (!fb.ready || !fb.user) return;
const roomId = generateRoomCode();
const isPublic = document.getElementById('chkPublicRoom').checked;
const initBoard = Array.from({ length: 4 }, () => Array(config.cols).fill(config.stones));
const roomData = {
roomId,
status: 'waiting',
isPublic,
hostUid: fb.user.uid,
hostName: profile.nickname || 'Host',
guestUid: '',
guestName: '',
cols: config.cols,
stones: config.stones,
capture: config.capture,
freePick: config.freePick,
boardJson: JSON.stringify(initBoard),
currentPlayer: 1,
captured1: 0,
captured2: 0,
moveCount: 0,
winner: 0,
winReason: '',
rematch1: false,
rematch2: false,
reactionText: '',
reactionFrom: '',
reactionTs: 0,
createdAt: Date.now()
};
await setDoc(getRoomDocRef(roomId), roomData);
document.getElementById('waitingRoomCode').textContent = roomId;
document.getElementById('waitingRoomCard').classList.remove('hidden');
document.getElementById('onlineLobbyControls').classList.add('hidden');
state.online = { roomId, myPlayer: 1, hostName: roomData.hostName, guestName: '', moveCount: 0, lastReactionTs: 0, awardedMatch: false };
subscribeToRoom(roomId);
}
async function joinRoomByCode(rawCode) {
if (!fb.ready || !fb.user) return;
const roomId = rawCode.trim().toUpperCase();
const errEl = document.getElementById('joinErrorMsg');
errEl.classList.add('hidden');
if (!roomId) return;
try {
const ref = getRoomDocRef(roomId);
const snap = await getDoc(ref);
if (!snap.exists()) {
errEl.textContent = `Room "${roomId}" not found.`;
errEl.classList.remove('hidden');
return;
}
const data = snap.data();
if (data.status !== 'waiting' && data.guestUid !== fb.user.uid && data.hostUid !== fb.user.uid) {
errEl.textContent = `Room "${roomId}" is already full.`;
errEl.classList.remove('hidden');
return;
}
let myPlayer = 2;
if (data.hostUid === fb.user.uid) {
myPlayer = 1;
} else {
await updateDoc(ref, {
guestUid: fb.user.uid,
guestName: profile.nickname || 'Guest',
status: 'playing'
});
}
state.online = {
roomId,
myPlayer,
hostName: data.hostName || 'Host',
guestName: myPlayer === 2 ? (profile.nickname || 'Guest') : (data.guestName || 'Guest'),
moveCount: data.moveCount || 0,
lastReactionTs: data.reactionTs || 0,
awardedMatch: false
};
subscribeToRoom(roomId);
} catch (e) {
errEl.textContent = 'Could not join room. Check your connection.';
errEl.classList.remove('hidden');
}
}
function subscribeToRoom(roomId) {
if (fb.unsubRoom) fb.unsubRoom();
fb.unsubRoom = onSnapshot(getRoomDocRef(roomId), (snap) => {
if (!snap.exists()) {
leaveOnlineRoom(false);
showFloatingCallout('Room closed', 'text-red-300');
return;
}
const data = snap.data();
if (!state.online || state.online.roomId !== roomId) return;
// Reaction toast
if (data.reactionTs && data.reactionTs > state.online.lastReactionTs) {
state.online.lastReactionTs = data.reactionTs;
showFloatingCallout(`{data.reactionFrom}:{data.reactionText}`, 'text-emerald-200');
}
if (data.status === 'waiting') return;
// Match started or updated!
document.getElementById('onlineModal').classList.add('hidden');
document.getElementById('waitingRoomCard').classList.add('hidden');
document.getElementById('onlineLobbyControls').classList.remove('hidden');
state.activeComp = null;
config.cols = data.cols || 8;
config.stones = data.stones || 2;
config.capture = data.capture || 'both';
config.freePick = !!data.freePick;
state.online.hostName = data.hostName || 'Host';
state.online.guestName = data.guestName || 'Guest';
state.online.moveCount = data.moveCount || 0;
// Handle Rematch reset
if (data.status === 'playing' && state.gameOver) {
state.gameOver = false;
state.online.awardedMatch = false;
document.getElementById('victoryModal').classList.add('hidden');
}
// Sync board if not currently animating our own local move
if (!state.animating) {
state.board = JSON.parse(data.boardJson);
state.currentPlayer = data.currentPlayer;
state.captured = { 1: data.captured1 || 0, 2: data.captured2 || 0 };
if (dom.rows[0].children.length !== config.cols) buildBoardDOM();
updateOnlineChrome();
renderBoard();
}
if (data.status === 'finished' && !state.gameOver) {
state.gameOver = true;
state.board = JSON.parse(data.boardJson);
state.captured = { 1: data.captured1 || 0, 2: data.captured2 || 0 };
renderBoard();
handleMatchEnd(data.winner, data.winReason || 'Match finished.');
} else if (data.status === 'finished' && data.rematch1 && data.rematch2 && state.online.myPlayer === 1) {
// Host resets the room for Rematch
const freshBoard = Array.from({ length: 4 }, () => Array(config.cols).fill(config.stones));
updateDoc(getRoomDocRef(roomId), {
status: 'playing',
boardJson: JSON.stringify(freshBoard),
currentPlayer: 1,
captured1: 0,
captured2: 0,
moveCount: 0,
winner: 0,
winReason: '',
rematch1: false,
rematch2: false
});
}
}, (err) => {
console.error('Room snapshot error:', err);
});
}
function updateOnlineChrome() {
if (!state.online) {
document.getElementById('onlineMatchBar').classList.add('hidden');
return;
}
document.getElementById('onlineMatchBar').classList.remove('hidden');
document.getElementById('onlineRoomLabel').textContent = `Room ${state.online.roomId} • Move {state.online.moveCount}\`;
const myName = state.online.myPlayer === 1 ? state.online.hostName : state.online.guestName;
const oppName = state.online.myPlayer === 1 ? state.online.guestName : state.online.hostName;
dom.p1Name.textContent = \`{myName} (You)`;
dom.p2Name.textContent = oppName;
dom.modeSubtitle.textContent = `4×${config.cols} • Online Match`;
if (!state.gameOver) {
setStatus(state.currentPlayer === state.online.myPlayer
? 'Your Turn — tap a glowing pit on your bottom 2 rows.'
: `Waiting for ${oppName}'s move...`);
}
}
async function leaveOnlineRoom(deleteIfWaiting = true) {
if (fb.unsubRoom) { fb.unsubRoom(); fb.unsubRoom = null; }
if (deleteIfWaiting && state.online && state.online.myPlayer === 1 && fb.ready) {
try { await deleteDoc(getRoomDocRef(state.online.roomId)); } catch (e) {}
}
state.online = null;
document.getElementById('onlineMatchBar').classList.add('hidden');
document.getElementById('waitingRoomCard').classList.add('hidden');
document.getElementById('onlineLobbyControls').classList.remove('hidden');
}
function getInviteURL(roomId) {
return `{window.location.href.split('?')[0]}?room={encodeURIComponent(roomId)}`;
}
// Perspective mapping: Guest (Player 2) sees the board rotated 180° so their 2 rows are at the bottom
function displayToCanonical(dr, dc) {
if (state.online && state.online.myPlayer === 2) {
return { r: 3 - dr, c: config.cols - 1 - dc };
}
return { r: dr, c: dc };
}
function canonicalToDisplay(r, c) {
if (state.online && state.online.myPlayer === 2) {
return { dr: 3 - r, dc: config.cols - 1 - c };
}
return { dr: r, dc: c };
}
const STONE_LAYOUTS = [
[50, 50], [34, 42], [66, 44], [46, 66], [62, 64],
[32, 62], [50, 30], [72, 54], [28, 48], [52, 52],
[38, 32], [64, 34]
];
Strict counter-clockwise sowing strictly within each player's own 2 rows:
Player 1 (bottom): Row 3 Left->Right (0 -> N-1), wraps up to Row 2 (N-1 -> 0), wraps down to Row 3 (0).
Player 2 (top): Row 0 Right->Left (N-1 -> 0), wraps down to Row 1 (0 -> N-1), wraps up to Row 0 (N-1).
*/
function getNextPit(player, r, c, cols = config.cols) {
if (player === 1) {
if (r === 3) return c \< cols - 1 ? { r: 3, c: c + 1 } : { r: 2, c: cols - 1 };
return c > 0 ? { r: 2, c: c - 1 } : { r: 3, c: 0 };
} else {
if (r === 0) return c > 0 ? { r: 0, c: c - 1 } : { r: 1, c: 0 };
return c \< cols - 1 ? { r: 1, c: c + 1 } : { r: 0, c: cols - 1 };
}
}
function getPlayerRows(player) {
return player === 1 ? [2, 3] : [0, 1];
}
function getInnerRow(player) {
return player === 1 ? 2 : 1;
}
function countPlayerStones(board, player) {
let total = 0;
for (const r of getPlayerRows(player)) {
for (let c = 0; c \< board[r].length; c++) total += board[r][c];
}
return total;
}
function getLegalMoves(board, player) {
const rows = getPlayerRows(player);
const cols = board[0].length;
const multi = [];
const singleToEmpty = [];
const singleAny = [];
for (const r of rows) {
for (let c = 0; c \< cols; c++) {
const count = board[r][c];
if (count >= 2) {
multi.push({ r, c });
} else if (count === 1) {
singleAny.push({ r, c });
const next = getNextPit(player, r, c, cols);
if (board[next.r][next.c] === 0) singleToEmpty.push({ r, c });
}
}
}
if (multi.length > 0) return multi;
if (singleToEmpty.length > 0) return singleToEmpty;
return singleAny;
}
// =========================================================================
// 6. DOM & RENDERING
// =========================================================================
const dom = {
rows: [
document.getElementById('row-0'),
document.getElementById('row-1'),
document.getElementById('row-2'),
document.getElementById('row-3')
],
hudCardCount: document.getElementById('hudCardCount'),
hudStreakCount: document.getElementById('hudStreakCount'),
dailyNotifDot: document.getElementById('dailyNotifDot'),
modeSubtitle: document.getElementById('modeSubtitle'),
compBanner: document.getElementById('compBanner'),
compBannerText: document.getElementById('compBannerText'),
statusBanner: document.getElementById('statusBanner'),
p1Name: document.getElementById('p1Name'),
p2Name: document.getElementById('p2Name'),
p1BoardCount: document.getElementById('p1BoardCount'),
p2BoardCount: document.getElementById('p2BoardCount'),
p1CapturedCount: document.getElementById('p1CapturedCount'),
p2CapturedCount: document.getElementById('p2CapturedCount'),
turnDotP1: document.getElementById('turnDotP1'),
turnDotP2: document.getElementById('turnDotP2'),
p1TurnTag: document.getElementById('p1TurnTag'),
p2TurnTag: document.getElementById('p2TurnTag'),
equippedSummary: document.getElementById('equippedSummary')
};
function getEquippedStoneObj() {
return STONES.find(s => s.id === profile.equippedStone) || STONES[0];
}
function getEquippedBoardObj() {
return BOARDS.find(b => b.id === profile.equippedBoard) || BOARDS[0];
}
function updateHUD() {
dom.hudCardCount.textContent = profile.cards;
dom.hudStreakCount.textContent = profile.dailyStreak;
document.getElementById('shopCardBalance').textContent = `ð ${profile.cards} Cards`;
const unclaimedDaily = profile.lastClaimDate !== getTodayKey();
const unclaimedQuest = Object.values(profile.quests).some(q => !q.claimed && q.progress >= q.target);
dom.dailyNotifDot.classList.toggle('hidden', !(unclaimedDaily || unclaimedQuest));
const bObj = getEquippedBoardObj();
const sObj = getEquippedStoneObj();
document.body.setAttribute('data-board', bObj.id);
dom.equippedSummary.textContent = `${bObj.name} • ${sObj.name}`;
}
function setStatus(msg) {
dom.statusBanner.textContent = msg;
}
function buildBoardDOM() {
document.documentElement.style.setProperty('--cols', config.cols);
for (let dr = 0; dr \< 4; dr++) {
dom.rows[dr].innerHTML = '';
for (let dc = 0; dc \< config.cols; dc++) {
const pit = document.createElement('button');
pit.type = 'button';
pit.className = 'pit';
pit.addEventListener('click', () => {
const { r, c } = displayToCanonical(dr, dc);
handlePitClick(r, c);
});
dom.rows[dr].appendChild(pit);
}
}
}
function renderStonesSVG(count) {
if (count \<= 0) return '';
const stone = getEquippedStoneObj();
const visible = Math.min(count, STONE_LAYOUTS.length);
const radius = visible \<= 3 ? 16 : visible \<= 6 ? 13 : 11;
let shapes = '';
for (let i = 0; i \< visible; i++) {
const [cx, cy] = STONE_LAYOUTS[i];
const fill = stone.palette[i % stone.palette.length];
const stroke = stone.stroke;
if (stone.shape === 'gem') {
const pts = `{cx},{cy - radius} {cx + radius \* 0.9},{cy} {cx},{cy + radius} {cx - radius \* 0.9},{cy}`;
shapes += `\<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="2" /&gt;
\\&lt;circle cx="{cx - 3}" cy="{cy - 3}" r="{radius * 0.25}" fill="rgba(255,255,255,0.65)" />`;
} else if (stone.shape === 'seed') {
shapes += `\<ellipse cx="{cx}" cy="{cy}" rx="{radius \* 1.1}" ry="{radius * 0.76}" transform="rotate(${(i * 35) % 180} ${cx} {cy})" fill="{fill}" stroke="{stroke}" stroke-width="2" /&gt;
\\&lt;circle cx="{cx - radius * 0.25}" cy="{cy - radius \* 0.2}" r="{radius * 0.24}" fill="rgba(255,255,255,0.48)" />`;
} else if (stone.shape === 'nugget') {
shapes += `\<rect x="{cx - radius \* 0.85}" y="{cy - radius * 0.78}" width="{radius \* 1.7}" height="{radius * 1.56}" rx="{radius \* 0.55}" transform="rotate({(i * 27) % 90} ${cx} {cy})" fill="{fill}" stroke="{stroke}" stroke-width="2" /&gt;
\\&lt;circle cx="{cx - radius * 0.22}" cy="{cy - radius \* 0.22}" r="{radius * 0.28}" fill="rgba(255,255,255,0.65)" />`;
} else {
shapes += `\<circle cx="{cx}" cy="{cy}" r="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="2.1" /&gt;
\\&lt;circle cx="{cx - radius * 0.28}" cy="{cy - radius \* 0.28}" r="{radius * 0.34}" fill="rgba(255,255,255,0.42)" />`;
}
}
return `\<svg class="stones-svg" viewBox="0 0 100 100" aria-hidden="true">${shapes}\</svg>`;
  }
function renderBoard(activeHand = null) {
if (!state.board.length) return;
const myP = state.online ? state.online.myPlayer : 1;
const oppP = myP === 1 ? 2 : 1;
const isHumanTurn = !state.animating && !state.gameOver && (
state.online
? state.currentPlayer === myP
: (state.currentPlayer === 1 || (!state.activeComp && config.mode === 'pvp'))
);
const legal = (isHumanTurn && !state.awaitingFreePick) ? getLegalMoves(state.board, state.currentPlayer) : [];
const legalSet = new Set(legal.map(m => `{m.r},{m.c}`));
for (let r = 0; r \< 4; r++) {
for (let c = 0; c \< config.cols; c++) {
const pit = getPitEl(r, c);
if (!pit) continue;
const count = state.board[r][c];
pit.classList.remove('valid-p1', 'valid-p2', 'sowing-active');
if (state.awaitingFreePick && getPlayerRows(oppP).includes(r) && count > 0) {
pit.classList.add('valid-p2');
} else if (legalSet.has(`{r},{c}`)) {
pit.classList.add(state.currentPlayer === myP ? 'valid-p1' : 'valid-p2');
}
let handHTML = '';
if (activeHand && activeHand.r === r && activeHand.c === c) {
pit.classList.add('sowing-active');
if (activeHand.inHand > 0) handHTML = `\<span class="hand-badge">✋ ${activeHand.inHand}\</span>`;
}
pit.innerHTML = `
${renderStonesSVG(count)}
\<span class="pit-badge {count === 0 ? 'empty' : ''}"&gt;{count}\</span>
${handHTML}
`;
}
}
dom.p1BoardCount.textContent = countPlayerStones(state.board, myP);
dom.p2BoardCount.textContent = countPlayerStones(state.board, oppP);
dom.p1CapturedCount.textContent = state.captured[myP];
dom.p2CapturedCount.textContent = state.captured[oppP];
const p1Active = state.currentPlayer === myP && !state.gameOver;
const p2Active = state.currentPlayer === oppP && !state.gameOver;
dom.p1TurnTag.classList.toggle('hidden', !p1Active);
dom.p2TurnTag.classList.toggle('hidden', !p2Active);
dom.turnDotP1.className = p1Active
? 'w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b] shrink-0'
: 'w-3 h-3 rounded-full bg-amber-400/20 border border-amber-300/30 shrink-0';
dom.turnDotP2.className = p2Active
? 'w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf] shrink-0'
: 'w-3 h-3 rounded-full bg-teal-400/20 border border-teal-300/30 shrink-0';
}
// =========================================================================
// 7. ANIMATED SOWING, RELAYS & CAPTURES
// =========================================================================
const sleep = ms => new Promise(res => setTimeout(res, ms));
async function handlePitClick(r, c) {
if (state.animating || state.gameOver) return;
// Bonus Free Pick capture selection
if (state.awaitingFreePick) {
const opp = state.currentPlayer === 1 ? 2 : 1;
if (getPlayerRows(opp).includes(r) && state.board[r][c] > 0) {
const bonus = state.board[r][c];
state.board[r][c] = 0;
state.captured[state.currentPlayer] += bonus;
state.awaitingFreePick = false;
Sound.capture();
showFloatingCallout(`+${bonus} Bonus Pick!`, 'text-yellow-300');
renderBoard();
await finishTurn();
}
return;
}
if (state.online) {
if (state.currentPlayer !== state.online.myPlayer) return;
} else {
const isPvP = !state.activeComp && config.mode === 'pvp';
if (state.currentPlayer === 2 && !isPvP) return;
}
const legal = getLegalMoves(state.board, state.currentPlayer);
if (!legal.some(m => m.r === r && m.c === c)) return;
await executeMove(r, c);
}
async function executeMove(startR, startC) {
state.animating = true;
const player = state.currentPlayer;
let r = startR;
let c = startC;
let inHand = state.board[r][c];
state.board[r][c] = 0;
Sound.clack(40);
renderBoard({ r, c, inHand });
await sleep(130);
let steps = 0;
let relayCount = 0;
const MAX_STEPS = 200;
while (steps \< MAX_STEPS) {
while (inHand > 0 && steps \< MAX_STEPS) {
const next = getNextPit(player, r, c);
r = next.r;
c = next.c;
state.board[r][c]++;
inHand--;
steps++;
Sound.clack((steps % 6) * 14);
renderBoard({ r, c, inHand });
await sleep(130);
}if (steps >= MAX_STEPS) break;
// Relay sowing if landing in occupied pit
if (state.board[r][c] >= 2) {
relayCount++;
const pitEl = getPitEl(r, c);
if (pitEl) pitEl.classList.add('relay-flash');
if (relayCount >= 2) showFloatingCallout(`Relay ×{relayCount}!\`, 'text-orange-300');
setStatus(\`Relay ×{relayCount}! Picking up stones to continue...`);
await sleep(240);
if (pitEl) pitEl.classList.remove('relay-flash');
inHand
; return; } list.innerHTML = rooms.map(r => <div class="rounded-xl p-2.5 bg-
stone-950/80 border border-emerald-400/25 flex items-center justify-
between gap-2"> <div class="min-w-0"> <div class="text-xs font-bold
text-emerald-200 truncate">${r.hostName || 'Player'} <span
class="text-amber-300 font-mono">(${r.id})</span></div> <div
class="text-[10px] text-stone-400">4×${r.cols || 8} • ${r.stones || 2}
stones • ${r.capture === 'inner' ? 'Inner Only' : 'Inner+Outer'}</div>
</div> <button data-join-public="${r.id}" class="touch-btn px-3.5
rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-extrabold
text-white shrink-0">Join</button> </div> ).join('');
list.querySelectorAll('[data-join-public]').forEach(btn => { btn.addEventListener('click', () =>
joinRoomByCode(btn.dataset.joinPublic)); }); }
async function createOnlineRoom() { if (!fb.ready || !fb.user) return; const roomId =
generateRoomCode(); const isPublic = document.getElementById('chkPublicRoom').checked;
const initBoard = Array.from({ length: 4 }, () => Array(config.cols).fill(config.stones));
const roomData = { roomId, status: 'waiting', isPublic, hostUid: fb.user.uid, hostName:
profile.nickname || 'Host', guestUid: '', guestName: '', cols: config.cols, stones: config.stones,
capture: config.capture, freePick: config.freePick, boardJson: JSON.stringify(initBoard),
currentPlayer: 1, captured1: 0, captured2: 0, moveCount: 0, winner: 0, winReason: '', rematch1:
false, rematch2: false, reactionText: '', reactionFrom: '', reactionTs: 0, createdAt: Date.now() };
await setDoc(getRoomDocRef(roomId), roomData);
document.getElementById('waitingRoomCode').textContent = roomId;
document.getElementById('waitingRoomCard').classList.remove('hidden');
document.getElementById('onlineLobbyControls').classList.add('hidden');
state.online = { roomId, myPlayer: 1, hostName: roomData.hostName, guestName: '',
moveCount: 0, lastReactionTs: 0, awardedMatch: false }; subscribeToRoom(roomId); }
async function joinRoomByCode(rawCode) { if (!fb.ready || !fb.user) return; const roomId =
rawCode.trim().toUpperCase(); const errEl = document.getElementById('joinErrorMsg');
errEl.classList.add('hidden'); if (!roomId) return;
try { const ref = getRoomDocRef(roomId); const snap = await getDoc(ref); if (!snap.exists())
{ errEl.textContent = Room "${roomId}" not found.; errEl.classList.remove('hidden');
return; } const data = snap.data(); if (data.status !== 'waiting' && data.guestUid !== fb.user.uid
&& data.hostUid !== fb.user.uid) { errEl.textContent = Room "${roomId}" is already
full.; errEl.classList.remove('hidden'); return; }
let myPlayer = 2; if (data.hostUid === fb.user.uid) { myPlayer = 1; } else { await updateDoc(ref,
{ guestUid: fb.user.uid, guestName: profile.nickname || 'Guest', status: 'playing' }); }
state.online = { roomId, myPlayer, hostName: data.hostName || 'Host', guestName: myPlayer
=== 2 ? (profile.nickname || 'Guest') : (data.guestName || 'Guest'), moveCount: data.moveCount
|| 0, lastReactionTs: data.reactionTs || 0, awardedMatch: false }; subscribeToRoom(roomId); }
catch (e) { errEl.textContent = 'Could not join room. Check your connection.';
errEl.classList.remove('hidden'); } }
function subscribeToRoom(roomId) { if (fb.unsubRoom) fb.unsubRoom(); fb.unsubRoom =
onSnapshot(getRoomDocRef(roomId), (snap) => { if (!snap.exists()) { leaveOnlineRoom(false);
showFloatingCallout('Room closed', 'text-red-300'); return; } const data = snap.data(); if (!
state.online || state.online.roomId !== roomId) return;
// Reaction toast if (data.reactionTs && data.reactionTs > state.online.lastReactionTs)
{ state.online.lastReactionTs = data.reactionTs; showFloatingCallout($
{data.reactionFrom}: ${data.reactionText}, 'text-emerald-200'); }
if (data.status === 'waiting') return;
// Match started or updated! document.getElementById('onlineModal').classList.add('hidden');
document.getElementById('waitingRoomCard').classList.add('hidden');
document.getElementById('onlineLobbyControls').classList.remove('hidden');
state.activeComp = null; config.cols = data.cols || 8; config.stones = data.stones || 2;
config.capture = data.capture || 'both'; config.freePick = !!data.freePick;
state.online.hostName = data.hostName || 'Host'; state.online.guestName = data.guestName ||
'Guest'; state.online.moveCount = data.moveCount || 0;
// Handle Rematch reset if (data.status === 'playing' && state.gameOver) { state.gameOver =
false; state.online.awardedMatch = false;
document.getElementById('victoryModal').classList.add('hidden'); }
// Sync board if not currently animating our own local move if (!state.animating) { state.board =
JSON.parse(data.boardJson); state.currentPlayer = data.currentPlayer; state.captured = { 1:
data.captured1 || 0, 2: data.captured2 || 0 }; if (dom.rows[0].children.length !== config.cols)
buildBoardDOM(); updateOnlineChrome(); renderBoard(); }
if (data.status === 'finished' && !state.gameOver) { state.gameOver = true; state.board =
JSON.parse(data.boardJson); state.captured = { 1: data.captured1 || 0, 2: data.captured2 || 0 };
renderBoard(); handleMatchEnd(data.winner, data.winReason || 'Match finished.'); } else if
(data.status === 'finished' && data.rematch1 && data.rematch2 && state.online.myPlayer === 1)
{ // Host resets the room for Rematch const freshBoard = Array.from({ length: 4 }, () =>
Array(config.cols).fill(config.stones)); updateDoc(getRoomDocRef(roomId), { status: 'playing',
boardJson: JSON.stringify(freshBoard), currentPlayer: 1, captured1: 0, captured2: 0,
moveCount: 0, winner: 0, winReason: '', rematch1: false, rematch2: false }); } }, (err) =>
{ console.error('Room snapshot error:', err); }); }
function updateOnlineChrome() { if (!state.online)
{ document.getElementById('onlineMatchBar').classList.add('hidden'); return; }
document.getElementById('onlineMatchBar').classList.remove('hidden');
document.getElementById('onlineRoomLabel').textContent = Room $
{state.online.roomId} • Move ${state.online.moveCount}; const myName =
state.online.myPlayer === 1 ? state.online.hostName : state.online.guestName; const oppName
= state.online.myPlayer === 1 ? state.online.guestName : state.online.hostName;
dom.p1Name.textContent = ${myName} (You); dom.p2Name.textContent = oppName;
dom.modeSubtitle.textContent = 4×${config.cols} • Online Match;
if (!state.gameOver) { setStatus(state.currentPlayer === state.online.myPlayer ? 'Your Turn —
tap a glowing pit on your bottom 2 rows.' : Waiting for ${oppName}'s move...); } }
async function leaveOnlineRoom(deleteIfWaiting = true) { if (fb.unsubRoom) { fb.unsubRoom();
fb.unsubRoom = null; } if (deleteIfWaiting && state.online && state.online.myPlayer === 1 &&
fb.ready) { try { await deleteDoc(getRoomDocRef(state.online.roomId)); } catch (e) {} }
state.online = null; document.getElementById('onlineMatchBar').classList.add('hidden');
document.getElementById('waitingRoomCard').classList.add('hidden');
document.getElementById('onlineLobbyControls').classList.remove('hidden'); }
function getInviteURL(roomId) { return ${window.location.href.split('?')[0]}?
room=${encodeURIComponent(roomId)}; }
// Perspective mapping: Guest (Player 2) sees the board rotated 180° so their 2 rows are at the
bottom function displayToCanonical(dr, dc) { if (state.online && state.online.myPlayer === 2)
{ return { r: 3 - dr, c: config.cols - 1 - dc }; } return { r: dr, c: dc }; }
function canonicalToDisplay(r, c) { if (state.online && state.online.myPlayer === 2) { return { dr: 3
- r, dc: config.cols - 1 - c }; } return { dr: r, dc: c }; }
const STONE_LAYOUTS = [ [50, 50], [34, 42], [66, 44], [46, 66], [62, 64], [32, 62], [50, 30], [72,
54], [28, 48], [52, 52], [38, 32], [64, 34] ];
/**
● Strict counter-clockwise sowing strictly within each player's own 2 rows:
● Player 1 (bottom): Row 3 Left->Right (0 -> N-1), wraps up to Row 2 (N-1 -> 0), wraps
down to Row 3 (0).
● Player 2 (top): Row 0 Right->Left (N-1 -> 0), wraps down to Row 1 (0 -> N-1), wraps up
to Row 0 (N-1).
*/ function getNextPit(player, r, c, cols = config.cols) { if (player === 1) { if (r === 3) return c <
cols - 1 ? { r: 3, c: c + 1 } : { r: 2, c: cols - 1 }; return c > 0 ? { r: 2, c: c - 1 } : { r: 3, c: 0 }; } else { if
(r === 0) return c > 0 ? { r: 0, c: c - 1 } : { r: 1, c: 0 }; return c < cols - 1 ? { r: 1, c: c + 1 } : { r: 0, c:
cols - 1 }; } }
function getPlayerRows(player) { return player === 1 ? [2, 3] : [0, 1]; }
function getInnerRow(player) { return player === 1 ? 2 : 1; }
function countPlayerStones(board, player) { let total = 0; for (const r of getPlayerRows(player))
{ for (let c = 0; c < board[r].length; c++) total += board[r][c]; } return total; }
function getLegalMoves(board, player) { const rows = getPlayerRows(player); const cols =
board[0].length; const multi = []; const singleToEmpty = []; const singleAny = [];
for (const r of rows) { for (let c = 0; c < cols; c++) { const count = board[r][c]; if (count >= 2)
{ multi.push({ r, c }); } else if (count === 1) { singleAny.push({ r, c }); const next =
getNextPit(player, r, c, cols); if (board[next.r][next.c] === 0) singleToEmpty.push({ r, c }); } } } if
(multi.length > 0) return multi; if (singleToEmpty.length > 0) return singleToEmpty; return
singleAny; }
//
========================================================================
= // 6. DOM & RENDERING //
========================================================================
= const dom = { rows: [ document.getElementById('row-0'), document.getElementById('row-1'),
document.getElementById('row-2'), document.getElementById('row-3') ], hudCardCount:
document.getElementById('hudCardCount'), hudStreakCount:
document.getElementById('hudStreakCount'), dailyNotifDot:
  document.getElementById('dailyNotifDot'), modeSubtitle:
document.getElementById('modeSubtitle'), compBanner:
document.getElementById('compBanner'), compBannerText:
document.getElementById('compBannerText'), statusBanner:
document.getElementById('statusBanner'), p1Name: document.getElementById('p1Name'),
p2Name: document.getElementById('p2Name'), p1BoardCount:
document.getElementById('p1BoardCount'), p2BoardCount:
document.getElementById('p2BoardCount'), p1CapturedCount:
document.getElementById('p1CapturedCount'), p2CapturedCount:
document.getElementById('p2CapturedCount'), turnDotP1:
document.getElementById('turnDotP1'), turnDotP2: document.getElementById('turnDotP2'),
p1TurnTag: document.getElementById('p1TurnTag'), p2TurnTag:
document.getElementById('p2TurnTag'), equippedSummary:
document.getElementById('equippedSummary') };
function getEquippedStoneObj() { return STONES.find(s => s.id === profile.equippedStone) ||
STONES[0]; }
function getEquippedBoardObj() { return BOARDS.find(b => b.id === profile.equippedBoard) ||
BOARDS[0]; }
function updateHUD() { dom.hudCardCount.textContent = profile.cards;
dom.hudStreakCount.textContent = profile.dailyStreak;
document.getElementById('shopCardBalance').textContent = ð ${profile.cards}
Cards;
const unclaimedDaily = profile.lastClaimDate !== getTodayKey(); const unclaimedQuest =
Object.values(profile.quests).some(q => !q.claimed && q.progress >= q.target);
dom.dailyNotifDot.classList.toggle('hidden', !(unclaimedDaily || unclaimedQuest));
const bObj = getEquippedBoardObj(); const sObj = getEquippedStoneObj();
document.body.setAttribute('data-board', bObj.id); dom.equippedSummary.textContent = $
{bObj.name} • ${sObj.name}; }
function setStatus(msg) { dom.statusBanner.textContent = msg; }
function buildBoardDOM() { document.documentElement.style.setProperty('--cols', config.cols);
for (let dr = 0; dr < 4; dr++) { dom.rows[dr].innerHTML = ''; for (let dc = 0; dc < config.cols; dc++)
{ const pit = document.createElement('button'); pit.type = 'button'; pit.className = 'pit';
pit.addEventListener('click', () => { const { r, c } = displayToCanonical(dr, dc); handlePitClick(r,
c); }); dom.rows[dr].appendChild(pit); } } }
function renderStonesSVG(count) { if (count <= 0) return ''; const stone =
getEquippedStoneObj(); const visible = Math.min(count, STONE_LAYOUTS.length); const
radius = visible <= 3 ? 16 : visible <= 6 ? 13 : 11; let shapes = '';
for (let i = 0; i < visible; i++) { const [cx, cy] = STONE_LAYOUTS[i]; const fill = stone.palette[i %
stone.palette.length]; const stroke = stone.stroke;
if (stone.shape === 'gem') { const pts = ${cx},${cy - radius} ${cx + radius *
0.9},${cy} ${cx},${cy + radius} ${cx - radius * 0.9},${cy}; shapes +=
<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-
width="2" /> <circle cx="${cx - 3}" cy="${cy - 3}" r="${radius *
0.25}" fill="rgba(255,255,255,0.65)" />; } else if (stone.shape === 'seed') { shapes
+= <ellipse cx="${cx}" cy="${cy}" rx="${radius * 1.1}" ry="${radius *
0.76}" transform="rotate(${(i * 35) % 180} ${cx} ${cy})" fill="$
{fill}" stroke="${stroke}" stroke-width="2" /> <circle cx="${cx -
radius * 0.25}" cy="${cy - radius * 0.2}" r="${radius * 0.24}"
fill="rgba(255,255,255,0.48)" />; } else if (stone.shape === 'nugget') { shapes +=
<rect x="${cx - radius * 0.85}" y="${cy - radius * 0.78}" width="$
{radius * 1.7}" height="${radius * 1.56}" rx="${radius * 0.55}"
transform="rotate(${(i * 27) % 90} ${cx} ${cy})" fill="${fill}"
stroke="${stroke}" stroke-width="2" /> <circle cx="${cx - radius *
0.22}" cy="${cy - radius * 0.22}" r="${radius * 0.28}"
fill="rgba(255,255,255,0.65)" />; } else { shapes += <circle cx="${cx}" cy="$
{cy}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-
width="2.1" /> <circle cx="${cx - radius * 0.28}" cy="${cy - radius *
0.28}" r="${radius * 0.34}" fill="rgba(255,255,255,0.42)" />; } } return
<svg class="stones-svg" viewBox="0 0 100 100" aria-hidden="true">$
{shapes}</svg>; }
function getPitEl(r, c) { const { dr, dc } = canonicalToDisplay(r, c); return
dom.rows[dr]?.children[dc] || null; }
function renderBoard(activeHand = null) { if (!state.board.length) return; const myP =
state.online ? state.online.myPlayer : 1; const oppP = myP === 1 ? 2 : 1;
const isHumanTurn = !state.animating && !state.gameOver && ( state.online ?
state.currentPlayer === myP : (state.currentPlayer === 1 || (!state.activeComp && config.mode
=== 'pvp')) );
const legal = (isHumanTurn && !state.awaitingFreePick) ? getLegalMoves(state.board,
state.currentPlayer) : []; const legalSet = new Set(legal.map(m => ${m.r},${m.c}));
for (let r = 0; r < 4; r++) { for (let c = 0; c < config.cols; c++) { const pit = getPitEl(r, c); if (!pit)
continue; const count = state.board[r][c]; pit.classList.remove('valid-p1', 'valid-p2', 'sowing-
active');
if (state.awaitingFreePick && getPlayerRows(oppP).includes(r) && count > 0)
{ pit.classList.add('valid-p2'); } else if (legalSet.has(${r},${c}))
{ pit.classList.add(state.currentPlayer === myP ? 'valid-p1' : 'valid-p2'); }
let handHTML = ''; if (activeHand && activeHand.r === r && activeHand.c === c)
{ pit.classList.add('sowing-active'); if (activeHand.inHand > 0) handHTML = <span
class="hand-badge">✋ ${activeHand.inHand}</span>; }
pit.innerHTML = ${renderStonesSVG(count)} <span class="pit-badge ${count
=== 0 ? 'empty' : ''}">${count}</span> ${handHTML} ; } }
dom.p1BoardCount.textContent = countPlayerStones(state.board, myP);
dom.p2BoardCount.textContent = countPlayerStones(state.board, oppP);
dom.p1CapturedCount.textContent = state.captured[myP]; dom.p2CapturedCount.textContent =
state.captured[oppP];
const p1Active = state.currentPlayer === myP && !state.gameOver; const p2Active =
state.currentPlayer === oppP && !state.gameOver; dom.p1TurnTag.classList.toggle('hidden', !
p1Active); dom.p2TurnTag.classList.toggle('hidden', !p2Active); dom.turnDotP1.className =
p1Active ? 'w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b] shrink-0'
[Truncated "index.html": showing chars 0..79998 of 119469 (truncated=true, totalChars=119469,
nextOffset=79998). Pass {offset: 79998} to file.read() for the next page.]                                                                     
                        
