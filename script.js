// ===========================
// TYPING EFFECT
// ===========================
const phrases = [
  "Aspiring Software Developer & AI Enthusiast",
  "B.Tech IT Student @ Agni College of Technology",
  "Intern @ Megsyra · Building Real-World Solutions",
  "Passionate about AI, Web & Innovation"
];
let phraseIdx = 0, charIdx = 0, deleting = false;

function typeWriter() {
  const el = document.getElementById("typing");
  if (!el) return;
  const current = phrases[phraseIdx];

  if (!deleting) {
    el.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      setTimeout(() => { deleting = true; typeWriter(); }, 2200);
      return;
    }
    setTimeout(typeWriter, 55);
  } else {
    el.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeWriter, 400);
      return;
    }
    setTimeout(typeWriter, 28);
  }
}
typeWriter();

// ===========================
// FLOATING FLOWERS (replaces particles)
// ===========================
(function spawnFlowers() {
  const container = document.getElementById('flowers-bg');
  if (!container) return;
  const flowerEmojis = ['🌸', '🌿', '🌺', '🌼', '🍃', '✨', '🌷', '🌱'];
  for (let i = 0; i < 18; i++) {
    const f = document.createElement('div');
    f.className = 'floating-flower';
    f.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
    const size = Math.random() * 1.2 + 0.6;
    const left = Math.random() * 100;
    const duration = Math.random() * 25 + 15;
    const delay = Math.random() * 20;
    f.style.cssText = `
      position: absolute;
      font-size: ${size}rem;
      left: ${left}%;
      bottom: -50px;
      opacity: 0.5;
      pointer-events: none;
      animation: flower-float ${duration}s linear ${delay}s infinite;
      filter: blur(0.5px);
    `;
    container.appendChild(f);
  }
})();

// Add flower-float keyframes via JS
const flowerStyle = document.createElement('style');
flowerStyle.textContent = `
  @keyframes flower-float {
    0% { transform: translateY(0) rotate(0deg) translateX(0); opacity: 0; }
    5% { opacity: 0.6; }
    25% { transform: translateY(-25vh) rotate(45deg) translateX(20px); }
    50% { transform: translateY(-50vh) rotate(90deg) translateX(-15px); opacity: 0.5; }
    75% { transform: translateY(-75vh) rotate(135deg) translateX(25px); }
    95% { opacity: 0.4; }
    100% { transform: translateY(-110vh) rotate(180deg) translateX(0); opacity: 0; }
  }
`;
document.head.appendChild(flowerStyle);

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.navbar ul');
hamburger?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

// ===========================
// SCROLL REVEAL
// ===========================
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => revealObserver.observe(el));

// Section titles underline animation
document.querySelectorAll('.section-title').forEach(el => {
  const obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); }
  }, { threshold: 0.3 });
  obs.observe(el);
});

// ===========================
// COUNTER ANIMATION
// ===========================
function animateCount(el, target) {
  let count = 0;
  const step = Math.ceil(target / 40);
  const interval = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count;
    if (count >= target) clearInterval(interval);
  }, 40);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stat = entry.target;
      const countEl = stat.querySelector('.count-num');
      const target = parseInt(stat.dataset.count);
      if (countEl && target) animateCount(countEl, target);
      statsObserver.unobserve(stat);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat[data-count]').forEach(el => statsObserver.observe(el));

// ===========================
// BACK TO TOP
// ===========================
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) topBtn.classList.add('show');
  else topBtn.classList.remove('show');
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===========================
// CARD HOVER TILT (subtle)
// ===========================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `translateY(-12px) rotateY(${x/30}deg) rotateX(${-y/30}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});