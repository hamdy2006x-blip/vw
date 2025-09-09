document.querySelectorAll(".quiz").forEach(form => {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const nextLessonId = this.getAttribute("data-next");
    if (nextLessonId) {
      document.getElementById(nextLessonId).classList.remove("hidden");
      this.querySelector("button").disabled = true; // يقفل الكويز بعد الحل
    } else {
      alert("🎉 You finished all lessons!");
    }
  });
});