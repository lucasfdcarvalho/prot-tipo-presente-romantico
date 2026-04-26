const heartsContainer = document.querySelector(".floating-hearts");
const revealItems = document.querySelectorAll(".reveal");
const giftButtons = document.querySelectorAll(".gift-button");
const toast = document.querySelector(".toast");
const playButton = document.querySelector(".play-button");
const disc = document.querySelector(".disc");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const menuBackdrop = document.querySelector(".menu-backdrop");

let toastTimer;
let isPlaying = false;

function closeMenu() {
  navLinks.classList.remove("is-open");
  menuBackdrop.classList.remove("is-visible");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function openMenu() {
  navLinks.classList.add("is-open");
  menuBackdrop.classList.add("is-visible");
  document.body.classList.add("menu-open");
  menuToggle.setAttribute("aria-expanded", "true");
}

function createHeart() {
  const heart = document.createElement("span");
  heart.innerHTML = "&hearts;";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 28}px`;
  heart.style.animationDuration = `${7 + Math.random() * 7}s`;
  heart.style.animationDelay = `${Math.random() * 2}s`;
  heartsContainer.appendChild(heart);

  window.setTimeout(() => {
    heart.remove();
  }, 14000);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

giftButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.parentElement.querySelector("h3")?.textContent ?? "presente";
    showToast(`Mockup: "${title}" foi selecionado como surpresa.`);
  });
});

playButton.addEventListener("click", () => {
  isPlaying = !isPlaying;
  playButton.textContent = isPlaying ? "Pause" : "Play";
  disc.classList.toggle("is-spinning", isPlaying);
  showToast(
    isPlaying
      ? "Mockup: aqui entraria a musica do casal."
      : "Player pausado."
  );
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.contains("is-open");
  if (isOpen) {
    closeMenu();
    return;
  }

  openMenu();
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

menuBackdrop.addEventListener("click", closeMenu);

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    closeMenu();
  }
});

for (let index = 0; index < 18; index += 1) {
  window.setTimeout(createHeart, index * 380);
}

window.setInterval(createHeart, 1800);
