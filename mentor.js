// Translation
document.getElementById("translateBtn").addEventListener("click", function() {
  let heroTitle = document.querySelector(".hero h1");
  let heroText = document.querySelector(".hero p");
  let joinTitle = document.querySelector(".join-mentor h2");
  let nextBtn = document.querySelector(".next-btn");

  if (heroTitle.dataset.translated === "true") {
    location.reload();
  } else {
    heroTitle.textContent = "قابلوا مدربينا";
    heroText.textContent = "نربطك بمدربين خبراء ليرشدوا رحلتك في التكنولوجيا والمهارات الرقمية.";
    joinTitle.textContent = "انضم كمدرب";
    nextBtn.textContent = "التالي";
    heroTitle.dataset.translated = "true";
  }
});

// Mentor form
document.getElementById("mentorForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("mentorName").value;
  alert("شكراً يا " + name + "! تم استلام طلبك كمدرب. سنتواصل معك قريباً.");
  this.reset();
});