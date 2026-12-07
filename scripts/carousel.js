const carousel = document.querySelector("#carousel");

const slides = document.querySelectorAll(".slide");

const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");

const dots = document.querySelectorAll(".dot");

const currentNumber = document.querySelector("#current-number");

let currentIndex = 0;

/**************************
 * MARK: Carousel updaten
 **************************/

function updateCarousel() {
  const total = slides.length;

  slides.forEach((slide, index) => {
    slide.className = "slide";

    const difference = (index - currentIndex + total) % total;

    if (difference === 0) {
      slide.classList.add("active");
    } else if (difference === 1) {
      slide.classList.add("next");
    } else if (difference === total - 1) {
      slide.classList.add("prev");
    } else if (difference === 2) {
      slide.classList.add("far-next");
    } else if (difference === total - 2) {
      slide.classList.add("far-prev");
    } else {
      slide.classList.add("hidden");
    }
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
  });

  currentNumber.textContent = String(currentIndex + 1).padStart(2, "0");
}

/**************************
 * MARK: Volgende
 **************************/

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;

  updateCarousel();
}

/**************************
 * MARK: Vorige
 **************************/

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;

  updateCarousel();
}

/**************************
 * MARK: Klik op afbeeldingen
 **************************/

slides.forEach((slide, index) => {
  slide.addEventListener("click", () => {
    currentIndex = index;

    updateCarousel();
  });
});

/**************************
 * MARK: Pijltjes
 **************************/

nextButton.addEventListener("click", nextSlide);

prevButton.addEventListener("click", prevSlide);

/**************************
 * MARK: Bolletjes
 **************************/

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    currentIndex = Number(dot.dataset.index);

    updateCarousel();
  });
});

/**************************
 * MARK: Swipen
 **************************/

let startX = 0;

carousel.addEventListener("pointerdown", (event) => {
  startX = event.clientX;
});

carousel.addEventListener("pointerup", (event) => {
  const difference = event.clientX - startX;

  if (Math.abs(difference) > 40) {
    if (difference < 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  }
});

/**************************
 * MARK: Toetsenbord
 **************************/

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    nextSlide();
  }

  if (event.key === "ArrowLeft") {
    prevSlide();
  }
});

/**************************
 * MARK: Start
 **************************/

updateCarousel();
