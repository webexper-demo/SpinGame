const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");

let rotation = 0;

spinBtn.addEventListener("click", () => {
  const randomSpin = Math.floor(Math.random() * 360) + 1440;
  rotation += randomSpin;
  wheel.style.transform = `rotate(${rotation}deg)`;
});
