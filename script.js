// Configuración personal. Deja vacíos los campos que aún no uses.
const EMAIL = "shapiamaleonardo@gmail.com";
const CV_PDF = ""; // Ejemplo: assets/cv.pdf
const INSTAGRAM = "https://www.instagram.com/sh4p1r0/"; // Ejemplo: https://instagram.com/tu_usuario
const ACADEMICTRACK_DEMO = "https://academic-track-rust.vercel.app/";
const DISCORD_ID = "553322015386370069"; // ID numérico de una cuenta registrada en Lanyard
const POND_VIDEO = "assets/minecrafts-hidden-valley-wallsflow-com.mp4"; // Opcional: assets/pond-bg.webm o assets/pond-bg.mp4

const playlist = [
  {
    title: "One Summer's Day", artist: "Joe Hisaishi",
    src: "assets/track1.mp3", cover: "assets/cover1.png",
    lyric: "“El Viaje de Chihiro”"
  },
  {
    title: "In the Pool", artist: "Kensuke Ushio",
    src: "assets/track2.mp3", cover: "assets/cover2.png",
    lyric: "“...”"
  }
];

const $ = selector => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

const icons = {
  cap: "M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7",
  folder: "M2 18V6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z M2 11h20",
  layers: "M2 7l10-5 10 5-10 5Z M2 12l10 5 10-5 M2 17l10 5 10-5",
  github: "M9 22v-3c-4 1-4-2-6-2m12 5v-4q0-1-.9-2c5-.6 7-3 7-7q0-2-2-4 1-2 0-4l-4 2q-3-1-6 0L5 1q-1 2 0 4-2 2-2 4c0 4 2 6.4 7 7q-1 1-1 2v1",
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17.5 6.5h.01",
  mail: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Z M2 6l10 7 10-7",
  file: "M5 2h9l5 5v15H5Z M14 2v6h5 M9 12h6 M9 16h5",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2",
  external: "M14 3h7v7 M21 3L10 14 M10 5H4v15h15v-6",
  sound: "M2 9h4l5-5v16l-5-5H2Z M15 9q3 3 0 6 M18 5q7 7 0 14",
  prev: "M5 5v14 M19 5L8 12l11 7Z",
  next: "M19 5v14 M5 5l11 7-11 7Z",
  play: "M7 4l12 8-12 8Z",
  pause: "M6 5h3v14H6Z M15 5h3v14h-3Z",
  discord: "M2 17Q2 10 6 5L10 4l.6 1.5h3L14 4l4 1q4 5 4 12l-5 3-1.5-2 2-1.5q-5.5 2.5-11 0l2 1.5L7 20Z M7 12a1.7 2 0 1 0 3.4 0 1.7 2 0 1 0-3.4 0 M14 12a1.7 2 0 1 0 3.4 0 1.7 2 0 1 0-3.4 0"
};

