document.getElementById("translateBtn").addEventListener("click", function () {
  let heroTitle = document.querySelector(".hero h1");
  let cards = document.querySelectorAll(".card h3, .card p");
  let nextBtn = document.querySelector(".next-btn");

  if (heroTitle.dataset.translated === "true") {
    // ترجمة للإنجليزي
    heroTitle.textContent = "Welcome Mothers";

    let translationsEn = [
      ["AI Basics", "Understand artificial intelligence and how it helps daily life."],
      ["Digital Tools", "Learning productivity each tools for moms."],
      ["Online Safety", "Protect your family online and practice safe browsing habits."],
      ["Career Guidance", "Learn skills that can help you in work or personal projects."]
    ];

    cards.forEach((el, idx) => {
      let pairIndex = Math.floor(idx / 2);
      el.textContent = idx % 2 === 0 ? translationsEn[pairIndex][0] : translationsEn[pairIndex][1];
    });

    nextBtn.textContent = "Next";
    heroTitle.dataset.translated = "false";
  } else {
    // ترجمة للعربي
    heroTitle.textContent = "مرحباً أيتها الأمهات";

    let translationsAr = [
      ["مبادئ الذكاء الاصطناعي", "افهمي الذكاء الاصطناعي وكيف يساعد في حياتك اليومية."],
      ["الأدوات الرقمية", "تعلمي أدوات الإنتاجية المفيدة للأمهات."],
      ["السلامة على الإنترنت", "احمي عائلتك عبر الإنترنت ومارسي التصفح الآمن."],
      ["الإرشاد المهني", "تعلمي مهارات تساعدك في العمل أو المشاريع الشخصية."]
    ];

    cards.forEach((el, idx) => {
      let pairIndex = Math.floor(idx / 2);
      el.textContent = idx % 2 === 0 ? translationsAr[pairIndex][0] : translationsAr[pairIndex][1];
    });

    nextBtn.textContent = "التالي";
    heroTitle.dataset.translated = "true";
  }
});