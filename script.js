/* عدّل كل الأسماء والرسائل والملفات والرابط من هنا */
const CONFIG = {
  guests: {
    rena: {
      names: ["رينا", "Rena", "Reina"],
      displayName: "رينا",
      message: "إزيك يا رينا، عاملة إيه؟ مبروك 2027، ويا رب نكملها سوا. ربنا يخليكي ليا ويخليني ليكي، ولو كنت زعلتك قبل كده غصب عني متزعليش مني. وربنا معاكي في مذاكرتك. يلا بايييييييييييييييييي",
      scenes: ["heart", "rena-video", "letter", "outro"]
    },
    cross: {
      names: ["معاذ", "كروس", "Cross", "Kross"],
      displayName: "معاذ",
      message: "إزيك يا معاذ، عامل إيه؟ مبروك 2027. ولو كنت زعلتك قبل كده حقك عليا. وعاش عليك، دبلجتك أسطورية وصوتك جميل. وبلاش تفكر في الاعتزال تاني؛ إنت موهوب وعندك صوت مميز، وكمل في الدبلجة ومتسيبش الحاجة اللي بتحبها. إحنا مستمتعين بشغلك ومستنيين منك أحلى أدوار. يلا يا بطل",
      scenes: ["heart", "message", "cross-video", "you", "outro"]
    },
    mohamed: {
      names: ["محمد", "Mohamed", "Mohammed", "Muhammad"],
      displayName: "محمد",
      message: "كانت سنة جميلة، واتعلمت فيها الشطرنج وبقيت أسطورة وبتكسبني يا لعيب. ربنا يخلينا لبعض في السنة الجديدة وما نبعدش عن بعض يا حبيبي",
      whatsapp: "https://wa.me/201080627690?text=%D9%8A%D9%84%D8%A7",
      scenes: ["heart", "message", "whatsapp"]
    }
  }
};
const $ = (selector) => document.querySelector(selector);
const welcome = $("#welcome"), journey = $("#journey"), content = $("#content");
let guest = null, step = 0, videoFrame = 0, activeVideo = null, audioUnlockHandler = null;

function normalizeName(value) { return value.trim().replace(/\\s+/g, "").toLowerCase().replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه"); }
function findGuest(value) { const normalized = normalizeName(value); for (const [key, data] of Object.entries(CONFIG.guests)) if (data.names.some(name => normalizeName(name) === normalized)) return { key, ...data }; return null; }

$("#guest-form").addEventListener("submit", event => {
  event.preventDefault();
  const found = findGuest($("#guest-name").value);
  if (!found) { $("#guest-error").textContent = "الاسم ده مش في قايمة المعازيم، جرّب تاني 💛"; $("#guest-name").focus(); return; }
  guest = found; step = 0; $("#guest-error").textContent = "";
  welcome.classList.remove("active"); journey.classList.add("active");
  $("#journey-label").textContent = `رحلة ${guest.displayName} في 2027 ✨`;
  renderStep();
});
$("#restart-top").addEventListener("click", restart);
$("#restart-bottom").addEventListener("click", restart);

function stopCurrentMedia() {
  if (videoFrame) cancelAnimationFrame(videoFrame);
  videoFrame = 0;
  if (audioUnlockHandler) {
    window.removeEventListener("pointerdown", audioUnlockHandler, true);
    window.removeEventListener("keydown", audioUnlockHandler, true);
    audioUnlockHandler = null;
  }
  if (activeVideo) {
    activeVideo.pause();
    activeVideo.removeAttribute("src");
    activeVideo.load();
    activeVideo = null;
  }
}
function restart() {
  stopCurrentMedia();
  journey.classList.remove("active"); welcome.classList.add("active");
  $("#guest-name").value = ""; $("#guest-error").textContent = ""; $("#guest-name").focus();
}
function next() { stopCurrentMedia(); step++; renderStep(); }
function button(label="التالي", extra="") { return `<button class="primary-btn ${extra}" type="button" id="next-step">${label}</button>`; }

function removeGreen(ctx, width, height) {
  const frame = ctx.getImageData(0, 0, width, height);
  const pixels = frame.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
    const maxOther = Math.max(r, b);
    const greenExcess = g - maxOther;
    const saturation = (g - Math.min(r, b)) / Math.max(1, g);
    // Soft chroma threshold retains natural skin/clothing while feathering green edges.
    const keyStrength = Math.max(0, Math.min(1, (greenExcess - 18) / 48));
    const greenDominance = Math.max(0, Math.min(1, (saturation - 0.12) / 0.42));
    const alpha = 1 - keyStrength * greenDominance;
    pixels[i + 3] = Math.round(pixels[i + 3] * alpha);
    if (alpha < 0.999) {
      // Despill green from semi-transparent edge pixels.
      const spill = (1 - alpha) * Math.max(0, g - maxOther);
      pixels[i + 1] = Math.max(0, Math.round(g - spill * 0.9));
    }
  }
  ctx.putImageData(frame, 0, 0);
}

