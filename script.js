/* ==========================================================================
   ============================  EDIT ME  ===================================
   Everything you're likely to want to personalize lives in this one object.
   No other part of this file needs to change for basic edits.
   ========================================================================== */
const CONFIG = {
  recipientName: "Hey betttiiiiiii",

  letter: `heyy betttiiiiiiiii,

Betiiii ❤️

I still can't believe that we actually met on a study app 🦋 It all started with one random message and then you asked for my TG Aur uske baad pata hi nahi chala ki kab tum meri life ka itna important part ban gayi ❤️

From random chats to those late night calls Everything happened so naturally Now talking to you feels like a part of my day Agar ek din bhi tumse properly baat na ho na to pura din thoda incomplete sa lagta hai 🫠

You know what's funny 🤭 Tum itni ziddi ho ki kabhi kabhi mujhe tumhe suarrr bhaaalooooo kutttuiiii chipkali ya dhorrrr bolna padta hai 😋 Aur fir tumhara gussa dekh ke mujhe aur hasi aati hai 🤏🏻❤️

Sometimes I get angry when you don't listen to me 😤 But honestly wo gussa sirf isliye hota hai kyuki tumko dekhne ka mann hota hai mera Aur I care about you a lot ❤️ Fir thodi der baad khud hi samjha leta hu Kyuki tumse zyada important mere liye kuch bhi nahi 🫶🏻

Darling 💌 I just love looking at you Pata nahi kyu but tumhe dekh ke ek alag hi peace milta hai ❤️ Kabhi kabhi kuch bolne ka bhi mann nahi karta Bas tum saamne raho itna hi enough lagta hai 🧿

Sweetheart 💗 You became my comfort without even trying Ab koi bhi achhi ya buri baat ho Sabse pehle tumhari hi yaad aati hai ❤️

Cutuu 🤍 I know I'm not perfect Main overthink bhi karta hu Gussa bhi karta hu Aur tumhe bahut tang bhi karta hu 🤭 Lekin ek cheez kabhi change nahi hogi Main hamesha tumhari care karunga ❤️

Aur haan betiiii ❤️ Agar kabhi humari fights ho bhi jaye to solve kar lenge Hum dono se bada kabhi ego nahi hona chahiye 🫶🏻

Bas itna yaad rakhna 💌

You are my favourite person ❤️ Aur jitna main tumhe chidhata hu na Usse hazaar guna zyada tumhari care karta hu 🤏🏻

Now be a good girl and thodi si meri baat bhi sun liya karo 😋 Nahi to fir se suarrrr bhaaalooooo kutttuiiii chipkali dhorrrr sunna padega 🤭

Take care meri darling ❤️

Tumhari eye  💋

i loveeeeee youuuuuuuu sooooooooo muchhhhhhhhhh

`,

  memories: [
    { title: "The Day We Married", desc: "Still can't believe how that turned into this.", img: "assets/photos/aaashhiiiii11.jpeg" },
    { title: "you art", desc: "10/10, dekho khud bhaalooo ho or meko bta rhe ", img: "assets/photos/aasshiiii 14.jpeg" },
    { title: "bhookad aashly", desc: "dekho ek din tum mujhe kha gye the bettttiiiiiii.", img: "assets/photos/aashii 12.jpeg" }
  ],

  quiz: [
    { q: "whos more funny?", a: "Me", b: "You" },
    { q: "Who loves more?", a: "Me", b: "You" },
    { q: "Who is more caring?", a: "Me", b: "You" },
    { q: "Who is suar ?", a: "Me", b: "You" }
  ],

  reasons: [
    { icon: "✨", text: "You make ordinary days feel a little special." },
    { icon: "🌷", text: "tumm mujhe nhi bolte ho bhottttttt" },
    { icon: "💫", text: "tum mujhe gussa dilate ho pr pyaar bhi krte ho " },
    { icon: "🍃", text: "tummm cuuttttttuuuu piiigggguuuuu suarrrr" },
    { icon: "🎈", text: "hotttttytt sexyyyyyyyy aashlyyy" },
    { icon: "🌙", text: "You're my honewali biwiiiii i ." }
  ],

  thankYouMessage: " !! i loveeeeeeeeeeeee youuuuuuuuuuuuuu betttiiiiiiiiiiiii !!."
};

