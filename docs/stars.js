// star pics - too dumb to figure out how to get all svgs in "stars/", pls tell me
const STAR_IMAGES = [
  "/stars/star1.svg",
  "/stars/star2.svg",
  "/stars/star3.svg",
  "/stars/star4.svg",
  "/stars/star5.svg",
];

const STAR_DENSITY = 1 / 18000; // stars/pixel

function createStar() {
  const star = document.createElement("img");

  star.src = STAR_IMAGES[
    Math.floor(Math.random() * STAR_IMAGES.length) // I LOVE FLOORING its the best math operation imo
  ];

  star.classList.add("star");

  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;

  // star size
  const size = Math.random() * 6 + 3;
  star.style.width = `${size}px`;

  // drifting gta style (no its just the little movement of the stars)
  star.style.setProperty(
    "--duration",
    `${Math.random() * 3 + 3}s`
  );

  star.style.setProperty(
    "--delay",
    `${Math.random() * -16}s`
  );

  star.style.setProperty(
    "--drift-x",
    `${Math.random() * 8 - 4}px`
  );

  star.style.setProperty(
    "--drift-y",
    `${Math.random() * 8 - 4}px`
  );

  document.body.appendChild(star);
}

function generateStars() {
  // exterminate all stars (goobies 2 reference)
  document.querySelectorAll(".star").forEach(star => star.remove());

  // get count off viewport area
  const area = window.innerWidth * window.innerHeight;
  const starCount = Math.floor(area * STAR_DENSITY);

  for (let i = 0; i < starCount; i++) {
    createStar();
  }
}

generateStars();

// regen on viewport change
let resizeTimeout;

window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);

  resizeTimeout = setTimeout(generateStars, 200);
});

// this took me like 100 google searches and 2 days of suffering. i hate javascript :D