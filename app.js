const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const submenuParent = document.querySelector(".has-submenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

submenuParent.addEventListener("click", (e) => {
  if (window.innerWidth <= 992) {
    e.preventDefault();
    submenuParent.classList.toggle("active");
  }
});
