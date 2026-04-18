const boxes = document.querySelectorAll('.img-box');
let activeBox = null;

boxes.forEach(box => {
    box.addEventListener('mouseover', () => {

        if (activeBox === box) return;

        if (activeBox) {
            activeBox.classList.remove('active');
        }

        box.classList.add('active');
        activeBox = box;
    });
});

/* MENÚ HAMBURGUESA */
const hamburger = document.getElementById("hamburger");
const menuLinks = document.getElementById("menuLinks");

hamburger.addEventListener("click", () => {
    menuLinks.classList.toggle("active");
});

/* cerrar menú al hacer click en un enlace */
document.querySelectorAll(".menu-links a").forEach(link => {
    link.addEventListener("click", () => {
        menuLinks.classList.remove("active");
    });
});