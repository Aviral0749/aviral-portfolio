/* ===============================
   CUSTOM CURSOR
   =============================== */
const cursor = document.querySelector(".cursor");

let mouseX = 0, mouseY = 0, posX = 0, posY = 0;

gsap.ticker.add(() => {
  posX += (mouseX - posX) * 0.14;
  posY += (mouseY - posY) * 0.14;
  gsap.set(cursor, { x: posX, y: posY });
});

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

/* ===============================
   MOBILE MENU
   =============================== */
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
const overlay = document.getElementById("overlay");

menuBtn?.addEventListener("click", () => {
  mobileNav.classList.add("active");
  overlay.classList.add("active");
});

overlay?.addEventListener("click", closeMenu);
mobileNav?.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", closeMenu)
);

function closeMenu() {
  mobileNav.classList.remove("active");
  overlay.classList.remove("active");
}

/* ===============================
   GSAP SCROLL ANIMATIONS
   =============================== */
gsap.registerPlugin(ScrollTrigger);

gsap.from(".about-title", {
  scrollTrigger: {
    trigger: "#about",
    start: "top 80%",
  },
  y: 40,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".about-text", {
  scrollTrigger: {
    trigger: "#about",
    start: "top 75%",
  },
  y: 30,
  opacity: 0,
  duration: 1,
  stagger: 0.35,
  ease: "power3.out"
});
