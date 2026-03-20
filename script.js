console.log("Natures Fencing website loaded successfully");

// IMAGE CLICK ZOOM
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".image-row img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
  });
});

// CLOSE MODAL
closeBtn.onclick = () => {
  modal.style.display = "none";
};

// CLOSE WHEN CLICKING OUTSIDE IMAGE
modal.onclick = (e) => {