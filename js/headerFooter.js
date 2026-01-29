/**
 * FB Móveis e Eletros - Scripts de Interface
 * Centraliza as funções de navegação, busca e efeitos visuais.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. SELEÇÃO DE ELEMENTOS ---
    const header = document.querySelector('.header');
    const menuBtn = document.querySelector('.mobile-menu-icon');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link, .dropdown-content a');
    const searchForm = document.querySelector('.search-container');
    const searchInput = document.querySelector('.search-input');

    // --- 2. MENU HAMBÚRGUER (MOBILE) ---
    if (menuBtn && navbar) {
        menuBtn.addEventListener('click', () => {
            // Alterna o estado de expansão para acessibilidade
            const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !expanded);
            
            // Ativa/Desativa o menu e a animação do ícone (X)
            navbar.classList.toggle('active');
            menuBtn.classList.toggle('open');
        });
    }

    // --- 3. FECHAR MENU AO CLICAR EM LINKS (Melhora UX no Mobile) ---
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Apenas fecha se estiver em modo mobile (abaixo de 768px)
            if (window.innerWidth <= 768 && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                menuBtn.classList.remove('open');
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });



    // --- 5. DESTAQUE DO LINK ATIVO ---
    const currentUrl = window.location.href;
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref !== "#" && currentUrl.includes(linkHref)) {
            link.classList.add('active');
        }
    });

    // --- 6. EFEITO NO HEADER AO ROLAR (STICKY SHADOW) ---
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            header.style.transition = 'box-shadow 0.3s ease';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });

    // --- 7. SCROLL SUAVE PARA LINKS INTERNOS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== "#") {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    


});