const statusNote = document.getElementById("status-note");\n\nconst enterTable = () => { window.location.href = "table.html"; };

// ورود به میز بازی از هر سه گزینه شروع بازی
document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    window.location.href = "table.html";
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
    if (statusNote) {
      statusNote.textContent = "بخش «" + (labels[button.dataset.section] || "مورد انتخابی") + "» به‌زودی اضافه می‌شود.";
    }
  });
});
