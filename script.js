const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const choiceRow = document.querySelector('.choice-row');
const happySticker = document.getElementById('happySticker');
const sadSticker = document.getElementById('sadSticker');

let yesScale = 1;
let noScale = 1;
let noHidden = false;
let noX = 0;
let noY = 0;
let noClickCount = 0;
let noCornerIndex = 0;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function moveNoToCorner() {
  const corners = [
    { x: -160, y: -70 },
    { x: 160, y: -70 },
    { x: -160, y: 70 },
    { x: 160, y: 70 },
  ];

  const corner = corners[noCornerIndex % corners.length];
  noCornerIndex += 1;

  noX = corner.x;
  noY = corner.y;
}

function updateButtonSizes() {
  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.setProperty('--no-scale', noScale);
  noBtn.style.setProperty('--no-x', `${noX}px`);
  noBtn.style.setProperty('--no-y', `${noY}px`);
  noBtn.classList.toggle('is-hidden', noHidden || noScale <= 0.32);
}

noBtn.addEventListener('click', (event) => {
  if (noHidden) {
    return;
  }

  yesScale = Math.min(yesScale + 0.18, 2.8);
  noClickCount += 1;
  noScale = Math.max(noScale - 0.12, 0.28);
  noHidden = false;
  moveNoToCorner();
  happySticker.hidden = true;
  sadSticker.hidden = false;
  updateButtonSizes();

  if (noClickCount >= 5) {
    window.setTimeout(() => {
      noHidden = true;
      updateButtonSizes();
    }, 220);
  }
});

yesBtn.addEventListener('click', () => {
  yesBtn.textContent = 'เย้ยยยยยย';
  yesBtn.style.transform = 'scale(1.08)';
  sadSticker.hidden = true;
  happySticker.hidden = false;
});

updateButtonSizes();
