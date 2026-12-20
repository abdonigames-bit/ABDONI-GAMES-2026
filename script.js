JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // زر القائمة
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("active");
    });
  }

  // رسالة أزرار المعلومات
  const message = document.getElementById("toolMessage");

  document.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-info]");

    if (!button || !message) return;

    if (button.dataset.info === "free") {
      message.textContent =
        "تابع المهام اليومية والفعاليات الرسمية للحصول على المكافآت.";
    }

    if (button.dataset.info === "paid") {
      message.textContent =
        "اشترِ الجواهر من المتجر الرسمي داخل اللعبة.";
    }

    message.style.display = "block";
  });

  console.log("ABDONI GAMES 2026 READY");

});
