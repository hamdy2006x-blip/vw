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
    "Welcome Employees": "أهلاً بالموظفين",
    "Explore practical skills and professional tools designed to help employees boost their productivity and career growth.": "اكتشف المهارات العملية والأدوات المهنية المصممة لمساعدة الموظفين على زيادة إنتاجيتهم وتطوير حياتهم المهنية.",
    "Office Productivity": "إنتاجية المكتب",
    "Learn Microsoft Office, Google Workspace, and project tools effectively.": "تعلم استخدام برامج مايكروسوفت أوفيس وGoogle Workspace وأدوات المشاريع بكفاءة.",
    "Communication Skills": "مهارات التواصل",
    "Improve your teamwork, leadership, and negotiation abilities.": "طور مهارات العمل الجماعي والقيادة والتفاوض.",
    "AI Tools at Work": "أدوات الذكاء الاصطناعي في العمل",
    "Boost productivity using AI for reports, data, and workflow automation.": "زد إنتاجيتك باستخدام الذكاء الاصطناعي للتقارير والبيانات وأتمتة سير العمل.",
    "Workplace Cybersecurity": "الأمن السيبراني في مكان العمل",
    "Protect your company and personal data from online threats.": "احم شركتك وبياناتك الشخصية من التهديدات الإلكترونية."
  };
  return translations[text] || text;
}

// Next button functionality (مثال يوديك لصفحة home)
document.getElementById("nextBtn").addEventListener("click", function () {
  window.location.href = "home.html"; // غيريها باللينك اللي عايزة يودّي عليه
});