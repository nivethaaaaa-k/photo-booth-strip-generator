const stripTitleInput = document.getElementById("stripTitle");
const stripCaptionInput = document.getElementById("stripCaption");
const themeColorInput = document.getElementById("themeColor");
const applyBtn = document.getElementById("applyBtn");
const downloadBtn = document.getElementById("downloadBtn");

const previewTitle = document.getElementById("previewTitle");
const previewCaption = document.getElementById("previewCaption");
const photoStrip = document.getElementById("photoStrip");

const photo1Input = document.getElementById("photo1");
const photo2Input = document.getElementById("photo2");
const photo3Input = document.getElementById("photo3");
const photo4Input = document.getElementById("photo4");

const previewImg1 = document.getElementById("previewImg1");
const previewImg2 = document.getElementById("previewImg2");
const previewImg3 = document.getElementById("previewImg3");
const previewImg4 = document.getElementById("previewImg4");

const heartsContainer = document.querySelector(".floating-hearts");

applyBtn.addEventListener("click", function () {
  const titleValue = stripTitleInput.value.trim();
  const captionValue = stripCaptionInput.value.trim();
  const colorValue = themeColorInput.value;

  /* No default text */
  previewTitle.textContent = titleValue;
  previewCaption.textContent = captionValue;

  photoStrip.style.background = `linear-gradient(180deg, ${colorValue}, #ffc8df)`;

  loadImage(photo1Input, previewImg1);
  loadImage(photo2Input, previewImg2);
  loadImage(photo3Input, previewImg3);
  loadImage(photo4Input, previewImg4);
});

function loadImage(fileInput, previewImg) {
  const file = fileInput.files[0];

  if (!file) {
    previewImg.removeAttribute("src");
    previewImg.style.display = "none";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (e) {
    previewImg.src = e.target.result;
    previewImg.style.display = "block";
  };

  reader.readAsDataURL(file);
}

downloadBtn.addEventListener("click", function () {
  html2canvas(photoStrip, {
    scale: 2,
    useCORS: true
  }).then(function (canvas) {
    const link = document.createElement("a");
    link.download = "cute-photo-strip.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

/* Floating hearts animation */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = ["💖", "💗", "💕", "💘", "💞"][Math.floor(Math.random() * 5)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 18 + 16 + "px";
  heart.style.animationDuration = Math.random() * 4 + 5 + "s";
  heart.style.opacity = Math.random() * 0.5 + 0.4;

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

setInterval(createHeart, 500);