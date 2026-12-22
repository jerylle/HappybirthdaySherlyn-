let currentSceneScale = 1;

function fitSceneToScreen() {
  const canvas = document.getElementById('party-canvas');
  if (!canvas) return;

  const designWidth = 1060;
  const designHeight = 760;

  const scaleX = window.innerWidth / designWidth;
  const scaleY = window.innerHeight / designHeight;
  currentSceneScale = Math.min(scaleX, scaleY);

  canvas.style.transform = `scale(${currentSceneScale})`;
}

window.addEventListener('resize', fitSceneToScreen);
window.addEventListener('load', fitSceneToScreen);
fitSceneToScreen();

const musicBtn = document.getElementById('music-btn');
const birthdayAudio = document.getElementById('birthday-audio');

musicBtn.addEventListener('click', () => {
  if (birthdayAudio.paused) {
    birthdayAudio.play();
    musicBtn.textContent = 'Pause Song';
    musicBtn.classList.add('playing');
  } else {
    birthdayAudio.pause();
    musicBtn.textContent = 'Play Song';
    musicBtn.classList.remove('playing');
  }
});

const candle = document.getElementById('candle');
const flame = document.getElementById('flame');
const smoke = document.getElementById('smoke');
let isBlownOut = false;

candle.addEventListener('click', () => {
  if (!isBlownOut) {
    flame.classList.add('blown-out');
    smoke.classList.remove('puff');
    void smoke.offsetWidth;
    smoke.classList.add('puff');
    isBlownOut = true;
    launchConfetti();
  } else {
    flame.classList.remove('blown-out');
    smoke.classList.remove('puff');
    isBlownOut = false;
  }
});

const heartBtn = document.getElementById('heart-btn');
const envelope = document.getElementById('envelope');
const letter = document.getElementById('draggable-letter');

let pullProgress = 0;
let isDragging = false;
let startY = 0;
let startProgress = 0;

function updateLetterPosition(progress) {
  pullProgress = Math.max(0, Math.min(1, progress));
  const height = 52 + pullProgress * 165;
  const bottom = 5 + pullProgress * 67;

  letter.style.height = `${height}px`;
  letter.style.bottom = `${bottom}px`;

  if (pullProgress > 0.1) {
    envelope.classList.add('open');
  } else {
    envelope.classList.remove('open');
  }
}

heartBtn.addEventListener('click', () => {
  if (pullProgress > 0.3) {
    updateLetterPosition(0);
  } else {
    updateLetterPosition(1);
  }
});

letter.addEventListener('pointerdown', (e) => {
  isDragging = true;
  startY = e.clientY;
  startProgress = pullProgress;
  letter.classList.add('dragging');
  letter.setPointerCapture(e.pointerId);
});

letter.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const deltaY = (startY - e.clientY) / currentSceneScale;
  const nextProgress = startProgress + deltaY / 150;
  updateLetterPosition(nextProgress);
});

letter.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  letter.classList.remove('dragging');
  letter.releasePointerCapture(e.pointerId);

  if (pullProgress >= 0.45) {
    updateLetterPosition(1);
  } else {
    updateLetterPosition(0);
  }
});

function launchConfetti() {
  const colors = ['#e59ca4', '#ffd54f', '#f48fb1', '#d4af37', '#ffffff'];
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}