/* ==========================================================================
   NAVIGATION / HISTORY
   ========================================================================== */
const screens = Array.from(document.querySelectorAll('.screen'));
const app = document.getElementById('app');
const backBtn = document.getElementById('backBtn');
let historyStack = [];
let current = null;

function getScreen(name){ return document.getElementById('page-' + name); }

function goTo(name, { record = true } = {}){
  const next = getScreen(name);
  if(!next) return;
  const prev = current ? getScreen(current) : null;

  if(prev === next) return;

  if(record && current) historyStack.push(current);
  current = name;
  backBtn.classList.toggle('visible', historyStack.length > 0);

  if(prev){
    gsap.to(prev, {
      opacity: 0, filter: 'blur(12px)', scale: .97, duration: .45, ease: 'power2.in',
      onComplete: () => {
        prev.classList.remove('active');
        prev.style.opacity = ''; prev.style.filter=''; prev.style.transform='';
        showNext(next);
      }
    });
  } else {
    showNext(next);
  }
}

function showNext(next){
  next.classList.add('active');
  gsap.fromTo(next,
    { opacity: 0, filter: 'blur(14px)', scale: 1.03 },
    { opacity: 1, filter: 'blur(0px)', scale: 1, duration: .65, ease: 'power3.out' }
  );
  onEnterPage(next.dataset.page);
}

backBtn.addEventListener('click', () => {
  if(historyStack.length === 0) return;
  const prevName = historyStack.pop();
  const targetIsFinal = current;
  current = null; // force transition
  goTo(prevName, { record:false });
  backBtn.classList.toggle('visible', historyStack.length > 0);
});

document.querySelectorAll('[data-nav]').forEach(btn=>{
  btn.addEventListener('click', () => goTo(btn.dataset.nav));
});

/* Per-page setup that should run once when a page becomes visible */
const pageInitialized = {};
function onEnterPage(name){
  if(name === 'gallery' && !pageInitialized.gallery){ pageInitialized.gallery = true; loadGallery(); }
  if(name === 'memories' && !pageInitialized.memories){ pageInitialized.memories = true; renderMemories(); }
  if(name === 'reasons' && !pageInitialized.reasons){ pageInitialized.reasons = true; renderReasons(); }
  if(name === 'quiz' && !pageInitialized.quiz){ pageInitialized.quiz = true; initQuiz(); }
  if(name === 'celebration'){ launchConfetti(); }
}

/* ==========================================================================
   APPLY EDITABLE TEXT
   ========================================================================== */
document.querySelectorAll('[data-editable]').forEach(el=>{
  const key = el.dataset.editable;
  if(CONFIG[key] !== undefined) el.textContent = CONFIG[key];
});

/* ==========================================================================
   LOADER
   ========================================================================== */
window.addEventListener('load', () => {
  const fill = document.getElementById('loaderFill');
  gsap.to(fill, { width: '100%', duration: 1.1, ease: 'power1.inOut' });
  setTimeout(() => {
    const loader = document.getElementById('loader');
    gsap.to(loader, {
      opacity: 0, duration: .6, ease: 'power2.out',
      onComplete: () => { loader.style.display = 'none'; goTo('welcome', { record:false }); }
    });
  }, 1300);
});

/* ==========================================================================
   CUSTOM CURSOR
   ========================================================================== */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = innerWidth/2, mouseY = innerHeight/2;
let ringX = mouseX, ringY = mouseY;
window.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
});
(function animateRing(){
  ringX += (mouseX - ringX) * .18;
  ringY += (mouseY - ringY) * .18;
  cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
  requestAnimationFrame(animateRing);
})();
document.addEventListener('mouseover', e => {
  if(e.target.closest('button, a, .photo-card, .envelope')) cursorRing.classList.add('hovering');
});
document.addEventListener('mouseout', e => {
  if(e.target.closest('button, a, .photo-card, .envelope')) cursorRing.classList.remove('hovering');
});

