const menu = document.querySelector(".menu");
const close = document.querySelector(".close");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {
  nav.classList.add("open-nav");
  nav.classList.remove("close-nav");
});

close.addEventListener("click", () => {
  nav.classList.add("close-nav");
  nav.classList.remove("open-nav");
});
