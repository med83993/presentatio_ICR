/* ============================================
   ICR PRESENTATION - SCRIPT.JS
   Animations avec IntersectionObserver
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    
    // ========== INTERSECTION OBSERVER ==========
    // Détecte quand une slide entre dans le viewport
    
    const slides = document.querySelectorAll('.slide');
    
    const observerOptions = {
        root: document.querySelector('.snap-container'),
        rootMargin: '0px',
        threshold: 0.5 // Déclenche quand 50% de la slide est visible
    };
    
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Ajoute la classe .visible pour déclencher les animations CSS
                entry.target.classList.add('visible');
                
                // Met à jour l'indicateur de navigation (optionnel)
                updateActiveNav(entry.target.id);
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observer toutes les slides
    slides.forEach(slide => {
        observer.observe(slide);
    });
    
    // ========== NAVIGATION AU CLAVIER ==========
    // Flèches haut/bas pour naviguer entre les slides
    
    let currentSlideIndex = 0;
    const totalSlides = slides.length;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            navigateToSlide(currentSlideIndex + 1);
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            navigateToSlide(currentSlideIndex - 1);
        } else if (e.key === 'Home') {
            e.preventDefault();
            navigateToSlide(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            navigateToSlide(totalSlides - 1);
        }
    });
    
    function navigateToSlide(index) {
        if (index >= 0 && index < totalSlides) {
            currentSlideIndex = index;
            slides[index].scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // ========== MISE À JOUR INDEX COURANT ==========
    // Synchronise l'index avec le scroll
    
    function updateActiveNav(slideId) {
        slides.forEach((slide, index) => {
            if (slide.id === slideId) {
                currentSlideIndex = index;
            }
        });
    }
    
    // ========== ANIMATION DES ÉLÉMENTS AU SCROLL ==========
    // Observer pour les éléments individuels (cards, code blocks)
    
    const animatedElements = document.querySelectorAll(
        '.card, .code-block, .info-card, .conclusion-card, .results-banner'
    );
    
    const elementObserverOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };
    
    const elementObserverCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    };
    
    const elementObserver = new IntersectionObserver(
        elementObserverCallback, 
        elementObserverOptions
    );
    
    animatedElements.forEach(el => {
        elementObserver.observe(el);
    });
    
    // ========== EFFET DE TYPING SUR LE HERO ==========
    // Animation de texte sur la page d'accueil (optionnel)
    
    const heroTitle = document.querySelector('.slide-hero h1');
    if (heroTitle) {
        heroTitle.classList.add('typing-effect');
    }
    
    // ========== PARALLAX SUBTLE SUR LES BACKGROUNDS ==========
    // Effet de profondeur au scroll
    
    const snapContainer = document.querySelector('.snap-container');
    
    if (snapContainer) {
        snapContainer.addEventListener('scroll', () => {
            const scrollY = snapContainer.scrollTop;
            
            slides.forEach((slide, index) => {
                const offset = scrollY - (index * window.innerHeight);
                const parallaxValue = offset * 0.1;
                
                // Applique un léger décalage au pseudo-element ::before (background)
                slide.style.setProperty('--parallax-offset', `${parallaxValue}px`);
            });
        });
    }
    
    // ========== PRÉCHARGEMENT DES IMAGES ==========
    // Améliore les performances en préchargeant les images
    
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
        }
    });
    
    // ========== CONSOLE LOG ==========
    console.log('🚀 ICR Presentation loaded successfully!');
    console.log(`📊 Total slides: ${totalSlides}`);
    console.log('⌨️  Use Arrow keys or scroll to navigate');
    
});
