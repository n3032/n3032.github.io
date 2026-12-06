const lightbox = document.createElement("dialog");
lightbox.className = "image-lightbox";
document.body.appendChild(lightbox);

function openLightbox(source) {
  lightbox.replaceChildren(source.cloneNode(true));
  lightbox.showModal();
}

document.querySelectorAll(".project-gallery").forEach((gallery) => {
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

lightbox.addEventListener("click", () => lightbox.close());

lightbox.addEventListener("cancel", () => {
  lightbox.close();
});
