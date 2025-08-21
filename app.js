const hamBtn = document.getElementById("ham-btn");
const menu = document.getElementById("menu");

hamBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});