/* Parallax on ambient glow layers */
window.addEventListener('mousemove', e => {
  const px = (e.clientX / innerWidth - .5);
  const py = (e.clientY / innerHeight - .5);
  gsap.to('.glow-a', { x: px * 30, y: py * 30, duration: 1.2, ease:'power2.out' });
  gsap.to('.glow-b', { x: px * -24, y: py * -24, duration: 1.2, ease:'power2.out' });
  gsap.to('.glow-c', { x: px * 18, y: py * -18, duration: 1.2, ease:'power2.out' });
});

/* ==========================================================================
   FLOATING BUTTERFLIES
   ========================================================================== */
const butterflyLayer = document.getElementById('butterflyLayer');
const BUTTERFLY_COUNT = window.innerWidth < 640 ? 5 : 9;
for(let i=0;i<BUTTERFLY_COUNT;i++){
  const b = document.createElement('div');
  b.className = 'butterfly';
  b.textContent = '🦋';
  b.style.left = Math.random()*100 + 'vw';
  b.style.top = Math.random()*100 + 'vh';
  b.style.fontSize = (14 + Math.random()*16) + 'px';
  butterflyLayer.appendChild(b);
  animateButterfly(b);
}
function animateButterfly(el){
  const duration = 8 + Math.random()*10;
  const x = Math.random()*innerWidth;
  const y = Math.random()*innerHeight;
  const rot = (Math.random()*40 - 20);
  gsap.to(el, {
    x, y, rotation: rot, duration, ease: 'sine.inOut',
    onComplete: () => animateButterfly(el)
  });
  gsap.to(el, { y: '+=14', duration: 1.6 + Math.random(), yoyo:true, repeat:-1, ease:'sine.inOut' });
}

/* Occasional floating hearts */
setInterval(() => {
  const h = document.createElement('div');
  h.className = 'floating-heart';
  h.textContent = '💗';
  h.style.left = (10 + Math.random()*80) + 'vw';
  h.style.top = '100vh';
  document.body.appendChild(h);
  gsap.to(h, {
    y: -innerHeight - 100, x: (Math.random()*60-30), opacity:0, rotation: Math.random()*40-20,
    duration: 6 + Math.random()*3, ease:'power1.out',
    onComplete: () => h.remove()
  });
}, 3200);

/* ==========================================================================
   AMBIENT PARTICLES (canvas)
   ========================================================================== */
