const statusNote = document.getElementById("status-note");

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const messages = {
      online: "بخش بازی آنلاین در مرحله ساخت است.",
      friends: "ساخت اتاق و دعوت دوستان به‌زودی اضافه می‌شود.",
      quick: "ورود سریع به بازی به‌زودی فعال می‌شود."
    };
    statusNote.textContent = messages[button.dataset.action] || "به‌زودی فعال می‌شود.";
  });
});

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    const labels = {
      shop: "فروشگاه",
      trophies: "افتخارات",
      stats: "آمار بازیکن",
      ranking: "رده‌بندی",
      settings: "تنظیمات"
    };
    statusNote.textContent = "بخش «" + labels[button.dataset.section] + "» در نسخه‌های بعدی اضافه می‌شود.";
  });
});