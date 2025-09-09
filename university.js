document.getElementById("translateBtn").addEventListener("click", function() {
  let heroTitle = document.querySelector(".hero h1");
  let heroText = document.querySelector(".hero p");
  let desc = document.querySelector(".description p");
  let cards = document.querySelectorAll(".card h3, .card p");
  let nextBtn = document.querySelector(".next-btn");

  if (heroTitle.dataset.translated === "true") {
    location.reload();
  } else {
    heroTitle.textContent = "مرحباً أيها الطالب الجامعي";
    heroText.textContent = "استكشف الدورات والتحديات والفرص المصممة خصيصاً لطلاب الجامعات في مجالات التكنولوجيا.";
    desc.textContent = "كطالب جامعي على منصة CyberLab، لديك إمكانية الوصول إلى مجموعة متنوعة من الدروس المتقدمة، المشاريع، والمسابقات. تغطي دوراتنا مجالات الذكاء الاصطناعي، الأمن السيبراني، علم البيانات، والمزيد. يمكنك المشاركة في الدروس التفاعلية، المناقشات الجماعية، والمسابقات الدولية. نقدم أيضاً إرشاداً مهنياً، فرص تدريب، ومشاريع لبناء ملفك المهني.";
    
    let translations = [
      ["دورات الذكاء الاصطناعي وتعلم الآلة", "تعلم مستقبل الذكاء الاصطناعي من خلال مشاريع واقعية."],
      ["أساسيات الأمن السيبراني", "أتقن مهارات حماية الأنظمة والشبكات."],
      ["ورش عمل علم البيانات", "حلل البيانات واكتشف الرؤى الخفية."],
      ["الإرشاد المهني", "احصل على توجيه وفرص تدريب ونصائح مهنية."]
    ];

    cards.forEach((el, idx) => {
      let pairIndex = Math.floor(idx / 2);
      el.textContent = idx % 2 === 0 ? translations[pairIndex][0] : translations[pairIndex][1];
    });

    nextBtn.textContent = "التالي";
    heroTitle.dataset.translated = "true";
  }
});
// Sidebar icon colors based on background
function updateSidebarIcons(){
    const body=document.body;
    const icons=document.querySelectorAll('.sidebar a i');
    const isLight=body.style.background.includes('fc'); // simple check for light gradient
    icons.forEach(icon=>{ icon.style.color=isLight?'#000':'#fff'; });
}
updateSidebarIcons();