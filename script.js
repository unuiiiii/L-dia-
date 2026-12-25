const momentGrid = document.getElementById("momentGrid");
const galleryGrid = document.getElementById("galleryGrid");
const dialog = document.getElementById("imageDialog");
const dialogImage = document.getElementById("dialogImage");
const dialogCaption = document.getElementById("dialogCaption");

function openImage(file, caption = "") {
  dialogImage.src = `assets/${file}`;
  dialogCaption.textContent = caption;
  dialog.showModal();
}

momentGrid.innerHTML = memories.map(item => `
  <article class="moment-card">
    <span class="moment-number">LEMBRANÇA ${item.number}</span>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
    <button class="text-button" data-open-image="${item.image}">Ver print original ↗</button>
  </article>
`).join("");

galleryGrid.innerHTML = gallery.map(item => `
  <button class="gallery-item" data-gallery-image="${item.image}" data-caption="${item.caption.replaceAll('"', '&quot;')}">
    <img src="assets/${item.image}" alt="${item.caption}" loading="lazy">
    <span>${item.caption}</span>
  </button>
`).join("");

document.getElementById("galleryCount").textContent = `${gallery.length} registros`;

document.addEventListener("click", event => {
  const imageButton = event.target.closest("[data-open-image]");
  const galleryButton = event.target.closest("[data-gallery-image]");
  if (imageButton) openImage(imageButton.dataset.openImage);
  if (galleryButton) openImage(galleryButton.dataset.galleryImage, galleryButton.dataset.caption);
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});


// Cronômetro desde 10/10/2026, à meia-noite no horário local do navegador.
const timerStart = new Date(2026, 9, 10, 0, 0, 0, 0);
const timerParts = {
  days: document.getElementById("timerDays"),
  hours: document.getElementById("timerHours"),
  minutes: document.getElementById("timerMinutes"),
  seconds: document.getElementById("timerSeconds")
};

function updateTimer() {
  const elapsed = Date.now() - timerStart.getTime();
  if (elapsed < 0) {
    Object.values(timerParts).forEach(part => { if (part) part.textContent = "--"; });
    return;
  }
  const totalSeconds = Math.floor(elapsed / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (timerParts.days) timerParts.days.textContent = days.toLocaleString("pt-BR");
  if (timerParts.hours) timerParts.hours.textContent = String(hours).padStart(2, "0");
  if (timerParts.minutes) timerParts.minutes.textContent = String(minutes).padStart(2, "0");
  if (timerParts.seconds) timerParts.seconds.textContent = String(seconds).padStart(2, "0");
}
updateTimer();
setInterval(updateTimer, 1000);
