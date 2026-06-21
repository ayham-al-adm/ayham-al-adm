// ============================================
// DOM Elements
// ============================================
const themeToggle = document.getElementById('themeToggle');
const scrollTop = document.getElementById('scrollTop');
const navbar = document.getElementById('navbar');
const contactForm = document.getElementById('contactForm');
const navLinks = document.querySelectorAll('.nav-link');

// ============================================
// Dark Mode Toggle
// ============================================
$(document).ready(function() {
    // Initialize theme from localStorage — default to dark for better contrast
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'dark') {
        enableDarkMode();
    } else {
        disableDarkMode();
    }

    // Theme toggle button click
    themeToggle.addEventListener('click', function() {
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'light') {
            enableDarkMode();
        } else {
            disableDarkMode();
        }
    });

    function enableDarkMode() {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.title = 'Switch to light mode';
    }

    function disableDarkMode() {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.title = 'Switch to dark mode';
    }

    // ============================================
    // Scroll to Top Button
    // ============================================
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 300) {
            scrollTop.classList.add('show');
        } else {
            scrollTop.classList.remove('show');
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();
    });

    scrollTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // Active Navigation Link
    // ============================================
    function updateActiveNavLink() {
        let scrollPosition = $(window).scrollTop() + 100;

        navLinks.forEach(link => {
            let section = $(link.getAttribute('href'));
            if (section.length) {
                if (section.offset().top <= scrollPosition && 
                    section.offset().top + section.outerHeight() > scrollPosition) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }

    // ============================================
    // Smooth Scrolling for Navigation Links
    // ============================================
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                e.preventDefault();

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }

                // Use native smooth scroll for better performance
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Contact Form Handling
    // ============================================
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validate form
        if (!name || !email || !subject || !message) {
            showAlert('Please fill out all fields', 'warning');
            return;
        }

        // Validate email
        if (!isValidEmail(email)) {
            showAlert('Please enter a valid email address', 'warning');
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';

        // Simulate API call
        setTimeout(() => {
            showAlert('Message sent successfully! Thanks for reaching out.', 'success');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    });

    // ============================================
    // Helper Functions
    // ============================================
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showAlert(message, type = 'info') {
        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.setAttribute('role', 'alert');
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        // Insert alert before form
        contactForm.parentElement.insertBefore(alertDiv, contactForm);

        // Auto remove alert after 5 seconds
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }

    // ============================================
    // Intersection Observer for Scroll Animations
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // add in-view class to trigger CSS animations
                entry.target.classList.add('in-view');
                // if parent is a stagger container, add in-view to parent
                const staggerParent = entry.target.closest('.stagger');
                if (staggerParent) staggerParent.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe skill cards, project cards, testimonial cards, stat cards, timeline items and other animatables
    document.querySelectorAll(
        '.skill-category, .project-card, .certificate-card, .hero-content, .about-image, .contact-card, .timeline-item'
    ).forEach(element => {
        element.classList.add('animate');
        observer.observe(element);
    });

    // Initialize Swiper for certificates slider (if available)
    if (typeof Swiper !== 'undefined') {
        const certSwiper = new Swiper('.certificates-swiper', {
            slidesPerView: 'auto',
            spaceBetween: 16,
            autoplay: {
                delay: 1000,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: '#certNext',
                prevEl: '#certPrev'
            },
            pagination: {
                el: '.certificates-swiper .swiper-pagination',
                clickable: true,
            },
            keyboard: {
                enabled: true
            },
            grabCursor: true,
            breakpoints: {
                576: { slidesPerView: 1.2 },
                768: { slidesPerView: 2.2 },
                992: { slidesPerView: 3 }
            },
            a11y: true,
            watchOverflow: true,
            loop: true
        });
    }

    // ============================================
    // Progress Bar Animation
    // ============================================
    const skillsSection = document.getElementById('skills');
    let progressBarsAnimated = false;

    $(window).on('scroll', function() {
        if (!progressBarsAnimated && isElementInViewport(skillsSection)) {
            animateProgressBars();
            progressBarsAnimated = true;
        }
    });

    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= window.innerHeight &&
            rect.bottom >= 0
        );
    }

    function animateProgressBars() {
        document.querySelectorAll('.progress-bar').forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            $(bar).animate({ width: width }, 1200, 'easeInOutQuad');
        });
    }

    // ============================================
    // Typing Animation for Hero Text
    // ============================================
    function typeWriter(element, text, speed = 50) {
        let index = 0;
        element.textContent = '';

        function type() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            }
        }

        type();
    }

    // Uncomment below if you want typing animation on hero title
    // typeWriter(document.querySelector('.gradient-text'), 'John Developer', 50);

    // ============================================
    // Project Filter (Optional Enhancement)
    // ============================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.dataset.filter;

                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                projectCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        $(card).fadeIn();
                    } else {
                        $(card).fadeOut();
                    }
                });
            });
        });
    }

    // ============================================
    // Navbar Background on Scroll
    // ============================================
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ============================================
    // Smooth Number Counter for Stats
    // ============================================
    function animateCounters(elements) {
        elements.forEach(el => {
            const finalValue = parseInt(el.textContent);
            let currentValue = 0;
            const increment = finalValue / 50;

            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    el.textContent = finalValue + '+';
                    clearInterval(counter);
                } else {
                    el.textContent = Math.floor(currentValue) + '+';
                }
            }, 30);
        });
    }

    // ============================================
    // Mobile Menu Close on Click
    // ============================================
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // ============================================
    // Enhanced Tooltips and Popovers
    // ============================================
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

    // ============================================
    // Keyboard Navigation
    // ============================================
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K to focus search or jump to top
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            scrollTop.click();
        }
    });

    // ============================================
    // Email Link Helper
    // ============================================
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // This allows the browser to handle the default mailto behavior
            // You can customize this behavior as needed
        });
    });

    // ============================================
    // Performance Optimization
    // ============================================
    // Lazy load images if implemented
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-lazy]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.lazy;
                    img.removeAttribute('data-lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // Service Worker Registration (Optional PWA)
    // ============================================
    if ('serviceWorker' in navigator) {
        // Uncomment to enable PWA
        // navigator.serviceWorker.register('/sw.js');
    }

    // ============================================
    // Copy to Clipboard Function (for future use)
    // ============================================
    window.copyToClipboard = function(text) {
        navigator.clipboard.writeText(text).then(() => {
            showAlert('Copied to clipboard!', 'success');
        }).catch(err => {
            showAlert('Failed to copy to clipboard', 'error');
        });
    };

    // ============================================
    // Initial Setup
    // ============================================
    console.log('%c Welcome to Ayham Al-Adm Portfolio', 'color: #0d6efd; font-size: 16px; font-weight: bold;');
    console.log('%c Built with HTML5, CSS3, JavaScript, jQuery & Bootstrap 5', 'color: #0d6efd; font-size: 12px;');
});

// ============================================
// Additional jQuery easing (if not already included)
// ============================================
if (typeof jQuery !== 'undefined' && !jQuery.easing.easeInOutQuad) {
    jQuery.extend(jQuery.easing, {
        easeInOutQuad: function(x, t, b, c, d) {
            if ((t /= d / 2) < 1) return c / 2 * t * t + b;
            return -c / 2 * ((--t) * (t - 2) - 1) + b;
        }
    });
}
