document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");

    if (!menuToggle || !menu) return;

    // estado do menu
    let isOpen = false;

    function openMenu() {
        menu.classList.add("active");
        menuToggle.textContent = "✖";
        isOpen = true;
    }

    function closeMenu() {
        menu.classList.remove("active");
        menuToggle.textContent = "☰";
        isOpen = false;
    }

    function toggleMenu(e) {
        e.stopPropagation();
        isOpen ? closeMenu() : openMenu();
    }

    // clique no botão
    menuToggle.addEventListener("click", toggleMenu);

    // clicar em link fecha menu
    document.querySelectorAll("#menu a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // clicar fora fecha menu
    document.addEventListener("click", (e) => {
        if (isOpen && !menu.contains(e.target) && !menuToggle.contains(e.target)) {
            closeMenu();
        }
    });

    // fechar ao rolar página
    window.addEventListener("scroll", () => {
        if (isOpen) closeMenu();
    });

});