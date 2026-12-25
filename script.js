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
