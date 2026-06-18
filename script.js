document.addEventListener("DOMContentLoaded", () => {

    /* ============================================
       MENU MOBILE
       ============================================ */
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");

    if (menuToggle && menu) {
        let isOpen = false;

        function openMenu() {
            menu.classList.add("active");
            menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            menuToggle.setAttribute("aria-expanded", "true");
            isOpen = true;
        }

        function closeMenu() {
            menu.classList.remove("active");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            menuToggle.setAttribute("aria-expanded", "false");
            isOpen = false;
        }

        function toggleMenu(e) {
            e.stopPropagation();
            isOpen ? closeMenu() : openMenu();
        }

        menuToggle.addEventListener("click", toggleMenu);

        document.querySelectorAll("#menu a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (e) => {
            if (isOpen && !menu.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMenu();
            }
        });

        window.addEventListener("scroll", () => {
            if (isOpen) closeMenu();
        });
    }

    /* ============================================
       HEADER SHADOW / SCAN BAR ON SCROLL
       ============================================ */
    const header = document.querySelector("header");
    if (header) {
        window.addEventListener("scroll", () => {
            header.style.boxShadow = window.scrollY > 10
                ? "0 8px 24px rgba(0,0,0,0.25)"
                : "none";
        });
    }

    /* ============================================
       ANIMATED STAT COUNTERS
       ============================================ */
    const statNums = document.querySelectorAll(".stat-num");

    function animateCount(el) {
        const target = parseInt(el.getAttribute("data-count"), 10) || 0;
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    if (statNums.length) {
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        statNums.forEach(el => statObserver.observe(el));
    }

    /* ============================================
       OS TICKET — número e data dinâmicos
       ============================================ */
    const osNumberEl = document.getElementById("osNumber");
    const osDateEl = document.getElementById("osDate");

    if (osNumberEl) {
        const randomOS = Math.floor(1000 + Math.random() * 8999);
        osNumberEl.textContent = "#" + randomOS;
    }

    if (osDateEl) {
        const today = new Date();
        osDateEl.textContent = today.toLocaleDateString("pt-BR", {
            day: "2-digit", month: "2-digit", year: "numeric"
        });
    }

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ============================================
       FORMULÁRIO — validação + envio via WhatsApp
       ============================================ */
    const form = document.getElementById("formOrcamento");
    const toast = document.getElementById("toast");

    function showToast(message, isError = false) {
        if (!toast) return;
        toast.textContent = message;
        toast.style.borderColor = isError ? "#E5484D" : "var(--accent)";
        toast.classList.add("show");
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
    }

    function setFieldError(input, errorEl, show) {
        if (!input) return;
        input.classList.toggle("invalid", show);
        if (errorEl) errorEl.classList.toggle("show", show);
    }

    function isValidPhone(value) {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 13;
    }

    if (form) {
        const nome = document.getElementById("nome");
        const telefone = document.getElementById("telefone");
        const aparelho = document.getElementById("aparelho");
        const problema = document.getElementById("problema");

        const erroNome = document.getElementById("erroNome");
        const erroTelefone = document.getElementById("erroTelefone");
        const erroAparelho = document.getElementById("erroAparelho");

        [nome, telefone, aparelho].forEach(field => {
            if (!field) return;
            field.addEventListener("input", () => {
                field.classList.remove("invalid");
            });
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            let valid = true;

            if (!nome.value.trim()) {
                setFieldError(nome, erroNome, true);
                valid = false;
            } else {
                setFieldError(nome, erroNome, false);
            }

            if (!telefone.value.trim() || !isValidPhone(telefone.value)) {
                setFieldError(telefone, erroTelefone, true);
                valid = false;
            } else {
                setFieldError(telefone, erroTelefone, false);
            }

            if (!aparelho.value.trim()) {
                setFieldError(aparelho, erroAparelho, true);
                valid = false;
            } else {
                setFieldError(aparelho, erroAparelho, false);
            }

            if (!valid) {
                showToast("Verifique os campos destacados antes de enviar.", true);
                return;
            }

            const osNumber = osNumberEl ? osNumberEl.textContent : "";

            const linhas = [
                `Olá! Quero abrir um orçamento ${osNumber}.`,
                `Nome: ${nome.value.trim()}`,
                `Telefone: ${telefone.value.trim()}`,
                `Aparelho: ${aparelho.value.trim()}`,
            ];

            if (problema.value.trim()) {
                linhas.push(`Problema: ${problema.value.trim()}`);
            }

            const mensagem = encodeURIComponent(linhas.join("\n"));
            const numeroWhatsapp = "5592981772044";
            const url = `https://wa.me/${numeroWhatsapp}?text=${mensagem}`;

            showToast("Abrindo WhatsApp com sua solicitação...");

            setTimeout(() => {
                window.open(url, "_blank", "noopener");
            }, 500);
        });
    }

    /* ============================================
       AOS INIT
       ============================================ */
    if (window.AOS) {
        AOS.init({
            duration: 700,
            once: true,
            offset: 60
        });
    }

});