(function particles(){
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particlesArr = [];
  function resize(){ canvas.width = innerWidth; canvas.height = innerHeight; }
  resize(); window.addEventListener('resize', resize);
  const count = window.innerWidth < 640 ? 26 : 48;
  for(let i=0;i<count;i++){
    particlesArr.push({
      x: Math.random()*canvas.width, y: Math.random()*canvas.height,
      r: Math.random()*1.8 + .6, vy: Math.random()*.3 + .08,
      vx: (Math.random()-.5)*.15, a: Math.random()*.5+.2
    });
  }
  function tick(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particlesArr.forEach(p=>{
      p.y -= p.vy; p.x += p.vx;
      if(p.y < -5) p.y = canvas.height + 5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,255,255,${p.a})`;
      ctx.shadowColor = 'rgba(200,170,255,0.8)';
      ctx.shadowBlur = 6;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ==========================================================================
   RUNAWAY BUTTON (used on "NOT YET" and "NO")
   ========================================================================== */
function makeRunaway(btn, container){
  function moveAwayFrom(clientX, clientY){
    const rect = container.getBoundingClientRect();
    const bw = btn.offsetWidth, bh = btn.offsetHeight;
    const maxX = rect.width - bw - 10;
    const maxY = rect.height - bh - 10;
    let x = Math.random()*Math.max(maxX,10);
    let y = Math.random()*Math.max(maxY,10);
    gsap.to(btn, { x, y, duration: .35, ease:'power3.out' });
  }
  btn.addEventListener('mousemove', () => {
    moveAwayFrom();
  });
  btn.addEventListener('mouseenter', () => moveAwayFrom());
  btn.addEventListener('touchstart', (e) => { e.preventDefault(); moveAwayFrom(); }, { passive:false });
  btn.addEventListener('click', (e) => { e.preventDefault(); moveAwayFrom(); });
  container.style.position = 'relative';
  btn.style.position = 'relative';
}
makeRunaway(document.getElementById('notYetBtn'), document.getElementById('runawayRow'));
makeRunaway(document.getElementById('noBtn'), document.getElementById('finalRow'));

/* ==========================================================================
   PAGE 3 — GALLERY (auto-loads from assets/photos/photos.json)
   ========================================================================== */
async function loadGallery(){
  const grid = document.getElementById('galleryGrid');
 let list=[
  
  "aashi1.jpeg",
  "aashiii2.jpeg",
  "aashiii3.jpeg",
  "aashiii4.jpeg",
  "aashiii5.jpeg",
  "aashiii6.jpeg",
  "aashiii7.jpeg",
  "aashiii8.jpeg",
  "aaashii10.jpeg",
  "aasshiiii 13.jpeg",
  "aasshlyyy 2.jpeg",
  "aashlyy 3.jpeg",
  "aashly4.jpeg",
  "asshly5.jpeg",
  "AASSHLYY 6.jpeg"
  ];
  if(!list.length){
    grid.innerHTML = `<div class="photo-missing">Drop images into assets/photos/ and list their filenames in photos.json</div>`;
    return;
  }
  grid.innerHTML = '';
  list.forEach((filename, i) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    const img = document.createElement('img');
    img.src = 'assets/photos/' + filename;
    img.alt = 'A shared memory';
    img.loading = 'lazy';
    img.onerror = () => { card.innerHTML = `<div class="photo-missing">${filename} not found</div>`; };
    card.appendChild(img);
    card.addEventListener('click', () => openLightbox(img.src));
    grid.appendChild(card);
    gsap.fromTo(card, { opacity:0, y:24, scale:.94 }, { opacity:1, y:0, scale:1, duration:.5, delay: i*0.06, ease:'power2.out' });
  });
}
function openLightbox(src){
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  lb.classList.add('active');
  gsap.fromTo('#lightboxImg', { scale:.85, opacity:0 }, { scale:1, opacity:1, duration:.4, ease:'power2.out' });
}
document.getElementById('lightboxClose').addEventListener('click', () => {
  document.getElementById('lightbox').classList.remove('active');
});
document.getElementById('lightbox').addEventListener('click', (e) => {
  if(e.target.id === 'lightbox') e.currentTarget.classList.remove('active');
});

/* ==========================================================================
   PAGE 4 — MEMORY CARDS
   ========================================================================== */
function renderMemories(){
  const grid = document.getElementById('memoryGrid');
  grid.innerHTML = '';
  CONFIG.memories.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.innerHTML = `
      <img class="m-img" src="${m.img}" alt="${m.title}" loading="lazy"
           onerror="this.style.display='none'">
      <div class="m-body">
        <h3>${m.title}</h3>
        <p>${m.desc}</p>
      </div>`;
    grid.appendChild(card);
    gsap.fromTo(card, { opacity:0, y:24 }, { opacity:1, y:0, duration:.5, delay:i*0.08, ease:'power2.out' });
  });
}

/* ==========================================================================
   PAGE 5 — LETTER (envelope + typewriter)
   ========================================================================== */
const envelope = document.getElementById('envelope');
const letterTextEl = document.getElementById('letterText');
const tapHint = document.getElementById('tapHint');
let letterOpened = false;
envelope.addEventListener('click', () => {
  if(letterOpened) return;
  letterOpened = true;
  envelope.classList.add('open');
  gsap.to(tapHint, { opacity: 0, duration: .3 });
  setTimeout(typewriter, 700);
});
function typewriter(){
  const full = CONFIG.letter;
  letterTextEl.textContent = '';
  let i = 0;
  const speed = 22;
  (function step(){
    if(i <= full.length){
      letterTextEl.textContent = full.slice(0, i);
      i++;
      letterTextEl.parentElement.scrollTop=letterTextEl.parentElement.scrollHeight
      setTimeout(step, speed);
    } else {
      const nextBtn = document.getElementById('letterNextBtn');
      gsap.to(nextBtn, { opacity: 1, pointerEvents:'auto', duration: .6 });
    }
  })();
}

/* ==========================================================================
   PAGE 6 — QUIZ
   ========================================================================== */
let quizIndex = 0;
function initQuiz(){
  quizIndex = 0;
  showQuizQuestion();
}
function showQuizQuestion(){
  const total = CONFIG.quiz.length;
  const item = CONFIG.quiz[quizIndex];
  document.getElementById('quizProgress').textContent = `question ${quizIndex+1} of ${total}`;
  document.getElementById('quizQuestion').textContent = item.q;
  document.getElementById('quizReaction').textContent = '';
  const opts = document.querySelectorAll('.quiz-opt');
  opts[0].textContent = item.a;
  opts[1].textContent = item.b;
  gsap.fromTo('.quiz-card', { opacity:.3, y:10 }, { opacity:1, y:0, duration:.4 });
}
document.querySelectorAll('.quiz-opt').forEach(btn=>{
  btn.addEventListener('click', () => {
    const reactions = ["Cute answer 🤍", "Noted!", "Haha, fair.", "I love that for you.", "Interesting choice 👀"];
    document.getElementById('quizReaction').textContent = reactions[Math.floor(Math.random()*reactions.length)];
    setTimeout(() => {
      quizIndex++;
      if(quizIndex < CONFIG.quiz.length){
        showQuizQuestion();
      } else {
        goTo('reasons');
      }
    }, 650);
  });
});

/* ==========================================================================
   PAGE 7 — REASONS
   ========================================================================== */
function renderReasons(){
  const grid = document.getElementById('reasonsGrid');
  grid.innerHTML = '';
  CONFIG.reasons.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.innerHTML = `<div class="reason-icon">${r.icon}</div><p>${r.text}</p>`;
    grid.appendChild(card);
    gsap.fromTo(card, { opacity:0, y:20, scale:.9 }, { opacity:1, y:0, scale:1, duration:.5, delay:i*0.07, ease:'back.out(1.6)' });
  });
}

/* ==========================================================================
   CELEBRATION — confetti
   ========================================================================== */
let confettiRan = false;
function launchConfetti(){
  if(confettiRan) return;
  confettiRan = true;
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth; canvas.height = innerHeight;
  const colors = ['#ff9ec7','#b28dff','#cfeaff','#f3c98b','#ffd9e8'];
  const pieces = Array.from({length: 140}, () => ({
    x: Math.random()*canvas.width,
    y: -20 - Math.random()*canvas.height,
    r: 4 + Math.random()*5,
    c: colors[Math.floor(Math.random()*colors.length)],
    vy: 2 + Math.random()*3,
    vx: (Math.random()-.5)*2,
    rot: Math.random()*360,
    vr: (Math.random()-.5)*8
  }));
  let frames = 0;
  function tick(){
    frames++;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p=>{
      p.y += p.vy; p.x += p.vx; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.6);
      ctx.restore();
    });
    if(frames < 260) requestAnimationFrame(tick);
    else ctx.clearRect(0,0,canvas.width,canvas.height);
  }
  tick();
}

/* ==========================================================================
   MUSIC + MUTE
   ========================================================================== */
const bgMusic = document.getElementById('bgMusic');
const muteBtn = document.getElementById('muteBtn');
let musicStarted = false;
let muted = false;
function tryStartMusic(){
  if(musicStarted) return;
  musicStarted = true;
  bgMusic.volume = 0.35;
  bgMusic.play().catch(()=>{ /* autoplay may be blocked until user gesture */ });
}
document.body.addEventListener('click', tryStartMusic, { once:true });
muteBtn.addEventListener('click', () => {
  muted = !muted;
  bgMusic.muted = muted;
  document.getElementById('soundOnIcon').style.display = muted ? 'none' : 'block';
  document.getElementById('soundOffIcon').style.display = muted ? 'block' : 'none';
});

/* ==========================================================================
   DARK / LIGHT TOGGLE
   ========================================================================== */
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('sunIcon').style.display = isDark ? 'block' : 'none';
  document.getElementById('moonIcon').style.display = isDark ? 'none' : 'block';
});
