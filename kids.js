// Translate button functionality
document.getElementById("translateBtn").addEventListener("click", function () {
  const elements = document.querySelectorAll("h1, h3, p");
  elements.forEach(el => {
    if (el.dataset.lang === "ar") {
      el.innerText = el.dataset.original;
      el.removeAttribute("data-lang");
    } else {
      el.dataset.original = el.innerText;
      el.innerText = translateToArabic(el.innerText);
      el.dataset.lang = "ar";
    }
  });
});

// Dummy translation function
function translateToArabic(text) {
  const translations = {
    "Welcome Kids": "أهلاً بالأطفال",
    "Explore fun and easy lessons made just for kids! This page helps children learn about technology, safety online, creative problem-solving, and simple coding games. With colorful visuals and interactive content, kids can discover the basics of the digital world in a safe and playful way.": "اكتشف دروساً ممتعة وسهلة مصممة خصيصاً للأطفال! تساعد هذه الصفحة الأطفال على تعلم التكنولوجيا، الأمان على الإنترنت، حل المشكلات الإبداعي، وألعاب البرمجة البسيطة. مع صور ملونة ومحتوى تفاعلي، يمكن للأطفال اكتشاف أساسيات العالم الرقمي بطريقة آمنة ومرحة.",
    "Fun Coding": "برمجة ممتعة",
    "Learn to code with simple games and colorful puzzles.": "تعلم البرمجة من خلال ألعاب بسيطة وألغاز ملونة.",
    "Online Safety": "السلامة على الإنترنت",
    "Discover how to stay safe while playing and learning online.": "تعرف على كيفية البقاء آمناً أثناء اللعب والتعلم عبر الإنترنت.",
    "Robotics for Kids": "الروبوت للأطفال",
    "Enjoy building simple robots with fun experiments.": "استمتع ببناء روبوتات بسيطة من خلال تجارب ممتعة.",
    "Creative Games": "ألعاب إبداعية",
    "Play educational games that boost your imagination and teamwork.": "العب ألعاباً تعليمية تعزز خيالك والعمل الجماعي."
  };
  return translations[text] || text;
}

// Next button functionality
document.getElementById("nextBtn").addEventListener("click", function () {
  window.location.href = "home.html"; // غيريها للصفحة اللي بعدها
});