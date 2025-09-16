function applyListeners(div) {
  div.addEventListener('mouseover', function() {
    div.style.transition = "background 0.4s ease";
    div.style.backgroundColor = randomRGB();
  });

  div.addEventListener('mouseout', function() {
    // Wait for the transition to color to finish
    div.addEventListener('transitionend', function handler(e) {
      if (e.propertyName === "background-color") {
        div.style.transition = "background 4s ease";
        div.style.backgroundColor = ""; // returns to default
        div.removeEventListener('transitionend', handler);
      }
    });
  });
}

function randomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function calculateDivSize(i) {
    return Math.floor(1600/i); // 1600px is the width of the container
}
function generateGrid(gSize) {
    const gridContainer = document.getElementById('container');
    gridContainer.innerHTML = ""; // Clear previous grid
    for (let i = 0; i < gSize * gSize; i++) {
        let cell = document.createElement('div');
        cell.className = 'grid-item';
        const size = calculateDivSize(gSize);
        cell.style.width = `${size}px`;
        cell.style.height = `${size}px`;
        applyListeners(cell);
        gridContainer.appendChild(cell);
    }
}
generateGrid(16);

const gridSizeInput = document.getElementById('sizeInput');
const resizeBtn = document.getElementById('resizeBtn');

resizeBtn.addEventListener('click', function() {
    const newSize = parseInt(gridSizeInput.value);
    if (newSize && newSize > 0) {
        generateGrid(newSize);
    }
});
