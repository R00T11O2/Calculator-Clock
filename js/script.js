document.addEventListener("DOMContentLoaded", () => {
  updateDate();
  updateClock();
});

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();
  const ampm = h >= 12 ? "PM" : "AM";

  h = h % 12 || 12;

  document.getElementById("hours").textContent = h.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = m.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = s.toString().padStart(2, "0");
  document.getElementById("ampm").textContent = ampm;

  document.getElementById("hh").style.strokeDashoffset = 440 - (440 * h) / 12;
  document.getElementById("mm").style.strokeDashoffset = 440 - (440 * m) / 60;
  document.getElementById("ss").style.strokeDashoffset = 440 - (440 * s) / 60;

  requestAnimationFrame(updateClock);
}

function updateDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: '2-digit' };
  document.getElementById("calendar-date").textContent = now.toLocaleDateString('en-US', options);

  const day = now.getDay();
  const allDays = document.querySelectorAll(".week-calendar .day");
  allDays.forEach(dayEl => dayEl.classList.remove("active"));
  const current = document.getElementById(`day-${day}`);
  if (current) current.classList.add("active");
}
let currentExpression = '';

function appendNumber(number) {
    currentExpression += number;
    document.getElementById('result').value = currentExpression;
}

function appendOperator(operator) {
    currentExpression += ` ${operator} `;
    document.getElementById('result').value = currentExpression;
}

function calculateResult() {
    try {
        currentExpression = eval(currentExpression.replace('÷', '/').replace('×', '*'));
        document.getElementById('result').value = currentExpression;
    } catch {
        document.getElementById('result').value = 'Error';
    }
}

function clearResult() {
    currentExpression = '';
    document.getElementById('result').value = '';
}

function deleteLastChar() {
    const result = document.getElementById('result');
    result.value = result.value.slice(0, -1);
}
