// ZenDash Landing Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Navigation scroll effect
    const nav = document.querySelector('.nav');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            nav.style.background = 'rgba(255, 255, 255, 0.98)';
            nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.boxShadow = 'none';
        }
        
        lastScrollY = currentScrollY;
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Dashboard preview animation
    const dashboardPreview = document.querySelector('.dashboard-preview');
    if (dashboardPreview) {
        dashboardPreview.addEventListener('mouseenter', function() {
            this.style.transform = 'perspective(1000px) rotateY(-5deg) rotateX(2deg) scale(1.05)';
        });

        dashboardPreview.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateY(-15deg) rotateX(10deg) scale(1)';
        });
    }

    // Feature cards animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all feature cards and other animated elements
    document.querySelectorAll('.feature-card, .comparison-item, .pricing-card, .philosophy-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Animated counter for stats
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * ease);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        }
        
        requestAnimationFrame(updateCounter);
    }

    // Mobile menu toggle (if needed)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }

    // Dynamic time update in preview
    const previewTime = document.querySelector('.preview-time');
    if (previewTime) {
        function updateTime() {
            const now = new Date();
            const hours = now.getHours();
            const minutes = now.getMinutes();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes.toString().padStart(2, '0');
            
            previewTime.textContent = `${displayHours}:${displayMinutes} ${ampm}`;
        }
        
        updateTime();
        setInterval(updateTime, 60000); // Update every minute
    }

    // Testimonial quotes rotation (if implemented)
    const quotes = [
        "Focus is not just about eliminating distractions, but about committing to what matters most.",
        "The key to productivity is not managing time, but managing attention.",
        "Mindful work is not about doing more, but about doing what matters with intention.",
        "True productivity comes from aligning your actions with your values."
    ];

    const previewQuote = document.querySelector('.preview-quote');
    if (previewQuote && quotes.length > 1) {
        let currentQuoteIndex = 0;
        
        function rotateQuote() {
            previewQuote.style.opacity = '0';
            
            setTimeout(() => {
                currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
                previewQuote.textContent = `"${quotes[currentQuoteIndex]}"`;
                previewQuote.style.opacity = '1';
            }, 300);
        }
        
        setInterval(rotateQuote, 8000); // Change quote every 8 seconds
    }

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (scrolled < hero.offsetHeight) {
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    // Loading animation for buttons
    document.querySelectorAll('.primary-button, .secondary-button, .pricing-button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Only add loading state for Chrome Web Store links
            if (this.textContent.includes('Chrome') || this.textContent.includes('Add to')) {
                e.preventDefault();
                
                const originalText = this.innerHTML;
                this.innerHTML = 'Opening Chrome Web Store...';
                this.style.opacity = '0.7';
                this.style.pointerEvents = 'none';
                
                setTimeout(() => {
                    // In a real implementation, this would open the Chrome Web Store
                    alert('ZenDash is coming soon! We\'ll notify you when it\'s available in the Chrome Web Store.');
                    
                    this.innerHTML = originalText;
                    this.style.opacity = '1';
                    this.style.pointerEvents = 'auto';
                }, 1500);
            }
        });
    });

    // Form submission handling (if contact forms are added)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Add loading state
            const submitButton = this.querySelector('button[type="submit"]');
            if (submitButton) {
                const originalText = submitButton.textContent;
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    alert('Thank you for your interest! We\'ll be in touch soon.');
                    this.reset();
                    
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 2000);
            }
        });
    });

    // Performance monitoring
    const perfObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
            if (entry.entryType === 'navigation') {
                console.log('Page load time:', entry.loadEventEnd - entry.loadEventStart, 'ms');
            }
        });
    });
    
    if (window.PerformanceObserver) {
        perfObserver.observe({ entryTypes: ['navigation'] });
    }

    // Accessibility improvements
    // Add focus visible polyfill for older browsers
    function handleFirstTab(e) {
        if (e.keyCode === 9) {
            document.body.classList.add('user-is-tabbing');
            window.removeEventListener('keydown', handleFirstTab);
        }
    }
    
    window.addEventListener('keydown', handleFirstTab);

    // Prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Disable animations for users who prefer reduced motion
        document.documentElement.style.setProperty('--animation-duration', '0s');
    }

    // Add keyboard navigation for mobile menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeMenu = document.querySelector('.nav-links.active');
            if (activeMenu) {
                activeMenu.classList.remove('active');
                const toggle = document.querySelector('.mobile-menu-toggle.active');
                if (toggle) {
                    toggle.classList.remove('active');
                    toggle.focus();
                }
            }
        }
    });

    console.log('🧘 ZenDash landing page loaded successfully!');
});