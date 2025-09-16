function applyListeners(div) {
  let transitioningToColor = false;
  let mouseIsOver = false;

  div.addEventListener('mouseover', function() {
    mouseIsOver = true;
    transitioningToColor = true;
    div.style.transition = "background 0.4s ease";
    div.style.backgroundColor = randomRGB();
  });

  div.addEventListener('transitionend', function(e) {
    if (e.propertyName === "background-color") {
      transitioningToColor = false;
      // If the mouse is not over the div when the color transition ends, start transition back to white
      if (!mouseIsOver) {
        div.style.transition = "background 4s ease";
        div.style.backgroundColor = "";
      }
    }
  });

  div.addEventListener('mouseout', function() {
    mouseIsOver = false;
    // If transition to color is done, start transition back to white immediately
    if (!transitioningToColor) {
      div.style.transition = "background 4s ease";
      div.style.backgroundColor = "";
    }
    // Otherwise, do nothing; transitionend handler will handle it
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
