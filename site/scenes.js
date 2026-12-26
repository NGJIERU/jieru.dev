// Scroll animations. Each scene is a tall section with a pinned screen; p runs 0 to 1 as you scroll through it.
{
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const part = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

function captions(scene, p, cuts) {
  scene.querySelectorAll('.caps h2').forEach((h, i, all) => {
    const a = i ? part(p, cuts[i-1], cuts[i-1] + .035) : 1, z = i < all.length - 1 ? part(p, cuts[i] - .045, cuts[i]) : 0;
    h.style.opacity = a * (1 - z);
    h.style.transform = `translateY(${(1 - a) * 24 - z * 24}px)`;
  });
}

// Scene 1: 50 withdrawals of 100, balance 1,000
const ORDER = [3, 28, 14, 41, 9, 34, 20, 47, 24, 37]; // which ten get paid, in order
const rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
$('chips').innerHTML = '<i>100</i>'.repeat(50);
const chips = [...$('chips').children], turn = k => .31 + k * .034;
function race(p) {
  const box = $('chips').parentElement, w = box.clientWidth, h = box.clientHeight, W = Math.min(w - 36, 760);
  const top = h * .36 + $('num').offsetHeight + 56, room = h - top - 36;
  const gap = Math.min(12, W * .014), cw = Math.min((W - gap * 9) / 10, ((room - gap * 4) / 5) * 1.5), ch = cw / 1.5;
  const G = cw * 10 + gap * 9;                                                   // the grid of 50
  const fw = Math.min((W - 56) / 5, ((room - 14) / 2) * 1.5, 132), fh = fw / 1.5; // the final ten
  const end = part(p, .72, .86); let paid = 0;
  chips.forEach((c, i) => {
    const k = ORDER.indexOf(i), come = part(p, rnd(i) * .09, .12 + rnd(i) * .1), on = k >= 0 && p >= turn(k);
    if (on) paid++;
    let x = (w - G) / 2 + (i % 10) * (cw + gap) + cw / 2, y = top + Math.floor(i / 10) * (ch + gap) + ch / 2, s = cw / fw, o = come;
    x += (1 - come) * (rnd(i + 50) - .5) * w * 1.1; y += (1 - come) * h * (.35 + rnd(i + 80) * .3);
    if (on) s *= 1 + .16 * (1 - clamp((p - turn(k)) / .05));
    if (k >= 0) { x = mix(x, w / 2 + (k % 5 - 2) * (fw + 14), end); y = mix(y, top + fh / 2 + Math.floor(k / 5) * (fh + 14), end); s = mix(s, 1, end); }
    else { o *= 1 - part(p, .70, .80); s *= 1 - part(p, .70, .80) * .3; }
    c.classList.toggle('paid', on);
    Object.assign(c.style, {width:fw + 'px', height:fh + 'px', fontSize:fw * .27 + 'px', opacity:o, transform:`translate(${x - fw / 2}px,${y - fh / 2}px) scale(${s})`});
  });
  $('num').textContent = (1000 - paid * 100).toLocaleString('en-US');
  captions($('wallet'), p, [.29, .72]);
}

// Scene 2: which material the tutor may read
const MATERIAL = [['Lecture 4: Searching','Approved',1],['Random blog post','Not approved',0],['Sorting explained','Approved',0],
  ['Unknown upload','Not approved',0],['Binary search in pictures','Approved',1],['Intro to databases','Approved',0],
  ['Linked lists lab','Approved',0],['Notes on halving','Approved',1],['Unchecked video','Not approved',0]];
$('cards').innerHTML = MATERIAL.map(([t, s]) => `<li class="${s === 'Approved' ? '' : 'no'}">${t}<small>${s}</small></li>`).join('');
const cards = [...$('cards').children];
function tutor(p) {
  const end = part(p, .72, .80);
  cards.forEach((c, i) => {
    const [, s, pick] = MATERIAL[i], ok = s === 'Approved';
    const come = part(p, .05 + i * .012, .14 + i * .012), drop = ok ? 0 : part(p, .30 + i * .006, .40 + i * .006), fade = ok && !pick ? part(p, .50, .58) : 0, grow = pick ? part(p, .52, .60) : 0;
    c.style.opacity = come * (1 - drop) * (1 - fade * .7) * (1 - end);
    c.style.transform = `translateY(${(1 - come) * 50 - end * 30}px) scale(${1 - drop * .15 + grow * .03 - fade * .04})`;
    c.classList.toggle('on', grow > .5);
  });
  const b = part(p, .80, .89);
  $('bot').style.opacity = b; $('bot').style.transform = `translateY(${(1 - b) * 40}px)`;
  captions($('lms'), p, [.26, .48, .76]);
}

// Drive everything from the scroll position, slightly smoothed
const scenes = [[$('wallet'), race, 0], [$('lms'), tutor, 0]];
let busy = false;
function frame() {
  let more = false;
  for (const s of scenes) {
    const box = s[0].getBoundingClientRect(), goal = still.matches ? 1 : clamp(-box.top / Math.max(1, box.height - innerHeight));
    const near = box.top < innerHeight && box.bottom > 0;
    s[2] = near && !still.matches ? s[2] + (goal - s[2]) * .16 : goal;
    if (Math.abs(goal - s[2]) > .0004) more = true; else s[2] = goal;
    if (near || !s[3]) { s[1](s[2]); s[3] = true; }
  }
  $('win').style.transform = still.matches ? '' : `scale(${mix(.9, 1, clamp(scrollY / (innerHeight * .5)))})`;
  if (more) requestAnimationFrame(frame); else busy = false;
}
const kick = () => { if (!busy) { busy = true; requestAnimationFrame(frame); } };
addEventListener('scroll', kick, {passive:true}); addEventListener('resize', kick); still.addEventListener('change', kick);
document.fonts?.ready.then(kick); kick();
}
