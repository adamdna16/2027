/* عدّل كل الأسماء والرسائل والملفات والرابط من هنا */
const CONFIG = {
  guests: {
    rena: {
      names: ["رينا", "Rena", "Reina"],
      displayName: "رينا",
      message: "إزيك يا رينا، عاملة إيه؟ مبروك 2027، ويا رب نكملها سوا. ربنا يخليكي ليا ويخليني ليكي، ولو كنت زعلتك قبل كده غصب عني متزعليش مني. وربنا معاكي في مذاكرتك. يلا بايييييييييييييييييي",
      
      scenes: ["heart", "video", "flip", "letter", "outro"]
    },
    cross: {
      names: ["معاذ", "كروس", "Cross", "Kross"],
      displayName: "معاذ",
      message: "إزيك يا معاذ، عامل إيه؟ مبروك 2027. ولو كنت زعلتك قبل كده حقك عليا. وعاش عليك، دبلجتك أسطورية وصوتك جميل. وبلاش تفكر في الاعتزال تاني؛ إنت موهوب وعندك صوت مميز، وكمل في الدبلجة ومتسيبش الحاجة اللي بتحبها. إحنا مستمتعين بشغلك ومستنيين منك أحلى أدوار. يلا يا بطل",
      scenes: ["heart", "video", "studio", "message", "you", "outro"]
    },
    mohamed: {
      names: ["محمد", "Mohamed", "Mohammed", "Muhammad"],
      displayName: "محمد",
      message: "كانت سنة جميلة، واتعلمت فيها الشطرنج وبقيت أسطورة وبتكسبني يا لعيب. ربنا يخلينا لبعض في السنة الجديدة وما نبعدش عن بعض يا حبيبي",
      whatsapp: "https://wa.me/201080627690?text=%D9%8A%D9%84%D8%A7",
      scenes: ["heart", "video", "chess", "message", "whatsapp"]
    }
  }
};
const $ = (selector) => document.querySelector(selector);
const welcome = $("#welcome"), journey = $("#journey"), content = $("#content"), heartLayer = $("#heart-layer");
let guest = null, step = 0;
function normalizeName(value) { return value.trim().replace(/\s+/g, "").toLowerCase().replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه"); }
function findGuest(value) { const normalized = normalizeName(value); for (const [key, data] of Object.entries(CONFIG.guests)) if (data.names.some(name => normalizeName(name) === normalized)) return { key, ...data }; return null; }
$("#guest-form").addEventListener("submit", event => {
  event.preventDefault();
  const found = findGuest($("#guest-name").value);
  if (!found) { $("#guest-error").textContent = "الاسم ده مش في قايمة المعازيم، جرّب تاني 💛"; $("#guest-name").focus(); return; }
  guest = found; step = 0; $("#guest-error").textContent = ""; configureGuestMusic();
  welcome.classList.remove("active"); journey.classList.add("active");
  $("#journey-label").textContent = `رحلة ${guest.displayName} في 2027 ✨`;
  renderStep(); launchFireworkBurst();
});
$("#restart-top").addEventListener("click", restart); $("#restart-bottom").addEventListener("click", restart);
const musicPlayer = $("#music-player"), musicToggle = $("#music-toggle"), musicStatus = $("#music-status"), renaAudio = $("#rena-audio");
function stopMelody(){ renaAudio.pause(); }
async function configureGuestMusic(){
  stopMelody();
  musicPlayer.hidden = guest.key !== "rena";
  if(guest.key !== "rena") return;
  try { await renaAudio.play(); musicStatus.textContent = "الأغنية شغالة"; musicToggle.textContent = "إيقاف الأغنية"; musicToggle.setAttribute("aria-pressed","true"); }
  catch(_) { musicStatus.textContent = "اضغطي تشغيل لبدء الأغنية"; musicToggle.textContent = "تشغيل الأغنية"; musicToggle.setAttribute("aria-pressed","false"); }
}
musicToggle.addEventListener("click", async()=>{
  if(!renaAudio.paused){renaAudio.pause();musicStatus.textContent="الأغنية متوقفة";musicToggle.textContent="تشغيل الأغنية";musicToggle.setAttribute("aria-pressed","false");}
  else {try{await renaAudio.play();musicStatus.textContent="الأغنية شغالة";musicToggle.textContent="إيقاف الأغنية";musicToggle.setAttribute("aria-pressed","true");}catch(_){musicStatus.textContent="تعذر تشغيل الملف الصوتي";}}
});
renaAudio.addEventListener("ended",()=>{musicStatus.textContent="انتهت الأغنية";musicToggle.textContent="تشغيل الأغنية";musicToggle.setAttribute("aria-pressed","false");});
function restart() { stopMelody(); musicPlayer.hidden=true; journey.classList.remove("active"); welcome.classList.add("active"); $("#guest-name").value=""; $("#guest-error").textContent=""; $("#guest-name").focus(); }
function next() { step++; renderStep(); }
function button(label="التالي", extra="") { return `<button class="primary-btn ${extra}" type="button" id="next-step">${label}</button>`; }

function renderStep() {
  const type = guest.scenes[step]; if (!type) { restart(); return; } content.innerHTML = "";
  if (type === "heart") content.innerHTML = `<section class="intro-panel"><span class="intro-kicker">A NEW CHAPTER · 2027</span><div class="year-display" aria-label="2027" dir="ltr">2027</div><h2 class="greeting">${guest.key === "cross" ? "إزيك يا أخويا" : `إزيك يا ${guest.displayName}`}</h2><p>في ناس وجودها بيخلّي السنة أحلى.</p></section>${button()}`;
  else if (type === "video") { const title = guest.key==="rena" ? "لحظة هادية ليكي" : guest.key==="cross" ? "الصوت وراه حكاية" : "كل سنة وليك نقلة"; const sub = guest.key==="rena" ? "وردة صغيرة وبداية سنة جديدة" : guest.key==="cross" ? "من الاستوديو.. المايك مفتوح" : "الرقعة جاهزة والتحدي مستمر"; content.innerHTML = `<section class="feature-art ${guest.key}"><div class="art-orbit"></div><div class="art-mark">${guest.key==="rena"?"✿":guest.key==="cross"?"〰":"♞"}</div><span class="art-index">2027 / ${guest.key.toUpperCase()}</span><h2>${title}</h2><p>${sub}</p></section>${button()}`; }
  else if (type === "flip") { content.innerHTML = `<div class="flip-card" id="flip-card" role="button" tabindex="0" aria-label="اقلب البطاقة"><div class="flip-inner"><div class="flip-face flip-front"><div class="balloon-year"><span>2</span><span>0</span><span>2</span><span>7</span></div></div><div class="flip-face flip-back">${cardArt()}</div></div></div><p class="flip-hint">اضغط على البطاقة عشان تقلبها ✨</p>${button()}`; const card=$("#flip-card"); card.addEventListener("click",()=>card.classList.toggle("flipped")); card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();card.classList.toggle("flipped");}}); }
  else if (type === "letter") { content.innerHTML = `<section class="letter-sheet"><span class="letter-label">A NOTE FOR YOU</span><p class="letter" id="typed-letter"></p></section>${button()}`; typeText($("#typed-letter"), guest.message); }
  else if (type === "outro") content.innerHTML = `<section class="outro-panel"><span>THAT'S A WRAP</span><div class="outro-year" dir="ltr">2027</div><h2>سنة سعيدة ✨</h2><p>نشوفك على خير..</p></section>${button("خلصنا 🎉")}`;
  else if (type === "studio") content.innerHTML = `<div class="studio"><div class="onair">● ON AIR</div><div class="mic"><div class="mic-head"></div><div class="mic-stand"></div><div class="mic-base"></div></div><div class="waves">${"<i></i>".repeat(15)}</div><h2>استوديو الدبلجة 🎙️</h2><p>الصوت اللي ورا الشخصية.. هو البطل الحقيقي!</p></div>${button()}`;
  else if (type === "message") content.innerHTML = `<div class="message-card"><div class="balloon-year"><span>2</span><span>0</span><span>2</span><span>7</span></div><p>${guest.message}</p></div>${button()}`;
  else if (type === "you") content.innerHTML = `<div class="big-you">إنت<br>إنت</div><p class="greeting">😂💗🫶✨</p>${button()}`;
  else if (type === "chess") { const pieces = ["♜","♞","♝","♛","♚","♝","♞","♜","♟","♟","♟","♟","♟","♟","♟","♟","♙","♙","♙","♙","♙","♙","♙","♙","♖","♘","♗","♕","♔","♗","♘","♖"]; content.innerHTML = `<h2>رقعة الأبطال ♟️</h2><div class="chessboard">${Array.from({length:64},(_,i)=>`<span>${pieces[i] || ""}</span>`).join("")}</div><p>القطع بتجهّز للماتش.. بس المرة دي هنكسبك! 😎</p>${button()}`; }
  else if (type === "whatsapp") content.innerHTML = `<h2 class="greeting">جاهز للماتش؟ 😎</h2><p class="letter">السنة الجديدة مش هتكمل من غير ماتش شطرنج!</p><a class="whatsapp-btn" href="${guest.whatsapp}" target="_blank" rel="noopener">يلا تعالى ماتش دقيقتين ♟️</a>`;
  const nextButton = $("#next-step"); if (nextButton) nextButton.addEventListener("click", next);
}
function typeText(element, text) { const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; let index = 0; if (reduce) { element.textContent = text; return; } const timer = setInterval(() => { element.textContent += text[index++] || ""; if (index >= text.length) clearInterval(timer); }, 48); }

