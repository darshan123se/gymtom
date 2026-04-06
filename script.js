// 🔥 HERO SLIDER
const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

document.querySelector(".next")?.addEventListener("click", () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

document.querySelector(".prev")?.addEventListener("click", () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

// AUTO SLIDE
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 4000);


// 🔝 SCROLL TO TOP
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}


// 📱 MOBILE MENU
function toggleMenu() {
  document.querySelector(".nav-links")?.classList.toggle("active");
}


// 🔥 TABS DATA
const data = [
  {
    title: "Build Your Strength",
    desc: "Train with the best equipment and build a powerful body with our strength programs.",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
  },
  {
    title: "Boost Your Endurance",
    desc: "Improve stamina and heart health with high-energy cardio workouts.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
  },
  {
    title: "Get Personal Guidance",
    desc: "Achieve faster results with expert trainers guiding your journey.",
    img: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1"
  }
];

let currentTab = 0;


// 🔥 CHANGE TAB
function changeTab(index) {
  currentTab = index;

  const img = document.getElementById("tabImage");
  const title = document.getElementById("tabTitle");
  const desc = document.getElementById("tabDesc");

  if (!img || !title || !desc) return;

  img.classList.add("fade");
  title.classList.add("fade");
  desc.classList.add("fade");

  setTimeout(() => {
    img.src = data[index].img;
    title.innerText = data[index].title;
    desc.innerText = data[index].desc;

    img.classList.remove("fade");
    title.classList.remove("fade");
    desc.classList.remove("fade");
  }, 300);

  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".tab")[index].classList.add("active");
}


// AUTO TAB
setInterval(() => {
  currentTab = (currentTab + 1) % data.length;
  changeTab(currentTab);
}, 4000);


// 🔥 SCROLL ANIMATIONS + BUTTON
const sections = document.querySelectorAll(
  ".about-section, .about-premium, .power-section, .gym-tabs, .cta-red"
);

const scrollBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

  // SECTION ANIMATION
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.classList.add("active");
    }
  });

  // SCROLL BUTTON
  if (scrollBtn) {
    if (window.scrollY > 300) {
      scrollBtn.classList.add("show");
    } else {
      scrollBtn.classList.remove("show");
    }
  }
});


// 🔥 TYPING EFFECT
const text = "Start Today!";
let i = 0;
let typingStarted = false;

function typeEffect() {
  if (i < text.length) {
    document.getElementById("typing-text").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}

const ctaSection = document.querySelector(".cta-red");

window.addEventListener("scroll", () => {
  if (!ctaSection || typingStarted) return;

  const top = ctaSection.getBoundingClientRect().top;

  if (top < window.innerHeight - 100) {
    typingStarted = true;
    typeEffect();
  }
});


// 🔥 ABOUT HERO ANIMATION
const aboutHero = document.querySelector(".about-hero");

window.addEventListener("scroll", () => {
  if (!aboutHero) return;

  const top = aboutHero.getBoundingClientRect().top;

  if (top < window.innerHeight - 100) {
    aboutHero.classList.add("active");
  }
});

// HERO ANIMATION TRIGGER
const hero = document.querySelector(".hero");

window.addEventListener("load", () => {
  hero.classList.add("active");
});

// 🔥 SCROLL ANIMATION FIXED
window.addEventListener("DOMContentLoaded", () => {

  const sections = document.querySelectorAll(
    ".about-section, .about-premium, .power-section, .gym-tabs, .cta-red"
  );

  function revealSections() {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;

      if (sectionTop < triggerBottom) {
        section.classList.add("active");
      }
    });
  }

  // RUN ON LOAD
  revealSections();

  // RUN ON SCROLL
  window.addEventListener("scroll", revealSections);

});