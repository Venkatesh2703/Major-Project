const slides = [...document.querySelectorAll(".slide")];
const dotsContainer = document.querySelector(".dots");
const progressBar = document.querySelector(".progress span");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const slideDuration = 6000;
const demoVideo = document.querySelector("video");
let currentSlide = 0;
let timerId;
let progressId;
let startedAt = Date.now();

function buildDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function updateProgress() {
  const elapsed = Date.now() - startedAt;
  const progress = Math.min((elapsed / slideDuration) * 100, 100);
  progressBar.style.width = `${progress}%`;

  if (progress < 100) {
    progressId = requestAnimationFrame(updateProgress);
  }
}

function resetAutomation() {
  clearTimeout(timerId);
  cancelAnimationFrame(progressId);
  startedAt = Date.now();
  progressBar.style.width = "0%";
  progressId = requestAnimationFrame(updateProgress);
  timerId = setTimeout(() => showSlide(currentSlide + 1), slideDuration);
}

function showSlide(nextIndex) {
  const normalizedIndex = (nextIndex + slides.length) % slides.length;

  slides[currentSlide].classList.remove("active");
  slides[currentSlide].classList.add("exit-left");

  currentSlide = normalizedIndex;

  slides[currentSlide].classList.remove("exit-left", "enter-right");
  slides[currentSlide].classList.add("active");

  document.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });

  window.setTimeout(() => {
    slides.forEach((slide, index) => {
      if (index !== currentSlide) {
        slide.classList.remove("exit-left", "enter-right");
      }
    });
  }, 720);

  resetAutomation();
}


if (demoVideo) {
  demoVideo.addEventListener("error", () => demoVideo.classList.add("is-missing"));
  demoVideo.querySelectorAll("source").forEach((source) => {
    source.addEventListener("error", () => demoVideo.classList.add("is-missing"));
  });
}

prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    showSlide(currentSlide - 1);
  }

  if (event.key === "ArrowRight") {
    showSlide(currentSlide + 1);
  }
});

buildDots();
showSlide(0);
