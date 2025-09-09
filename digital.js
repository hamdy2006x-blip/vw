// Translate Button
document.getElementById("translateBtn").addEventListener("click", () => {
  const elements = document.querySelectorAll("h2, h3, p, button, label");
  elements.forEach(el => {
    if (el.dataset.lang === "ar") {
      el.textContent = el.dataset.en;
      el.removeAttribute("data-lang");
    } else {
      el.dataset.en = el.textContent;
      el.textContent = "🔄 " + el.textContent + " (عربي)";
      el.dataset.lang = "ar";
    }
  });
});

// Next Button
document.getElementById("nextBtn").addEventListener("click", () => {
  window.location.href = "nextlesson.html"; // غيريها للصفحة اللي بعدها
});

// Quiz Logic
document.getElementById("quizForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let score = 0;
  let total = 5;

  const answers = {
    q1: "b",
    q2: "a",
    q3: "b",
    q4: "a",
    q5: "a"
  };

  for (let q in answers) {
    const radios = document.getElementsByName(q);
    radios.forEach(radio => {
      if (radio.checked && radio.value === answers[q]) {
        score++;
      }
    });
  }

  document.getElementById("result").innerText =
    'You scored ${score} out of ${total}';
});