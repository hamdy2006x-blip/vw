document.getElementById("translateBtn").addEventListener("click", function () {
  const heroTitle = document.querySelector(".hero h1");
  const heroText = document.querySelector(".hero p");
  const aboutTitles = document.querySelectorAll(".about-card h2");
  const aboutTexts = document.querySelectorAll(".about-card p");

  let translations = {
    hero: ["About CyberLab", "عن سايبرلاب"],
    heroText: [
      "Empowering everyone with digital skills and creativity",
      "تمكين الجميع بالمهارات الرقمية والإبداع"
    ],
    aboutTitles: [
      ["Our History", "تاريخنا"],
      ["Our Mission", "مهمتنا"],
      ["Target Audience", "الفئة المستهدفة"],
      ["Our Team", "فريقنا"],
      ["Special Offers", "عروض خاصة"]
    ],
    aboutTexts: [
      ["CyberLab was founded to bridge the digital literacy gap. We started with small workshops and gradually developed comprehensive courses for all ages.",
       "تم تأسيس سايبرلاب لسد فجوة الأمية الرقمية. بدأنا بورش صغيرة وتطورنا تدريجيًا لتقديم دورات شاملة لجميع الأعمار."],
      ["To empower individuals with digital skills to succeed in a tech-driven world. We focus on practical learning, creativity, and real-life applications.",
       "هدفنا تمكين الأفراد بالمهارات الرقمية للنجاح في عالم تقوده التكنولوجيا. نركز على التعلم العملي والإبداع والتطبيقات الواقعية."],
      ["We offer courses for mothers, employees, university students, teenagers, kids, and mentors, tailored to each group for effective learning.",
       "نقدم دورات للأمهات والموظفين وطلاب الجامعات والمراهقين والأطفال والموجهين، مصممة خصيصًا لكل فئة للتعلم الفعّال."],
      ["CyberLab is managed by a team of educators, programmers, and digital experts dedicated to delivering high-quality and engaging content.",
       "يُدار سايبرلاب بواسطة فريق من المعلمين والمبرمجين وخبراء التكنولوجيا المكرسين لتقديم محتوى عالي الجودة وجذاب."],
      ["Enjoy discounts, seasonal promotions, and packages designed to make learning digital skills accessible and affordable for everyone.",
       "استمتع بالخصومات والعروض الموسمية والباقات المصممة لجعل تعلم المهارات الرقمية متاحًا وبأسعار مناسبة للجميع."]
    ]
  };

  if (heroTitle.dataset.translated === "true") {
    heroTitle.textContent = translations.hero[0];
    heroText.textContent = translations.heroText[0];
    aboutTitles.forEach((el, idx) => el.textContent = translations.aboutTitles[idx][0]);
    aboutTexts.forEach((el, idx) => el.textContent = translations.aboutTexts[idx][0]);
    heroTitle.dataset.translated = "false";
  } else {
    heroTitle.textContent = translations.hero[1];
    heroText.textContent = translations.heroText[1];
    aboutTitles.forEach((el, idx) => el.textContent = translations.aboutTitles[idx][1]);
    aboutTexts.forEach((el, idx) => el.textContent = translations.aboutTexts[idx][1]);
    heroTitle.dataset.translated = "true";
  }
});