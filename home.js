document.getElementById("translateBtn").addEventListener("click", function () {
  const heroTitle = document.querySelector(".hero h1");
  const heroText = document.querySelector(".hero p");
  const btnStart = document.querySelector(".hero .btn");
  const featureTitles = document.querySelectorAll(".feature-card h3");
  const featureTexts = document.querySelectorAll(".feature-card p");

  let translations = {
    hero: ["Welcome to CyberLab", "مرحبًا بكم في سايبرلاب"],
    heroText: [
      "We are here to bridge the digital literacy gap and teach essential tech skills in a fun and practical way. Join us to start your learning journey today!",
      "نحن هنا لنسد فجوة الأمية الرقمية ونعلم المهارات التقنية الأساسية بطريقة ممتعة وعملية. انضم إلينا لبدء رحلتك التعليمية اليوم!"
    ],
    btnStart: ["Get Started", "ابدأ الآن"],
    features: [
      ["Learn Programming", "تعلم البرمجة"],
      ["Artificial Intelligence", "الذكاء الاصطناعي"],
      ["Innovative Thinking", "التفكير الإبداعي"]
    ],
    featuresText: [
      ["Comprehensive courses that take you from beginner to pro with clear and simple lessons.", "دورات شاملة تأخذك من المبتدئ إلى المحترف من خلال دروس واضحة وبسيطة."],
      ["Explore the fundamentals of AI and machine learning with practical exercises and projects.", "استكشف أساسيات الذكاء الاصطناعي وتعلم الآلة من خلال تدريبات ومشاريع عملية."],
      ["Boost your creativity and problem-solving skills through technology-driven challenges.", "عزز إبداعك ومهاراتك في حل المشكلات عبر تحديات مدفوعة بالتكنولوجيا."]
    ]
  };

  if (heroTitle.dataset.translated === "true") {
    heroTitle.textContent = translations.hero[0];
    heroText.textContent = translations.heroText[0];
    btnStart.textContent = translations.btnStart[0];
    featureTitles.forEach((el, idx) => el.textContent = translations.features[idx][0]);
    featureTexts.forEach((el, idx) => el.textContent = translations.featuresText[idx][0]);
    heroTitle.dataset.translated = "false";
  } else {
    heroTitle.textContent = translations.hero[1];
    heroText.textContent = translations.heroText[1];
    btnStart.textContent = translations.btnStart[1];
    featureTitles.forEach((el, idx) => el.textContent = translations.features[idx][1]);
    featureTexts.forEach((el, idx) => el.textContent = translations.featuresText[idx][1]);
    heroTitle.dataset.translated = "true";
  }
});