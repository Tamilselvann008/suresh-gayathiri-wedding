const $ = id => document.getElementById(id);
const song = $("song"), music = $("music");
const sync = () => music.classList.toggle("on", !song.paused);
song.onplay = song.onpause = sync;
const showMusic = () => music.hidden = false;
song.readyState ? showMusic() : song.addEventListener("loadedmetadata", showMusic);
music.onclick = () => song.paused ? song.play() : song.pause();

const observer = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); }
}), { threshold: .15 });

$("cover").addEventListener("click", () => {
  $("cover").classList.add("gone");
  document.body.classList.remove("closed");
  song.play().catch(() => {});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  setInterval(() => {
    const p = document.createElement("i");
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 7 + Math.random() * 6 + "s";
    $("petals").appendChild(p);
    setTimeout(() => p.remove(), 13000);
  }, 600);
}, { once: true });

// Countdown to Mugurtham, 4:30 AM India time
const target = new Date("2027-01-20T04:30:00+05:30");
function tick() {
  const t = Math.max(0, target - Date.now()) / 1000;
  const v = { d: t / 86400, h: t / 3600 % 24, m: t / 60 % 60, s: t % 60 };
  for (const k in v) $(k).textContent = String(Math.floor(v[k])).padStart(2, "0");
}
tick();
setInterval(tick, 1000);

// Twinkling gold sparks
for (let i = 0; i < 24; i++) {
  const s = document.createElement("span");
  s.className = "spark";
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${-Math.random()*3}s`;
  document.body.appendChild(s);
}
