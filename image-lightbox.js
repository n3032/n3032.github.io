const lightbox = document.createElement("dialog");
lightbox.className = "image-lightbox";
document.body.appendChild(lightbox);

function resetLightboxZoom() {
  lightbox.classList.remove("is-zoomed");
  lightbox.scrollTo(0, 0);
}

function openLightbox(source) {
  const content = source.cloneNode(true);
  if (content.tagName === "IMG") {
    content.loading = "eager";
  }
  resetLightboxZoom();
  lightbox.replaceChildren(content);
  lightbox.showModal();
}

document.querySelectorAll(".project-gallery:not(.project-gallery--static)").forEach((gallery) => {
  gallery.setAttribute("role", "button");
  gallery.setAttribute("tabindex", "0");
  gallery.setAttribute("aria-label", "Open image in full-size view");

  gallery.addEventListener("click", () => {
    const content = gallery.querySelector("img, .placeholder-image");
    if (content) {
      openLightbox(content);
    }
  });

  gallery.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      gallery.click();
    }
  });
});

function toggleLightboxZoom(event) {
  const image = lightbox.querySelector("img");
  if (!image) return;

  if (lightbox.classList.contains("is-zoomed")) {
    resetLightboxZoom();
    return;
  }

  // Keep the clicked point under the cursor when switching to full resolution.
  const before = image.getBoundingClientRect();
  const ratioX = (event.clientX - before.left) / before.width;
  const ratioY = (event.clientY - before.top) / before.height;

  lightbox.classList.add("is-zoomed");
  lightbox.scrollTo(0, 0);

  const dialogRect = lightbox.getBoundingClientRect();
  lightbox.scrollLeft =
    ratioX * image.offsetWidth - (event.clientX - dialogRect.left);
  lightbox.scrollTop =
    ratioY * image.offsetHeight - (event.clientY - dialogRect.top);
}

function isScrollbarClick(event) {
  const rect = lightbox.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const scrollbarWidth = lightbox.offsetWidth - lightbox.clientWidth;
  const scrollbarHeight = lightbox.offsetHeight - lightbox.clientHeight;

  return (
    (scrollbarWidth > 0 && x >= lightbox.clientWidth && x <= lightbox.offsetWidth) ||
    (scrollbarHeight > 0 && y >= lightbox.clientHeight && y <= lightbox.offsetHeight)
  );
}

lightbox.addEventListener("click", (event) => {
  const image = lightbox.querySelector("img");

  if (image && event.target === image) {
    toggleLightboxZoom(event);
    return;
  }

  if (isScrollbarClick(event)) return;

  lightbox.close();
});

lightbox.addEventListener("close", resetLightboxZoom);

lightbox.addEventListener("cancel", () => {
  lightbox.close();
});
