// static/js/script.js - Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    // ===== LANGUAGE TOGGLE =====
    const langBtns = document.querySelectorAll('.lang-btn');
    const langTexts = document.querySelectorAll('[data-en], [data-bn]');
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            langBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Get selected language
            const lang = this.dataset.lang;
            
            // Update all translatable texts
            langTexts.forEach(element => {
                if (lang === 'en') {
                    element.textContent = element.dataset.en;
                } else {
                    element.textContent = element.dataset.bn;
                }
            });
            
            // Save preference to localStorage
            localStorage.setItem('preferredLang', lang);
            
            // REMOVED: Direction change code - keeping everything LTR
        });
    });
    
    // Load saved language preference
    const savedLang = localStorage.getItem('preferredLang') || 'en';
    const savedLangBtn = document.querySelector(`.lang-btn[data-lang="${savedLang}"]`);
    if (savedLangBtn) {
        savedLangBtn.click();
    }
    
    // ===== MODAL/POPUP FUNCTIONALITY =====
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal-overlay');
    const closeBtns = document.querySelectorAll('.close-modal');
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const modalId = this.dataset.modal;
            document.getElementById(modalId).style.display = 'flex';
        });
    });
    
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal-overlay').style.display = 'none';
        });
    });
    
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
    
    // ===== SLIDESHOW =====
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[index].classList.add('active');
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        // Auto-advance slides every 5 seconds
        setInterval(nextSlide, 5000);
    }
    
    // ===== FLOATING ANIMATION =====
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach(element => {
        const speed = element.dataset.speed || 1;
        element.style.animationDuration = `${20 / speed}s`;
    });
    
    // ===== VOICE ASSISTANT =====
    const voiceBtn = document.querySelector('.voice-btn');
    if (voiceBtn && 'speechSynthesis' in window) {
        voiceBtn.addEventListener('click', function() {
            const textToRead = document.querySelector('[data-voice]')?.dataset.voice || 
                              document.title || 
                              "Welcome to Maternal Health Assistant";
            
            const utterance = new SpeechSynthesisUtterance(textToRead);
            utterance.lang = localStorage.getItem('preferredLang') === 'bn' ? 'bn-BD' : 'en-US';
            utterance.rate = 0.9;
            utterance.pitch = 1;
            
            speechSynthesis.speak(utterance);
            
            // Add pulsing animation while speaking
            this.classList.add('speaking');
            utterance.onend = () => this.classList.remove('speaking');
        });
    }
    
    // ===== ACCESSIBILITY TOGGLES =====
    const accessibilityBtns = document.querySelectorAll('[data-accessibility]');
    accessibilityBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.dataset.accessibility;
            
            switch(action) {
                case 'large-text':
                    document.body.classList.toggle('large-text');
                    break;
                case 'high-contrast':
                    document.body.classList.toggle('high-contrast');
                    break;
                case 'icon-mode':
                    document.body.classList.toggle('icon-only');
                    break;
            }
        });
    });
    
    // ===== MOBILE MENU =====
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
});

// ===== FORM VALIDATION HELPER =====
function validateForm(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'var(--danger-color)';
            isValid = false;
            
            // Add shake animation
            input.animate([
                { transform: 'translateX(0)' },
                { transform: 'translateX(-10px)' },
                { transform: 'translateX(10px)' },
                { transform: 'translateX(0)' }
            ], {
                duration: 500,
                iterations: 1
            });
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}