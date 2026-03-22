const startDate = new Date(2025, 11, 29, 0, 0, 0);

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const liveDateEl = document.getElementById("liveDate");
const gardenEl = document.getElementById("garden");
const petalsEl = document.getElementById("petals");

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCounter() {
  const now = new Date();
  const diffMs = Math.max(0, now.getTime() - startDate.getTime());

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = String(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);

  const formattedNow = now.toLocaleString("es-ES", {
    dateStyle: "full",
    timeStyle: "medium"
  });

  liveDateEl.textContent = `Conteo en tiempo real hasta hoy: ${formattedNow}`;
}

updateCounter();
setInterval(updateCounter, 1000);

function createFlower(sizeClass, delay, speed) {
  const flower = document.createElement("div");
  flower.className = `flower ${sizeClass}`;
  flower.style.animationDelay = `${delay}s`;
  flower.style.setProperty("--sway-speed", `${speed}s`);
  flower.style.setProperty("--rose-tilt", `${(Math.random() * 24 - 12).toFixed(2)}deg`);
  return flower;
}

function seedGarden() {
  const sizes = ["tiny", "small", "medium", "large"];

  for (let i = 0; i < 32; i += 1) {
    const sizeClass = sizes[Math.floor(Math.random() * sizes.length)];
    const delay = -(Math.random() * 3.5).toFixed(2);
    const speed = (2.8 + Math.random() * 2.6).toFixed(2);
    const flower = createFlower(sizeClass, delay, speed);
    gardenEl.appendChild(flower);
  }
}

function seedPetals() {
  for (let i = 0; i < 34; i += 1) {
    const petal = document.createElement("span");
    petal.className = "floating-petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${7 + Math.random() * 9}s`;
    petal.style.animationDelay = `${-Math.random() * 8}s`;
    petal.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
    petalsEl.appendChild(petal);
  }
}

seedGarden();
seedPetals();
