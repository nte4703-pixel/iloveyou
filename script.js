/* ====== EDIT THESE ====== */
const CONFIG = {
  name: "Beautiful",              // her name or nickname
  subtitle: "Do you even know how cute you are?",
  compliments: [
    "You look adorable",
    "You have the sweetest vibe",
    "You make things feel lighter",
    "You are naturally charming",
    "You make everything feel more special"
  ],
  note: [
    "I just wanted to tell you something… you really are special in a way that’s hard to explain.",
    "There’s a softness in the way you talk, a sweetness in the way you smile, and something genuine about you that just feels good to be around.",
    "You don’t try to be anything extra. You’re just you, and that’s what makes you so lovely."
  ],
  final: "Happy monthsary, my baby",
  monthsary: "2026-12-17"        // YYYY-MM-DD
};
/* ======================== */

const $ = id => document.getElementById(id);
const screens = [...document.querySelectorAll('.screen')];
let cur = 0;
function go(i){
  screens[cur].classList.remove('on'); cur = i; screens[cur].classList.add('on');
  if(i===1) measure();
  if(i===4) finale();
}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{ if(!b.disabled) go(cur+1) }));

$('hey').innerHTML = '';
('Hi ' + CONFIG.name).split('').forEach((c,i)=>{
  const s = document.createElement('span'); s.className='ch'; s.textContent = c === ' ' ? '\u00a0' : c;
  s.style.animationDelay = (0.7 + i*0.06) + 's'; $('hey').appendChild(s);
});
setTimeout(()=>hearts(6), 1300);
$('sub').textContent = CONFIG.subtitle;

/* cuteness meter */
function measure(){
  let p = 0; $('warn').textContent = ''; $('fill').style.width = $('over').style.width = '0%';
  const t = setInterval(()=>{
    p += 2; $('pct').textContent = p + '%';
    $('fill').style.width = Math.min(p,100) + '%';
    $('over').style.width = Math.max(p-100,0) + '%';
    if(p > 100) $('warn').textContent = '⚠️ WARNING: TOO CUTE TO HANDLE';
    if(p >= 150){ clearInterval(t); hearts(); setTimeout(()=>go(2),1400); }
  }, 45);
}

/* tap to reveal */
let opened = 0;
CONFIG.compliments.forEach(txt=>{
  const b = document.createElement('button'); b.className='line'; b.innerHTML='<i class="hrt"></i>';
  b.addEventListener('click',()=>{
    if(b.classList.contains('open')) return;
    if(b.classList.contains('popping')) return;
    b.classList.add('popping'); hearts(4);
    setTimeout(()=>{ b.classList.remove('popping'); b.classList.add('open'); b.textContent = txt; }, 500);
    if(++opened === CONFIG.compliments.length){ $('see').disabled = false; $('see').style.opacity = 1; }
  });
  $('lines').appendChild(b);
});

/* envelope */
const paras = CONFIG.note.map(t=>{
  const p=document.createElement('p'), a=document.createElement('span'), b=document.createElement('span');
  b.style.visibility='hidden'; b.textContent=t; p.append(a,b); $('noteText').appendChild(p);
  return {a,b,t};
});
function typeNote(){
  const btn = $('note').querySelector('.btn'); btn.style.visibility='hidden';
  let pi=0, ci=0;
  (function tick(){
    if(pi >= paras.length){ btn.style.visibility='visible'; return; }
    const P = paras[pi]; ci++;
    P.a.textContent = P.t.slice(0,ci); P.b.textContent = P.t.slice(ci);
    if(ci >= P.t.length){ pi++; ci=0; setTimeout(tick,100); } else setTimeout(tick,8);
  })();
}
let ac;
function blip(){
  if(!ac) return;
  try{
    const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
    o.type='triangle'; o.frequency.value = 650 + Math.random()*350;
    g.gain.setValueAtTime(.05,t); g.gain.exponentialRampToValueAtTime(.0001,t+.05);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+.06);
  }catch(e){}
}
$('env').addEventListener('click',()=>{
  const e = $('env'); if(e.classList.contains('open')) return;
  try{ ac = ac || new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); }catch(err){}
  e.classList.add('open');
  setTimeout(()=>{ e.hidden = true; $('note').hidden = false; $('note').classList.add('enter'); hearts(8); typeNote(); }, 800);
});
$('more').addEventListener('click',()=>{
  const n = $('note'); if(n.classList.contains('leave')) return;
  $('more').classList.add('pop'); hearts(14);
  setTimeout(()=>n.classList.add('leave'), 350);
  setTimeout(()=>go(4), 950);
});

/* finale */
function finale(){
  $('final').textContent = CONFIG.final;
  $('count').innerHTML = 'You’ll always be special to me, I love you so much <i class="hrt"></i>';
  hearts(14);
}

function hearts(n=12){
  for(let i=0;i<n;i++){
    const h = document.createElement('div'); h.className='heart'; h.innerHTML = '<i class="hrt"></i>';
    h.style.left = Math.random()*100 + 'vw'; h.style.fontSize = 16 + Math.random()*20 + 'px';
    h.style.animationDuration = 3 + Math.random()*3 + 's'; h.style.animationDelay = Math.random()*.8 + 's';
    document.body.appendChild(h); setTimeout(()=>h.remove(), 7500);
  }
}