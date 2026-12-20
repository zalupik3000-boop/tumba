const viewer = document.getElementById('viewer');
const toggleBtn = document.getElementById('toggle-rotate');

// Автовращение по умолчанию выключено (в HTML auto-rotate="false")
let isRotating = false;

toggleBtn.addEventListener('click', () => {
  isRotating = !isRotating;
  viewer.autoRotate = isRotating;

  if (isRotating) {
    toggleBtn.textContent = 'Отключить автовращение';
    toggleBtn.classList.add('active');
  } else {
    toggleBtn.textContent = 'Включить автовращение';
    toggleBtn.classList.remove('active');
  }
});