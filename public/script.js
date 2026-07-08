const cursor = document.querySelector('.cursor-glow');
let cx = innerWidth / 2, cy = innerHeight / 2;
let tx = cx, ty = cy;
window.addEventListener('pointermove', (e) => {
  tx = e.clientX; ty = e.clientY;
  cursor.style.opacity = '1';
});
function cursorLoop(){
  cx += (tx - cx) * 0.12;
  cy += (ty - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top = cy + 'px';
  requestAnimationFrame(cursorLoop);
}
cursorLoop();

const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.16 });
reveals.forEach(el => io.observe(el));

const heroCard = document.querySelector('.hero-card');
if (heroCard) {
  heroCard.addEventListener('pointermove', (e) => {
    const r = heroCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    heroCard.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  heroCard.addEventListener('pointerleave', () => {
    heroCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

const buttons = document.querySelectorAll('.magnetic');
buttons.forEach(btn => {
  btn.addEventListener('pointermove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * .12}px, ${y * .18}px)`;
  });
  btn.addEventListener('pointerleave', () => btn.style.transform = 'translate(0,0)');
});

const lines = [
  '> waking root vault...',
  '> locating major oak: sherwood forest',
  '> robin hood hideout: CONFIRMED',
  '> sheriff firewall detected: BYPASSED',
  '> hollow trunk cold wallet: OPEN',
  '> syncing outlaw bank to chain...',
  '> minting $OAK legend layer...',
  '> merry men nodes: ONLINE',
  '> no king / no sheriff / green candles',
  '> $OAK protocol: THE FOREST REMEMBERS'
];
const terminal = document.getElementById('terminalText');
let li = 0, ci = 0;
function typeTerminal(){
  if (!terminal) return;
  if (li >= lines.length) return;
  terminal.textContent += lines[li][ci] || '';
  ci++;
  if (ci > lines[li].length) {
    terminal.textContent += '\n';
    li++; ci = 0;
    setTimeout(typeTerminal, 460);
  } else {
    setTimeout(typeTerminal, 22 + Math.random() * 34);
  }
}
setTimeout(typeTerminal, 650);

const canvas = document.getElementById('leafCanvas');
const ctx = canvas.getContext('2d');
let leaves = [];
function resize(){
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
function makeLeaf(resetY = false){
  return {
    x: Math.random() * innerWidth,
    y: resetY ? -20 - Math.random() * innerHeight : Math.random() * innerHeight,
    size: 4 + Math.random() * 9,
    speed: .35 + Math.random() * 1.05,
    drift: -0.5 + Math.random(),
    rot: Math.random() * Math.PI,
    spin: -.025 + Math.random() * .05,
    alpha: .28 + Math.random() * .48
  };
}
function seedLeaves(){
  leaves = Array.from({ length: Math.min(80, Math.floor(innerWidth / 16)) }, () => makeLeaf());
}
function drawLeaf(l){
  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.rotate(l.rot);
  ctx.globalAlpha = l.alpha;
  ctx.fillStyle = '#c8ff00';
  ctx.beginPath();
  ctx.ellipse(0, 0, l.size, l.size * .38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
function leafLoop(){
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  leaves.forEach(l => {
    l.x += l.drift + Math.sin(l.y * .015) * .32;
    l.y += l.speed;
    l.rot += l.spin;
    if (l.y > innerHeight + 30 || l.x < -40 || l.x > innerWidth + 40) Object.assign(l, makeLeaf(true));
    drawLeaf(l);
  });
  requestAnimationFrame(leafLoop);
}
resize(); seedLeaves(); leafLoop();
addEventListener('resize', () => { resize(); seedLeaves(); });
