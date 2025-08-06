// Rotating hero images every 4–5 minutes
const heroImages = [
  "https://i.postimg.cc/mrwqkzk1/logo.jpg", // You can replace this if needed
  "https://i.postimg.cc/sDBDdyxR/homebanner3.jpg",
  "https://i.postimg.cc/HkzpbLPX/homebanner4.jpg",
  "https://i.postimg.cc/0yQxCmzP/profile-jpg.png"
];

let currentIndex = 0;
const heroImageElement = document.getElementById("hero-image");

function rotateHeroImage() {
  currentIndex = (currentIndex + 1) % heroImages.length;
  heroImageElement.src = heroImages[currentIndex];
}

// Rotate every 4.5 minutes (270,000 ms)
setInterval(rotateHeroImage, 270000);
