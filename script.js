// Reveal sections on scroll
const fadeEls = document.querySelectorAll('.fade-in');

function revealOnScroll() {
  fadeEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// 🌟 AI Bot Interaction
const bot = document.querySelector('.ai-bot');

// Create bot message dynamically
const botMessages = [
  "AI helps teachers personalize learning!",
  "Be aware of data privacy in AI tools.",
  "AI can support, but never replace humans.",
  "Always question AI-generated results!",
  "AI + Ethics = Smarter Future 🔥"
];

bot.addEventListener('click', () => {
  // Remove existing popup if open
  const existingPopup = document.querySelector('.bot-popup');
  if (existingPopup) {
    existingPopup.remove();
    return;
  }

  // Create new popup
  const popup = document.createElement('div');
  popup.classList.add('bot-popup');
  
  // Random message
  popup.textContent = botMessages[Math.floor(Math.random() * botMessages.length)];

  document.body.appendChild(popup);

  // Auto hide after 4 seconds
  setTimeout(() => {
    popup.remove();
  }, 4000);
});
