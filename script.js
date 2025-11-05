const themeSwitch = document.getElementById("themeSwitch");
const menuBtns = document.querySelectorAll(".menu-btn");

// Alterna o tema
themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark", themeSwitch.checked);
});

// Destaca o item ativo conforme o scroll
window.addEventListener("scroll", () => {
  let current = "";
  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) current = section.getAttribute("id");
  });
  menuBtns.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("href") === `#${current}`) btn.classList.add("active");
  });
});