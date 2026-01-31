const menu = document.querySelector(".menu");
const close = document.querySelector(".close");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {
  document.classList.add("open-nav");
});

close.addEventListener("click", () => {
  document.classList.add("open-nav");
});