function icon(name) {
  const filled = ["play", "pause", "prev", "next", "discord"].includes(name);
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}"
    stroke="currentColor" stroke-width="${name === "discord" ? 0 : 1.8}" stroke-linejoin="round"
    stroke-linecap="round"><path fill-rule="evenodd" d="${icons[name]}"/></svg>`;
}
document.querySelectorAll("[data-icon]").forEach(el => el.outerHTML = icon(el.dataset.icon));

function configureLink(selector, url) {
  const link = $(selector);
  if (!link) return;
  if (url) link.href = url;
  else if (!link.getAttribute("href")) {
    link.setAttribute("aria-disabled", "true");
    link.title = "Próximamente";
  }
}
configureLink("#cv", CV_PDF);
configureLink("#instagram", INSTAGRAM);
configureLink("#contact", EMAIL && "mailto:" + EMAIL);
configureLink("#demo", ACADEMICTRACK_DEMO);

async function refreshDiscord() {
  const states = { online: "En línea", idle: "Ausente", dnd: "No molestar", offline: "Desconectado" };
  let mood = "mood: chill coding";
  try {
    const response = await fetch("https://api.lanyard.rest/v1/users/" + encodeURIComponent(DISCORD_ID));
    const { data } = await response.json();
    mood = data.activities.find(activity => activity.type === 4)?.state || states[data.discord_status] || mood;
  } catch {
    // Mantener el estado local si el servicio no está disponible.
  }
  $("#mood").textContent = mood;
}
if (DISCORD_ID) {
  refreshDiscord();
  setInterval(refreshDiscord, 60000);
}

function setupMusic() {
  const audio = $("audio");
  const play = $("#play");
  const seek = $("#seek");
  const volume = $("#volume");
  let index = 0;

  function format(seconds) {
    return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
  }

  function paint(input) {
    input.style.setProperty("--progress", 100 * input.value / input.max + "%");
  }

  function updateTime() {
    const total = Number.isFinite(audio.duration) ? audio.duration : 0;
    seek.disabled = !total;
    seek.max = total || 1;
    seek.value = audio.currentTime;
    paint(seek);
    $("#time").textContent = format(audio.currentTime) + " / " + format(total);
  }

  function updateButton() {
    play.innerHTML = icon(audio.paused ? "play" : "pause");
    play.setAttribute("aria-label", audio.paused ? "Reproducir" : "Pausar");
  }

  function start() {
    audio.play().catch(error => {
      if (error.name !== "AbortError") $("#artist").textContent = "Audio no disponible";
    });
  }

  function load(offset, resume) {
    index = (index + offset + playlist.length) % playlist.length;
    const track = playlist[index];
    $("#title").textContent = track.title;
    $("#artist").textContent = track.artist;
    $("#cover").src = track.cover;
    $("#lyric").textContent = track.lyric || "";
    audio.src = track.src;
    audio.load();
    updateTime();
    if (resume) start();
  }

  play.onclick = () => audio.paused ? start() : audio.pause();
  $("#prev").onclick = () => load(-1, !audio.paused);
  $("#next").onclick = () => load(1, !audio.paused);
  audio.onended = () => load(1, true);
  audio.onplay = audio.onpause = updateButton;
  audio.ontimeupdate = audio.onloadedmetadata = updateTime;
  seek.oninput = () => {
    audio.currentTime = Number(seek.value);
    paint(seek);
  };
  volume.oninput = () => {
    audio.volume = Number(volume.value);
    paint(volume);
  };
  volume.oninput();
  load(0, false);
}
setupMusic();

function setupPond() {
  const canvas = $("canvas");
  const ctx = canvas.getContext("2d");
  const video = $("video");
  const subtitle = $("#subtitle");
  const text = subtitle.textContent;
  const lights = Array.from({ length: 15 }, () => [Math.random(), Math.random()]);
  let waves = [];
  let frame, typing, lastMove = 0, lastDraw = 0;

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function ripple(event) {
    if (reduced.matches) return;
    const now = performance.now();
    if (event.type === "pointermove" && now - lastMove < 250) return;
    lastMove = now;
    waves.push({ x: event.clientX, y: event.clientY, start: now, size: event.type === "pointerdown" ? 68 : 29 });
  }
  window.addEventListener("pointermove", ripple);
  window.addEventListener("pointerdown", ripple);

  function draw(now) {
    frame = requestAnimationFrame(draw);
    if (now - lastDraw < 33) return;
    lastDraw = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffe896";
    ctx.shadowColor = "#ffc54c";
    ctx.shadowBlur = 6;
    lights.forEach(([x, y], i) => {
      const t = now / 1550 + i * 5;
      ctx.globalAlpha = .48 + .42 * Math.sin(2 * t);
      ctx.fillRect(x * canvas.width + 16 * Math.sin(t), y * canvas.height + 11 * Math.cos(t), 3, 3);
    });
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#b9ebff";
    waves = waves.filter(wave => now - wave.start < 1300);
    for (const wave of waves) {
      const age = Math.max(0, (now - wave.start) / 1300);
      const r = wave.size * Math.sqrt(age);
      ctx.globalAlpha = .48 * (1 - age);
      ctx.beginPath();
      ctx.ellipse(wave.x, wave.y, r, r * .4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function applyMotion() {
    clearInterval(typing);
    cancelAnimationFrame(frame);
    resize();
    waves = [];
    subtitle.textContent = text;
    if (reduced.matches) {
      video.pause();
      video.hidden = true;
      return;
    }
    if (POND_VIDEO) {
      video.hidden = false;
      video.src = POND_VIDEO;
      video.play().catch(() => video.hidden = true);
    }
    frame = requestAnimationFrame(draw);
    let length = 0;
    subtitle.setAttribute("aria-label", text);
    typing = setInterval(() => {
      subtitle.textContent = text.slice(0, ++length);
      if (length === text.length) clearInterval(typing);
    }, 29);
  }
  reduced.addEventListener("change", applyMotion);
  applyMotion();
}
setupPond();
