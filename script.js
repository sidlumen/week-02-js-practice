// --- Counter ---
let count = 0;
const display = document.getElementById("count-display");

// Wire up the three buttons:
// Increment: add 1 to count and update display
// Decrement: subtract 1 and update display
// Reset: set count to 0 and update display

document.getElementById("increment-btn").addEventListener("click", () => {
  count = count + 1;
  display.textContent = count;
});

document.getElementById("decrement-btn").addEventListener("click", () => {
  count = count - 1;
  display.textContent = count;
});

document.getElementById("reset-btn").addEventListener("click", () => {
  count = 0;
  display.textContent = count;
});
