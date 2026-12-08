const canvas = document.getElementById("projectile-canvas");
const context = canvas.getContext("2d");
const speedInput = document.getElementById("speed");
const angleInput = document.getElementById("angle");
const speedValue = document.getElementById("speed-value");
const angleValue = document.getElementById("angle-value");
const result = document.getElementById("simulation-result");

function drawSimulation() {
  const speed = Number(speedInput.value);
  const angle = Number(angleInput.value) * Math.PI / 180;
  const gravity = 9.81;
  const flightTime = 2 * speed * Math.sin(angle) / gravity;
  const range = speed * speed * Math.sin(2 * angle) / gravity;
  const height = speed * speed * Math.sin(angle) ** 2 / (2 * gravity);
  const scale = Math.min(620 / range, 250 / height);
  const baseline = 320;

  speedValue.value = speed;
  angleValue.value = angleInput.value;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#94a3b8";
  context.beginPath();
  context.moveTo(45, baseline);
  context.lineTo(680, baseline);
  context.stroke();
  context.strokeStyle = "#2563eb";
  context.lineWidth = 3;
  context.beginPath();
  for (let step = 0; step <= 60; step += 1) {
    const time = flightTime * step / 60;
    const x = speed * Math.cos(angle) * time;
    const y = speed * Math.sin(angle) * time - gravity * time * time / 2;
    const screenX = 45 + x * scale;
    const screenY = baseline - y * scale;
    if (step === 0) context.moveTo(screenX, screenY);
    else context.lineTo(screenX, screenY);
  }
  context.stroke();
  context.lineWidth = 1;
  result.textContent = `Uçuş müddəti: ${flightTime.toFixed(2)} s · Maksimum hündürlük: ${height.toFixed(2)} m · Üfüqi məsafə: ${range.toFixed(2)} m`;
}

speedInput.addEventListener("input", drawSimulation);
angleInput.addEventListener("input", drawSimulation);
document.getElementById("reset").addEventListener("click", () => {
  speedInput.value = 20;
  angleInput.value = 45;
  drawSimulation();
});
drawSimulation();
