// Elements
const startLessonBtn = document.getElementById("startLessonBtn");
const lessonContent = document.getElementById("lessonContent");
const doQuizBtn = document.getElementById("doQuizBtn");
const quizSection = document.getElementById("quizSection");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const nextBtn = document.getElementById("nextBtn");
const translateBtn = document.getElementById("translateBtn");

// Translation text
let isArabic = false;
const translations = {
  en: {
    mainTitle: "Artificial Intelligence - Learning Hub",
    mainDesc: "Learn Artificial Intelligence step by step through lessons and test yourself with quizzes.",
    lessonTitle: "Lesson 1: Introduction to AI",
    quizHeader: "Quiz: Test Your Knowledge",
  },
  ar: {
    mainTitle: "الذكاء الاصطناعي - مركز التعلم",
    mainDesc: "تعلم الذكاء الاصطناعي خطوة بخطوة من خلال الدروس واختبر نفسك بالاختبارات.",
    lessonTitle: "الدرس 1: مقدمة في الذكاء الاصطناعي",
    quizHeader: "اختبار: اختبر معلوماتك",
  }
};

// Start Lesson
startLessonBtn.addEventListener("click", () => {
  lessonContent.classList.remove("hidden");
  startLessonBtn.style.display = "none";
});

// Show Quiz
doQuizBtn.addEventListener("click", () => {
  quizSection.classList.remove("hidden");
  doQuizBtn.style.display = "none";
});

// Quiz Submission
quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let score = 0;
  const answers = {
    q1: "b",
    q2: "b",
    q3: "b",
    q4: "a",
    q5: "b",
    q6: "c",
    q7: "a"
  };

  Object.keys(answers).forEach((q) => {
    if (quizForm[q].value === answers[q]) {
      score++;
    }
  });

  if (score === 7) {
    quizResult.textContent = "Excellent! You passed the quiz 🎉";
    nextBtn.disabled = false;
  } else {
    quizResult.textContent = 'You scored ${score}/7. Try again!';
  }
});

// Translate Button
translateBtn.addEventListener("click", () => {
  isArabic = !isArabic;
  const lang = isArabic ? "ar" : "en";
  document.getElementById("mainTitle").textContent = translations[lang].mainTitle;
  document.getElementById("mainDesc").textContent = translations[lang].mainDesc;
  document.getElementById("lessonTitle").textContent = translations[lang].lessonTitle;
  document.getElementById("quizHeader").textContent = translations[lang].quizHeader;
  translateBtn.textContent = isArabic ? "ترجم للإنجليزية" : "Translate";
});