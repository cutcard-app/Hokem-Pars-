document.querySelectorAll(".playing-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".playing-card").forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
  });
});