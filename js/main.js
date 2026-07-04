/**
 * =============================================
 * main.js
 * =============================================
 * 
 * Script principal commun à TOUTES les pages du site Aliagui Home.
 * 
 * Fonctionnalités incluses :
 * - Menu hamburger (mobile)
 * - Effet d'ombre sur le header au scroll
 * - Navigation fluide (smooth scroll)
 * - Détection automatique de la page active
 * 
 * @project   Aliagui Home
 * @author    Filière Développement Web / UX-UI
 */

document.addEventListener('DOMContentLoaded', function() {

    // =============================================
    // 1. MENU HAMBURGER (Mobile)
    // =============================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // Sécurité : si les éléments n'existent pas (ex: sur une page sans header)
    if (!hamburger || !navLinks) {
        console.warn('⚠️ Éléments du menu non trouvés sur cette page.');
        return;
    }

    // Ouverture / fermeture du menu au clic
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Fermeture automatique du menu après clic sur un lien (mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });


    // =============================================
    // 2. EFFET SCROLL SUR LE HEADER
    // =============================================
    const header = document.getElementById('header');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    // =============================================
    // 3. SMOOTH SCROLL (liens internes)
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            // Ignore les liens vides (#)
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // =============================================
    // 4. MISE EN ÉVIDENCE DE LA PAGE ACTIVE
    // =============================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });


    // =============================================
    // Message de confirmation dans la console
    // =============================================
    console.log('✅ Aliagui Home - Script chargé avec succès');
    console.log(`📄 Page actuelle : ${currentPage}`);

});