// Translate Button
const translateBtn = document.getElementById('translateBtn');

translateBtn.addEventListener('click', () => {
  const heroText = document.querySelector('.hero');
  const descriptionText = document.querySelector('.description');
  const cards = document.querySelectorAll('.card');

  // Hero translation
  heroText.innerHTML = `
    <h1>أهلاً بالمراهقين</h1>
    <p>
      استكشفوا الدورات والتحديات والأنشطة المصممة خصيصاً لتعليم التكنولوجيا والمهارات الرقمية للمراهقين.
    </p>
  `;

  // Description translation
  descriptionText.innerHTML = `
    <p>
      بصفتك مراهقاً على CyberLab، يمكنك الانغماس في الدروس التفاعلية والمشاريع الإبداعية والمسابقات المصممة لتطوير مهاراتك.
      تعلم البرمجة، أساسيات الذكاء الاصطناعي، والأمان الرقمي بطريقة ممتعة وجذابة.
      شارك في الأندية، وشارك الأفكار، وابنِ ملف أعمالك أثناء الاستمتاع بالتعلم.
      دوراتنا مرنة ويمكنك التعلم حسب وتيرتك الخاصة.
      تواصل مع أقرانك وشارك في المسابقات واحصل على الجوائز عند تحقيق الإنجازات.
    </p>
  `;

  // Cards translation
  cards[0].querySelector('h3').textContent = 'أساسيات الذكاء الاصطناعي';
  cards[0].querySelector('p').textContent = 'تعلم أساسيات الذكاء الاصطناعي بطريقة تفاعلية.';
  cards[1].querySelector('h3').textContent = 'السلامة الرقمية';
  cards[1].querySelector('p').textContent = 'تعلم كيفية حماية نفسك وهويتك الرقمية.';
  cards[2].querySelector('h3').textContent = 'البرمجة الممتعة';
  cards[2].querySelector('p').textContent = 'ابدأ البرمجة بمشاريع ممتعة وتحديات للمراهقين.';
  cards[3].querySelector('h3').textContent = 'المشاريع الإبداعية';
  cards[3].querySelector('p').textContent = 'حول أفكارك إلى مشاريع حقيقية وأظهر إبداعك.';
});

// Next Button
const nextBtn = document.querySelector('.next-btn');
nextBtn.addEventListener('click', () => {
  window.location.href = 'nextpage.html';
});