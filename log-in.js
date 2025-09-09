document.getElementById("translateBtn").addEventListener("click", function () {
  const heroTitle = document.querySelector(".hero h1");
  const heroText = document.querySelector(".hero p");
  const courseTitles = document.querySelectorAll(".course-text h2");
  const courseTexts = document.querySelectorAll(".course-text p");

  let translations = {
    hero: ["Welcome to Courses", "مرحبًا بكم في الدورات"],
    heroText: ["Select Your Path to know your courses", "اختر مسارك لتتعرف على الدورات الخاصة بك"],
    courses: [
      ["Mothers", "الأمهات"],
      ["Employees", "الموظفون"],
      ["University Students", "طلاب الجامعة"],
      ["Teenagers", "المراهقون"],
      ["Kids", "الأطفال"],
      ["Mentors", "الموجهون"]
    ],
    coursesText: [
      ["Learn digital skills to manage your home, work efficiently online, and stay updated with technology trends. These courses are designed for mothers who want to explore new digital tools and applications in their daily life.",
       "تعلمي المهارات الرقمية لإدارة منزلك، والعمل بكفاءة عبر الإنترنت، والبقاء على اطلاع بآخر الاتجاهات التكنولوجية. هذه الدورات مصممة للأمهات الراغبات في استكشاف أدوات وتطبيقات رقمية جديدة في حياتهن اليومية."],
      ["Enhance your professional skills with courses tailored to employees. Learn essential software, productivity tools, and digital strategies to excel in your workplace and career development.",
       "طوّري مهاراتك المهنية من خلال دورات مخصصة للموظفين. تعلمي البرامج الأساسية وأدوات الإنتاجية والاستراتيجيات الرقمية للتميز في مكان العمل وتطوير حياتك المهنية."],
      ["Get the knowledge you need to succeed at university. Our courses cover coding, research skills, and digital tools to support learning and project management for students.",
       "احصلي على المعرفة التي تحتاجينها للنجاح في الجامعة. تشمل دوراتنا البرمجة ومهارات البحث والأدوات الرقمية لدعم التعلم وإدارة المشاريع للطلاب."],
      ["Fun and interactive courses designed for teenagers. Learn programming basics, creative digital projects, and online safety skills to prepare for the future in a safe digital environment.",
       "دورات ممتعة وتفاعلية مخصصة للمراهقين. تعلمي أساسيات البرمجة والمشاريع الرقمية الإبداعية ومهارات الأمان على الإنترنت للاستعداد للمستقبل في بيئة رقمية آمنة."],
      ["Engaging and simple courses for children. Teach your kids basic coding, creative arts, and digital literacy in a fun and educational way that keeps them curious and active online.",
       "دورات مشوقة وبسيطة للأطفال. علمي أطفالك أساسيات البرمجة والفنون الإبداعية والثقافة الرقمية بطريقة ممتعة وتعليمية تحافظ على فضولهم ونشاطهم عبر الإنترنت."],
      ["Courses for mentors to guide others in digital literacy. Learn how to support learners of all ages, create projects, and use AI and digital tools to teach effectively.",
       "دورات للموجهين لمساعدة الآخرين على اكتساب الثقافة الرقمية. تعلمي كيفية دعم المتعلمين من جميع الأعمار، وإنشاء المشاريع، واستخدام الذكاء الاصطناعي والأدوات الرقمية للتدريس بفعالية."]
    ]
  };

  if (heroTitle.dataset.translated === "true") {
    heroTitle.textContent = translations.hero[0];
    heroText.textContent = translations.heroText[0];
    courseTitles.forEach((el, idx) => el.textContent = translations.courses[idx][0]);
    courseTexts.forEach((el, idx) => el.textContent = translations.coursesText[idx][0]);
    heroTitle.dataset.translated = "false";
  } else {
    heroTitle.textContent = translations.hero[1];
    heroText.textContent = translations.heroText[1];
    courseTitles.forEach((el, idx) => el.textContent = translations.courses[idx][1]);
    courseTexts.forEach((el, idx) => el.textContent = translations.coursesText[idx][1]);
    heroTitle.dataset.translated = "true";
  }
});