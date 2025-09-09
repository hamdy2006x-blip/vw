function checkQuiz() {
  let answers = {
    q1: "a",
    q2: "a",
    q3: "b",
    q4: "a",
    q5: "a"
  };

  let score = 0;
  let form = document.forms["quizForm"];

  for (let q in answers) {
    if (form[q].value === answers[q]) {
      score++;
    }
  }

  document.getElementById("result").innerText =
    "Your score: " + score + "/5";
}