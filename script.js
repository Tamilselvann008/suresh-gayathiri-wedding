// Wedding details — update venueName, venueAddress and mapsUrl when ready.
const wedding = {
  receptionDate: "2027-01-19",
  weddingDate: "2027-01-20",
  weddingTime: "00:00", // Countdown currently targets the start of wedding day. Add actual time here later (24-hour format).
  venueName: "",
  venueAddress: "",
  mapsUrl: ""
};

// Venue details are intentionally left as placeholders until supplied.
if (wedding.venueName) document.getElementById("venueName").textContent = wedding.venueName;
if (wedding.venueAddress) document.getElementById("venueAddress").textContent = wedding.venueAddress;
if (wedding.mapsUrl) {
  const map = document.getElementById("mapLink");
  map.href = wedding.mapsUrl;
  map.hidden = false;
}

function updateCountdown() {
  const target = new Date(`${wedding.weddingDate}T${wedding.weddingTime}:00`);
  const diff = Math.max(0, target.getTime() - Date.now());
  const values = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Give scroll-revealed elements varied directions for a cinematic page-by-page feel.
const revealDirections = ["from-left", "from-right", "from-top", "from-bottom", "zoom-in"];
document.querySelectorAll(".reveal").forEach((el, index) => {
  el.classList.add(revealDirections[index % revealDirections.length]);
  el.style.transitionDelay = `${(index % 4) * 90}ms`;
});

// Scroll-triggered reveal animations.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Small, subtle falling petals. Reduced-motion users do not get the effect.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const layer = document.querySelector(".petal-layer");
  const symbols = ["✿", "❀", "·"];
  function makePetal() {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.setProperty("--drift", (Math.random() * 160 - 80) + "px");
    petal.style.animationDuration = (9 + Math.random() * 9) + "s";
    petal.style.fontSize = (10 + Math.random() * 10) + "px";
    layer.appendChild(petal);
    setTimeout(() => petal.remove(), 19000);
  }
  setInterval(makePetal, 1700);
}

// Loading curtain.
window.addEventListener("load", () => setTimeout(() => document.body.classList.add("loaded"), 450));

// Music toggle is a visual placeholder until you add a licensed music file.
// To enable: add music.mp3 and wire an Audio element here.
document.querySelector(".sound-toggle").addEventListener("click", () => {
  alert("To enable music, add your chosen audio file and connect it in script.js.");
});