function addFloatingHearts() {}
function renaArt(){return `<div class="anime-stage rena-stage"><svg viewBox="0 0 420 330" role="img" aria-label="فتاة كرتونية تلوّح وسط القلوب والورد"><ellipse cx="210" cy="302" rx="112" ry="14" fill="#080d25" opacity=".5"/><path d="M210 110q-75-18-83 70l10 112h146l10-112q-8-88-83-70" fill="#30234e"/><path d="M135 230q75-48 150 0l20 65H115z" fill="#ed78ad"/><path d="M166 110q0-55 44-55t44 55v69q-5 53-44 53t-44-53z" fill="#ffd7c6" stroke="#e9a4a0" stroke-width="3"/><path d="M157 140q-28-92 54-92 80 0 53 96l-17-44-13-30q-42 31-78 17z" fill="#34204e"/><path d="M169 169q12-10 24 0m34 0q12-10 24 0" stroke="#50335e" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="181" cy="181" rx="6" ry="10" fill="#68528c"/><ellipse cx="239" cy="181" rx="6" ry="10" fill="#68528c"/><path d="M196 205q14 12 28 0" stroke="#d36c83" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M150 245l-38 26-23-32m161 7 50-42 2-48" fill="none" stroke="#ffd7c6" stroke-width="16" stroke-linecap="round"/><g class="rena-wave" stroke="#ffd7c6" stroke-width="9" stroke-linecap="round"><path d="M302 151l-8-20m8 20 15-17m-15 17 23-4"/></g><g fill="#ff7eae"><path d="M75 157c-23-17-5-40 11-21 17-19 34 4 11 21l-11 11z"/><path d="M331 65c-18-13-4-30 9-16 13-14 26 3 9 16l-9 8z"/></g><g class="rena-flower" fill="#ff9cc4"><circle cx="54" cy="80" r="12"/><circle cx="40" cy="91" r="12"/><circle cx="68" cy="91" r="12"/><circle cx="54" cy="103" r="12"/><circle cx="54" cy="91" r="6" fill="#ffd66b"/></g><g class="rena-flower flower-b" fill="#ffe1ee"><circle cx="366" cy="125" r="10"/><circle cx="354" cy="136" r="10"/><circle cx="378" cy="136" r="10"/><circle cx="366" cy="147" r="10"/></g><path d="M182 280l-8 20m64-20 8 20" stroke="#ffd7c6" stroke-width="13" stroke-linecap="round"/></svg></div>`;}
function crossArt(){return `<div class="anime-stage cross-stage"><svg viewBox="0 0 420 330" role="img" aria-label="شاب كرتوني بسماعات أمام مايك استوديو وموجات صوت"><ellipse cx="205" cy="300" rx="125" ry="14" fill="#080d25" opacity=".5"/><path d="M95 290q12-100 110-100t110 100z" fill="#4e65a4"/><path d="M158 105q0-54 52-54t52 54v70q-8 51-52 51t-52-51z" fill="#efc7aa"/><path d="M148 135q-25-105 62-105 84 0 61 105l-17-48-14-28q-42 28-81 12z" fill="#49304b"/><path d="M144 120q-18 0-18 28t19 28m127-56q18 0 18 28t-19 28" fill="none" stroke="#6deaff" stroke-width="12"/><path d="M169 160q11-8 22 0m34 0q11-8 22 0" stroke="#513d52" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="181" cy="173" rx="6" ry="9" fill="#3f557f"/><ellipse cx="239" cy="173" rx="6" ry="9" fill="#3f557f"/><path d="M192 194q15 12 30 0" stroke="#bd7180" stroke-width="4" fill="none"/><path d="M145 225l-38 42m169-42 34 38" stroke="#efc7aa" stroke-width="15" stroke-linecap="round"/><g class="studio-mic"><rect x="315" y="100" width="42" height="65" rx="20" fill="#a9c5e9" stroke="#263b67" stroke-width="4"/><path d="M316 120h40m-40 12h40m-40 12h40M336 166v80m-28 0h56" stroke="#526f9d" stroke-width="5" fill="none" stroke-linecap="round"/></g><g class="sound-bars" fill="#6deaff"><rect x="56" y="110" width="9" height="45" rx="4"/><rect x="74" y="92" width="9" height="82" rx="4"/><rect x="92" y="122" width="9" height="40" rx="4"/><rect x="370" y="65" width="9" height="42" rx="4"/><rect x="388" y="48" width="9" height="76" rx="4"/></g></svg></div>`;}
function mohamedArt(){return `<div class="anime-stage mohamed-stage"><svg viewBox="0 0 420 330" role="img" aria-label="شاب كرتوني جالس أمام رقعة شطرنج ويحرك قطعة"><ellipse cx="210" cy="300" rx="145" ry="15" fill="#080d25" opacity=".5"/><path d="M90 280q15-90 115-90t115 90z" fill="#6678b6"/><path d="M160 110q0-55 50-55t50 55v65q-6 50-50 50t-50-50z" fill="#f0c9b1"/><path d="M150 142q-16-95 60-95 79 0 60 95l-17-46-13-24q-40 27-77 12z" fill="#3b2b54"/><path d="M169 168q11-9 22 0m28 0q11-9 22 0" stroke="#49344a" stroke-width="5" fill="none"/><ellipse cx="181" cy="180" rx="6" ry="8" fill="#4e6693"/><ellipse cx="239" cy="180" rx="6" ry="8" fill="#4e6693"/><path d="M193 200q17 11 34 0" stroke="#b76c76" stroke-width="4" fill="none"/><path d="M140 226l-37 35m156-35 45 23" stroke="#f0c9b1" stroke-width="16" stroke-linecap="round"/><path d="M35 260h350l-24 42H59z" fill="#a47a55"/><g transform="translate(80 204)"><rect width="144" height="72" fill="#ead8b6"/><path d="M0 0h36v36H0zm72 0h36v36H72zm36 36h36v36h-36zM36 36h36v36H36z" fill="#57446d"/></g><g class="moving-piece"><path d="M240 220h29l-5 9h-19z" fill="#fff0d4"/><path d="M246 220q-9-18 0-28l9-8 9 8q9 10 0 28z" fill="#fff0d4" stroke="#68527d" stroke-width="3"/><circle cx="255" cy="182" r="7" fill="#fff0d4"/></g><path d="M274 245l20-31" stroke="#f0c9b1" stroke-width="12" stroke-linecap="round"/></svg></div>`;}
function cardArt(){return `<svg viewBox="0 0 330 430" role="img" aria-label="ظهر بطاقة أنمي أصلي"><defs><linearGradient id="cardSky" x2="0" y2="1"><stop stop-color="#1b2e68"/><stop offset="1" stop-color="#a34b91"/></linearGradient></defs><rect width="330" height="430" fill="url(#cardSky)"/><circle cx="165" cy="120" r="60" fill="#fff0c8"/><path d="M0 285q80-110 145-15 70-100 185 8v152H0z" fill="#28345e"/><path d="M0 350q100-90 175-12 70-70 155-2v94H0z" fill="#171d43"/><g fill="#ffb5d2"><path d="M52 100c-23-17-5-40 11-21 17-19 34 4 11 21l-11 11z"/><path d="M266 70c-18-13-4-30 9-16 13-14 26 3 9 16l-9 8z"/></g><g fill="#fff"><circle cx="54" cy="44" r="3"/><circle cx="275" cy="146" r="3"/><circle cx="95" cy="174" r="2"/></g><text x="165" y="235" text-anchor="middle" fill="#fff2df" font-size="27" font-family="serif">For Rena</text><text x="165" y="265" text-anchor="middle" fill="#ffd0e4" font-size="14">A little wish, a lot of love</text><rect x="13" y="13" width="304" height="404" rx="18" fill="none" stroke="#ffe0b2" stroke-width="3"/></svg>`;}
/* ألعاب نارية Canvas */
const fireCanvas = $("#fireworks"), fireCtx = fireCanvas.getContext("2d"); let particles = [], rockets = [], lastLaunch = 0;
function resizeFireworks() { const dpr = Math.min(window.devicePixelRatio || 1, 2); fireCanvas.width = Math.floor(innerWidth*dpr); fireCanvas.height = Math.floor(innerHeight*dpr); fireCanvas.style.width = `${innerWidth}px`; fireCanvas.style.height = `${innerHeight}px`; fireCtx.setTransform(dpr,0,0,dpr,0,0); }
window.addEventListener("resize", resizeFireworks); resizeFireworks();
function launchFireworkBurst() { for(let i=0;i<5;i++) rockets.push({x:innerWidth*(.15+Math.random()*.7),y:innerHeight+10,vx:(Math.random()-.5)*2,vy:-5-Math.random()*3,color:`hsl(${Math.random()*360},100%,65%)`,target:innerHeight*(.15+Math.random()*.4)}); }
function explode(x,y,color) { for(let i=0;i<65;i++) { const a=Math.random()*Math.PI*2, speed=1+Math.random()*4; particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:45+Math.random()*35,max:80,color,size:1+Math.random()*2}); } }
function animateFireworks(time=0) {
  fireCtx.clearRect(0,0,innerWidth,innerHeight);
  if(time-lastLaunch>950){rockets.push({x:innerWidth*Math.random(),y:innerHeight+5,vx:(Math.random()-.5),vy:-6-Math.random()*3,color:`hsl(${Math.random()*360},100%,65%)`,target:innerHeight*(.12+Math.random()*.42)});lastLaunch=time;}
  rockets=rockets.filter(r=>r.y>r.target); rockets.forEach(r=>{r.x+=r.vx;r.y+=r.vy;r.vy+=.025;fireCtx.fillStyle=r.color;fireCtx.fillRect(r.x,r.y,3,7);if(r.y<=r.target){explode(r.x,r.y,r.color);r.y=-999;}});
  particles=particles.filter(p=>p.life>0); particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.99;p.life--;fireCtx.globalAlpha=Math.max(0,p.life/p.max);fireCtx.fillStyle=p.color;fireCtx.beginPath();fireCtx.arc(p.x,p.y,p.size,0,Math.PI*2);fireCtx.fill();});
  fireCtx.globalAlpha=1; requestAnimationFrame(animateFireworks);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(animateFireworks);