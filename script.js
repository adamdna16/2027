/* عدّل كل الأسماء والرسائل والملفات والرابط من هنا */
const CONFIG = {
  guests: {
    rena: {
      names: ["رينا", "Rena", "Reina"],
      displayName: "رينا",
      video: "assets/rena.mp4",
      cardImage: "assets/card-back.jpg",
      music: "assets/rena-song.m4a",
      message: "إزيك يا رينا، عاملة إيه؟ مبروك 2027، ويا رب نكملها سوا. ربنا يخليكي ليا ويخليني ليكي، ولو كنت زعلتك قبل كده غصب عني متزعليش مني. وربنا معاكي في مذاكرتك. يلا باي",
      heartWords: "أحلى صاحبة",
      scenes: ["heart", "video", "flip", "letter", "wordheart"]
    },
    cross: {
      names: ["كروس", "Cross", "Kross"],
      displayName: "كروس",
      video: "assets/cross.mp4",
      message: "إزيك يا كروس، عامل إيه؟ مبروك 2027. لو كنت زعلتك قبل كده حقك عليا. وعاش عليك، دبلجتك أسطورية وصوتك جميل. ذاكر وركز في مذاكرتك، وهتنجح وتفلح إن شاء الله. يلا يا بطل",
      scenes: ["heart", "video", "studio", "message", "you", "wordheart"]
    },
    mohamed: {
      names: ["محمد", "Mohamed", "Mohammed", "Muhammad"],
      displayName: "محمد",
      video: "assets/mohamed.mp4",
      message: "كانت سنة جميلة، واتعلمت فيها الشطرنج وبقيت أسطورة وبتكسبني يا لعيب. ربنا يخلينا لبعض في السنة الجديدة وما نبعدش عن بعض يا حبيبي",
      whatsapp: "https://wa.me/201080627690?text=%D9%8A%D9%84%D8%A7",
      scenes: ["heart", "video", "chess", "message", "whatsapp"]
    }
  }
};
const $ = (selector) => document.querySelector(selector);
const welcome = $("#welcome"), journey = $("#journey"), content = $("#content"), heartLayer = $("#heart-layer");
let guest = null, step = 0, videoCleanup = null;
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
const renaMusic = $("#rena-music"), musicPlayer = $("#music-player"), musicToggle = $("#music-toggle"), musicStatus = $("#music-status");
function configureGuestMusic() {
  if (guest.key !== "rena") { renaMusic.pause(); musicPlayer.hidden = true; return; }
  musicPlayer.hidden = false;
  if (renaMusic.src !== new URL(guest.music, document.baseURI).href) { renaMusic.src = guest.music; renaMusic.load(); }
  musicStatus.textContent = "جاري محاولة التشغيل..."; musicToggle.textContent = "إيقاف الأغنية ⏸"; musicToggle.setAttribute("aria-pressed", "true");
  const attempt = renaMusic.play();
  if (attempt && typeof attempt.then === "function") attempt.then(() => { musicStatus.textContent = "الأغنية شغالة 🎶"; }).catch(() => { musicStatus.textContent = "اضغطي تشغيل لو المتصفح منع التشغيل التلقائي"; musicToggle.textContent = "تشغيل الأغنية ▶"; musicToggle.setAttribute("aria-pressed", "false"); });
}
musicToggle.addEventListener("click", () => {
  if (renaMusic.paused) renaMusic.play().then(() => { musicStatus.textContent = "الأغنية شغالة 🎶"; musicToggle.textContent = "إيقاف الأغنية ⏸"; musicToggle.setAttribute("aria-pressed", "true"); }).catch(() => { musicStatus.textContent = "مش قادر أشغّل الملف؛ اتأكد إنه موجود داخل assets"; });
  else { renaMusic.pause(); musicStatus.textContent = "الأغنية متوقفة"; musicToggle.textContent = "تشغيل الأغنية ▶"; musicToggle.setAttribute("aria-pressed", "false"); }
});
renaMusic.addEventListener("error", () => { musicStatus.textContent = "ملف الأغنية مش موجود أو مش مدعوم"; musicToggle.textContent = "تعذّر التشغيل"; });
function restart() { stopVideo(); renaMusic.pause(); musicPlayer.hidden = true; journey.classList.remove("active"); welcome.classList.add("active"); $("#guest-name").value = ""; $("#guest-error").textContent = ""; $("#guest-name").focus(); }
function stopVideo() { if (videoCleanup) { videoCleanup(); videoCleanup = null; } }
function next() { stopVideo(); step++; renderStep(); }
function button(label="التالي", extra="") { return `<button class="primary-btn ${extra}" type="button" id="next-step">${label}</button>`; }
function heartSvg() { return `<svg class="drawn-heart" viewBox="0 0 220 200" role="img" aria-label="قلب مرسوم"><path d="M110 180 C90 160 18 112 18 62 C18 20 72 5 110 48 C148 5 202 20 202 62 C202 112 130 160 110 180Z"/></svg>`; }
function renderStep() {
  stopVideo(); const type = guest.scenes[step]; if (!type) { restart(); return; } content.innerHTML = "";
  if (type === "heart") content.innerHTML = `${heartSvg()}<h2 class="greeting">${guest.key === "cross" ? "إزيك يا أخويا" : `إزيك يا ${guest.displayName}`}</h2>${button()}`;
  else if (type === "video") { content.innerHTML = `<div class="video-wrap" id="video-wrap"><div class="video-fallback"><strong>🎬 لحظة من الذكريات</strong>لو ملف الفيديو مش موجود، ضيفه داخل مجلد assets بالاسم المحدد.</div></div><div class="action-row"><button class="primary-btn" id="play-video" type="button">شغّل الفيديو ▶</button>${button()}</div>`; $("#play-video").addEventListener("click", startChromaVideo); }
  else if (type === "flip") { content.innerHTML = `<div class="flip-card" id="flip-card" role="button" tabindex="0" aria-label="اقلب البطاقة"><div class="flip-inner"><div class="flip-face flip-front"><div class="balloon-year"><span>2</span><span>0</span><span>2</span><span>7</span></div></div><div class="flip-face flip-back"><img src="${guest.cardImage}" alt="ظهر البطاقة" onerror="this.remove();this.parentElement.insertAdjacentHTML('beforeend','<p>ضيف الصورة: assets/card-back.jpg</p>')"></div></div></div><p class="flip-hint">اضغط على البطاقة عشان تقلبها ✨</p>${button()}`; const card = $("#flip-card"); card.addEventListener("click", () => card.classList.toggle("flipped")); card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.classList.toggle("flipped"); } }); }
  else if (type === "letter") { content.innerHTML = `<div class="floating-hearts"></div><p class="letter" id="typed-letter"></p>${button()}`; addFloatingHearts(); typeText($("#typed-letter"), guest.message); }
  else if (type === "wordheart") { const phrase = guest.heartWords || "أخويا حبيبي"; content.innerHTML = `<div class="word-heart">${makeHeartText(phrase)}</div>${button("خلصنا.. سنة سعيدة 🎉")}`; }
  else if (type === "studio") content.innerHTML = `<div class="studio"><div class="onair">● ON AIR</div><div class="mic"><div class="mic-head"></div><div class="mic-stand"></div><div class="mic-base"></div></div><div class="waves">${"<i></i>".repeat(15)}</div><h2>استوديو الدبلجة 🎙️</h2><p>الصوت اللي ورا الشخصية.. هو البطل الحقيقي!</p></div>${button()}`;
  else if (type === "message") content.innerHTML = `<div class="message-card"><div class="balloon-year"><span>2</span><span>0</span><span>2</span><span>7</span></div><p>${guest.message}</p></div>${button()}`;
  else if (type === "you") content.innerHTML = `<div class="big-you">إنت<br>إنت</div><p class="greeting">😂💗🫶✨</p>${button()}`;
  else if (type === "chess") { const pieces = ["♜","♞","♝","♛","♚","♝","♞","♜","♟","♟","♟","♟","♟","♟","♟","♟","♙","♙","♙","♙","♙","♙","♙","♙","♖","♘","♗","♕","♔","♗","♘","♖"]; content.innerHTML = `<h2>رقعة الأبطال ♟️</h2><div class="chessboard">${Array.from({length:64},(_,i)=>`<span>${pieces[i] || ""}</span>`).join("")}</div><p>القطع بتجهّز للماتش.. بس المرة دي هنكسبك! 😎</p>${button()}`; }
  else if (type === "whatsapp") content.innerHTML = `<h2 class="greeting">جاهز للماتش؟ 😎</h2><p class="letter">السنة الجديدة مش هتكمل من غير ماتش شطرنج!</p><a class="whatsapp-btn" href="${guest.whatsapp}" target="_blank" rel="noopener">يلا تعالى ماتش دقيقتين ♟️</a>`;
  const nextButton = $("#next-step"); if (nextButton) nextButton.addEventListener("click", next);
}
function typeText(element, text) { const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; let index = 0; if (reduce) { element.textContent = text; return; } const timer = setInterval(() => { element.textContent += text[index++] || ""; if (index >= text.length) clearInterval(timer); }, 48); }
function makeHeartText(phrase) { const rows = ["          ♥♥♥♥♥♥       ♥♥♥♥♥♥", "       ♥♥♥♥♥♥♥♥♥   ♥♥♥♥♥♥♥♥♥", "     ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥", "     ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥", "       ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥", "         ♥♥♥♥♥♥♥♥♥♥♥♥♥", "            ♥♥♥♥♥♥♥♥♥", "               ♥♥♥♥♥", "                  ♥"]; return rows.map(row => row.replace(/♥/g, phrase + " ")).join("\n"); }
function addFloatingHearts() { const box = $(".floating-hearts"); for (let i=0;i<18;i++) { const span = document.createElement("span"); span.textContent = ["♥","♡","💗"][i%3]; span.style.left = `${Math.random()*95}%`; span.style.animationDelay = `${Math.random()*4}s`; span.style.animationDuration = `${4+Math.random()*3}s`; box.appendChild(span); } }
/* إزالة اللون الأخضر على Canvas: شغّل الفيديو بعد ضغطة صريحة من المستخدم */
function startChromaVideo() {
  const wrap = $("#video-wrap"), video = document.createElement("video"); video.src = guest.video; video.muted = false; video.playsInline = true; video.setAttribute("playsinline", ""); video.preload = "auto";
  const canvas = document.createElement("canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true }); wrap.innerHTML = ""; wrap.appendChild(canvas); let raf = 0, failed = false;
  video.addEventListener("loadedmetadata", () => { const scale = Math.min(1, 720 / video.videoWidth); canvas.width = Math.max(1, Math.round(video.videoWidth * scale)); canvas.height = Math.max(1, Math.round(video.videoHeight * scale)); });
  video.addEventListener("error", () => { failed = true; wrap.innerHTML = `<div class="video-fallback"><strong>الفيديو مش موجود أو مش قادر يشتغل</strong>تأكد إن الملف موجود في ${guest.video}</div>`; });
  function draw() {
    if (failed || video.paused || video.ended) return;
    try { ctx.drawImage(video, 0, 0, canvas.width, canvas.height); const frame = ctx.getImageData(0, 0, canvas.width, canvas.height), d = frame.data;
      for (let i=0;i<d.length;i+=4) { const r=d[i], g=d[i+1], b=d[i+2], green = g - Math.max(r,b); if (g > 65 && green > 18) { const amount = Math.min(1, Math.max(0, (green-12)/75)), edge = Math.min(1, Math.max(0, (green-8)/38)); d[i+3] = Math.round(d[i+3] * (1-edge)); d[i+1] = Math.round(g * (1-amount*.45)); } }
      ctx.putImageData(frame,0,0);
    } catch(e) { wrap.innerHTML = `<div class="video-fallback"><strong>تعذّر معالجة الفيديو</strong>جرّب فيديو MP4 بترميز H.264.</div>`; failed = true; return; }
    raf = requestAnimationFrame(draw);
  }
  video.addEventListener("play", () => { cancelAnimationFrame(raf); draw(); }); video.addEventListener("pause", () => cancelAnimationFrame(raf)); video.addEventListener("ended", () => cancelAnimationFrame(raf));
  video.play().then(() => { const controls = document.createElement("button"); controls.className = "ghost-btn"; controls.textContent = "إيقاف / تشغيل الفيديو"; controls.type = "button"; controls.addEventListener("click", () => video.paused ? video.play() : video.pause()); wrap.after(controls); videoCleanup = () => { cancelAnimationFrame(raf); video.pause(); video.removeAttribute("src"); video.load(); controls.remove(); }; }).catch(() => { wrap.innerHTML = `<div class="video-fallback"><strong>المتصفح منع تشغيل الفيديو</strong>اضغط تشغيل مرة تانية وتأكد من وجود الملف.</div>`; });
}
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