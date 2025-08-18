// ============================
// 🌍 Initialize on DOM Load
// ============================
document.addEventListener("DOMContentLoaded", () => {
  updateDate();
  updateClock();
});

// ============================
// ⏰ Digital Clock Functions
// ============================
function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();
  const ampm = h >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  h = h % 12 || 12;

  // Update text values
  document.getElementById("hours").textContent = h.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = m.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = s.toString().padStart(2, "0");
  document.getElementById("ampm").textContent = ampm;

  // Update circle progress
  document.getElementById("hh").style.strokeDashoffset = 440 - (440 * h) / 12;
  document.getElementById("mm").style.strokeDashoffset = 440 - (440 * m) / 60;
  document.getElementById("ss").style.strokeDashoffset = 440 - (440 * s) / 60;

  requestAnimationFrame(updateClock);
}

// ============================
// 📅 Calendar Functions
// ============================
function updateDate() {
  const now = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "2-digit" };

  // Display full formatted date
  document.getElementById("calendar-date").textContent = now.toLocaleDateString("en-US", options);

  // Highlight current day
  const day = now.getDay();
  const allDays = document.querySelectorAll(".week-calendar .day");
  allDays.forEach(dayEl => dayEl.classList.remove("active"));

  const current = document.getElementById(`day-${day}`);
  if (current) current.classList.add("active");
}

// ============================
// 🧮 Calculator Functions
// ============================
let currentExpression = "";

// Append numbers
function appendNumber(number) {
  currentExpression += number;
  document.getElementById("result").value = currentExpression;
}

// Append operators
function appendOperator(operator) {
  currentExpression += ` ${operator} `;
  document.getElementById("result").value = currentExpression;
}

// Evaluate expression
function calculateResult() {
  try {
    currentExpression = eval(
      currentExpression.replace("÷", "/").replace("×", "*")
    );
    document.getElementById("result").value = currentExpression;
  } catch {
    document.getElementById("result").value = "Error";
  }
}

// Clear result
function clearResult() {
  currentExpression = "";
  document.getElementById("result").value = "";
}

// Delete last character
function deleteLastChar() {
  const result = document.getElementById("result");
  result.value = result.value.slice(0, -1);
}
