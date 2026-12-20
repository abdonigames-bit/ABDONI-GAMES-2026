JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // قائمة الهاتف
  const menuBtn = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("active");
    });
  }

  // الانتقال إلى الأقسام
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });

        if (nav) nav.classList.remove("active");
      }
    });
  });

  // أزرار المعلومات
  const message = document.getElementById("toolMessage");

  document.querySelectorAll("[data-info]").forEach(function (button) {
    button.addEventListener("click", function () {

      if (!message) return;

      if (button.dataset.info === "free") {
        message.textContent =
          "تابع المهام والفعاليات الرسمية للحصول على المكافآت المجانية.";
      }

      if (button.dataset.info === "paid") {
        message.textContent =
          "اشترِ الجواهر من المتجر الرسمي داخل اللعبة.";
      }

      message.style.display = "block";
    });
  });

  console.log("ABDONI GAMES 2026 READY");
});
