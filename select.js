document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name && email && message) {
    alert("✨ شكراً يا " + name + "! رسالتك وصلت بنجاح.");
    document.getElementById("messageForm").reset();
  } else {
    alert("⚠️ من فضلك املى كل الخانات.");
  }
});