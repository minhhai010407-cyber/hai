// 🔐 đổi ngày sinh ở đây (VD: 12052005)
const PASSWORD = "29122006";

const lockScreen = document.getElementById("lockScreen");
const card = document.getElementById("birthdayCard");
const error = document.getElementById("error");

// kiểm tra mật khẩu
function checkPassword() {
  const input = document.getElementById("passwordInput").value;

  if (input === PASSWORD) {
    lockScreen.classList.add("hidden");
    card.classList.remove("hidden");
    startEffects();
  } else {
    error.style.display = "block";
  }
}

// ===== HIỆU ỨNG =====
const canvas = document.getElementById("effects");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createParticle() {
  const emojis = ["💖", "🧸", "✨"];
  particles.push({
    x: Math.random() * canvas.width,
    y: -20,
    size: Math.random() * 20 + 15,
    speed: Math.random() * 1.5 + 0.5,
    emoji: emojis[Math.floor(Math.random() * emojis.length)]
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.font = `${p.size}px serif`;
    ctx.fillText(p.emoji, p.x, p.y);
    p.y += p.speed;
  });
  particles = particles.filter(p => p.y < canvas.height + 50);
}

function startEffects() {
  setInterval(createParticle, 300);
  function animate() {
    drawParticles();
    requestAnimationFrame(animate);
  }
  animate();
}
