const canvas = document.getElementById("threecanvas");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");
const bookTableBtn = document.getElementById("bookTableBtn");
const viewMenuBtn = document.getElementById("viewMenuBtn");

let cartItems = 0;
let toastTimeout;

const showToast = (message) => {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2200);
};

document.querySelectorAll(".menu-btn").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    showToast(`${button.dataset.item} added to cart`);
  });
});

bookTableBtn.addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  showToast("Table request ready");
});

viewMenuBtn.addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

ScrollReveal().reveal(
  ".section-header, .about-cards, .menu-card, .image-tile, .video-card, .contact-form",
  {
    distance: "40px",
    duration: 900,
    easing: "ease-out",
    origin: "bottom",
    interval: 120,
  }
);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0f0d0b, 3, 12);

const camera = new THREE.PerspectiveCamera(
  45,
  canvas.clientWidth / canvas.clientHeight,
  0.1,
  100
);
camera.position.set(0, 1.6, 5.5);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(canvas.clientWidth, canvas.clientHeight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xfff3e0, 1.1);
directionalLight.position.set(3, 5, 4);
scene.add(directionalLight);

const rimLight = new THREE.PointLight(0xd8a15d, 0.8, 12);
rimLight.position.set(-3, 2, -2);
scene.add(rimLight);



const clock = new THREE.Clock();

const animate = () => {
  const elapsed = clock.getElapsedTime();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
};

animate();

const handleResize = () => {
  const { clientWidth, clientHeight } = canvas;
  if (clientWidth === 0 || clientHeight === 0) return;
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(clientWidth, clientHeight);
};

window.addEventListener("resize", handleResize);

const contactForm = document.querySelector(".contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Reservation request sent");
  contactForm.reset();
});