function startGuestVideo(path) {
  const canvas = $(".guest-video-canvas");
  const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: true });
  const video = document.createElement("video");
  video.className = "guest-video-source";
  video.src = path;
  video.preload = "auto";
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.crossOrigin = "anonymous";
  video.muted = false;
  video.volume = 1;
  activeVideo = video;

  const drawFrame = () => {
    if (activeVideo !== video || video.paused || video.ended) return;
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      try { removeGreen(ctx, canvas.width, canvas.height); }
      catch (error) { console.warn("Chroma key frame skipped:", error); }
    }
    videoFrame = requestAnimationFrame(drawFrame);
  };

  video.addEventListener("loadedmetadata", () => {
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
  }, { once: true });

  // Called synchronously from the previous scene's Next-button click handler.
  const playAttempt = video.play();
  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => {
      video.muted = true;
      video.play().then(() => {
        audioUnlockHandler = () => {
          if (activeVideo !== video) return;
          video.muted = false;
          video.volume = 1;
          video.play().catch(() => { video.muted = true; });
          window.removeEventListener("pointerdown", audioUnlockHandler, true);
          window.removeEventListener("keydown", audioUnlockHandler, true);
          audioUnlockHandler = null;
        };
        window.addEventListener("pointerdown", audioUnlockHandler, { capture: true, once: true });
        window.addEventListener("keydown", audioUnlockHandler, { capture: true, once: true });
      }).catch(error => console.warn("Video playback was blocked:", error));
    });
  }
  video.addEventListener("playing", () => {
    if (!videoFrame) videoFrame = requestAnimationFrame(drawFrame);
  });
  video.addEventListener("ended", () => {
    if (videoFrame) cancelAnimationFrame(videoFrame);
    videoFrame = 0;
  });
}

function renderStep() {
  const type = guest.scenes[step];
  if (!type) { restart(); return; }
  content.innerHTML = "";
  journey.classList.toggle("video-active", type === "rena-video" || type === "cross-video");
  if (type === "heart") {
    content.innerHTML = `<section class="intro-panel"><span class="intro-kicker">A NEW CHAPTER · 2027</span><div class="year-display" aria-label="2027" dir="ltr">2027</div><h2 class="greeting">${guest.key === "cross" ? "إزيك يا أخويا" : `إزيك يا ${guest.displayName}`}</h2><p>في ناس وجودها بيخلّي السنة أحلى.</p></section>${button()}`;
  }
  else if (type === "rena-video" || type === "cross-video") {
    const videoPath = type === "rena-video" ? "assets/rena.mp4" : "assets/kros.mp4";
    content.innerHTML = `<section class="transparent-video-scene" aria-label="مشهد فيديو"><div class="floating-hearts" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span></div><canvas class="guest-video-canvas" aria-hidden="true"></canvas></section>${button()}`;
    startGuestVideo(videoPath);
  }
  else if (type === "letter") {
    content.innerHTML = `<section class="letter-sheet"><span class="letter-label">A NOTE FOR YOU</span><p class="letter" id="typed-letter"></p><span class="message-hearts" aria-label="قلوب">💗 💖 💞 💘</span></section>${button()}`;
    typeText($("#typed-letter"), guest.message);
  }
  else if (type === "outro") content.innerHTML = `<section class="outro-panel"><span>THAT'S A WRAP</span><div class="outro-year" dir="ltr">2027</div><h2>سنة سعيدة ✨</h2><p>نشوفك على خير..</p><div class="message-hearts">💗 💖 💞 💘 💓</div></section>${button("خلصنا 🎉")}`;
  else if (type === "message") content.innerHTML = `<div class="message-card"><div class="balloon-year"><span>2</span><span>0</span><span>2</span><span>7</span></div><p>${guest.message}</p><div class="message-hearts" aria-label="قلوب">💗 💖 💞 💘 💓</div></div>${button()}`;
  else if (type === "you") content.innerHTML = `<div class="big-you">إنت<br>إنت</div><p class="greeting">😂💗🫶✨</p>${button()}`;
  else if (type === "whatsapp") content.innerHTML = `<h2 class="greeting">جاهز للماتش؟ 😎</h2><p class="letter">السنة الجديدة مش هتكمل من غير ماتش شطرنج!</p><a class="whatsapp-btn" href="${guest.whatsapp}" target="_blank" rel="noopener">يلا تعالى ماتش دقيقتين ♟️</a>`;

  if (type !== "rena-video" && type !== "cross-video") {
    const fireworks = document.createElement("div");
    fireworks.className = "fireworks-layer";
    fireworks.setAttribute("aria-hidden", "true");
    let sparks = "";
    for (let i = 0; i < 18; i++) sparks += "<i style=\"--x:" + ((i * 37 + 7) % 96) + "%;--y:" + ((i * 29 + 8) % 72) + "%;--delay:" + ((i % 6) * 0.42) + "s\"></i>";
    fireworks.innerHTML = sparks;
    content.appendChild(fireworks);
  }
  const nextButton = $("#next-step");
  if (nextButton) nextButton.addEventListener("click", next);
}
function typeText(element, text) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;
  if (reduce) { element.textContent = text; return; }
  const timer = setInterval(() => {
    element.textContent += text[index++] || "";
    if (index >= text.length) clearInterval(timer);
  }, 48);
}
