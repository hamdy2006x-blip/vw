const translateBtn = document.getElementById("translateBtn");
let isEnglish = true;

translateBtn.addEventListener("click", () => {
  const title = document.querySelector("h2");
  const labels = document.querySelectorAll("label");
  const loginBtn = document.querySelector(".login-btn");
  const signupBtn = document.querySelector(".signup-btn");

  if (isEnglish) {
    if (title.textContent.includes("Login")) {
      title.textContent = "تسجيل الدخول إلى CyberLab";
      labels[0].textContent = "اسم المستخدم";
      labels[1].textContent = "كلمة المرور";
      loginBtn.textContent = "تسجيل الدخول";
      signupBtn.textContent = "إنشاء حساب";
    } else {
      title.textContent = "إنشاء حساب جديد";
      labels[0].textContent = "اسم المستخدم";
      labels[1].textContent = "البريد الإلكتروني";
      labels[2].textContent = "كلمة المرور";
      loginBtn.textContent = "إنشاء حساب";
      signupBtn.textContent = "العودة لتسجيل الدخول";
    }
    translateBtn.textContent = "ترجمة للإنجليزية";
    isEnglish = false;
  } else {
    if (title.textContent.includes("تسجيل الدخول")) {
      title.textContent = "Login to CyberLab";
      labels[0].textContent = "Username";
      labels[1].textContent = "Password";
      loginBtn.textContent = "Login";
      signupBtn.textContent = "Sign Up";
    } else {
      title.textContent = "Create an Account";
      labels[0].textContent = "Username";
      labels[1].textContent = "Email";
      labels[2].textContent = "Password";
      loginBtn.textContent = "Sign Up";
      signupBtn.textContent = "Back to Login";
    }
    translateBtn.textContent = "Translate";
    isEnglish = true;
  }
});