// ===========================
// MOBILE NAVIGATION
// ===========================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class for shadow effect
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// ===========================
// SMOOTH SCROLL WITH OFFSET
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// ACTIVE NAVIGATION LINK
// ===========================
const sections = document.querySelectorAll('section[id]');

function highlightActiveNavLink() {
    const scrollY = window.pageYOffset;
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - navbarHeight - 120;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveNavLink);

// ===========================
// BACK TO TOP BUTTON
// ===========================
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            
            // For cards that should animate in sequence
            if (entry.target.classList.contains('stagger-animation')) {
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate-in');
                    }, index * 100);
                });
            }
        }
    });
}, observerOptions);

// Observe all sections and cards
const elementsToAnimate = document.querySelectorAll('section, .vision-card, .why-card, .testimonial-card, .timeline-item, .highlight-card');
elementsToAnimate.forEach(element => observer.observe(element));

// ===========================
// DYNAMIC STATS COUNTER
// ===========================
function animateCounter(element, target, suffix = '', duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.ceil(start) + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + suffix;
        }
    };
    
    updateCounter();
}

// Observe stat numbers for counter animation
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target;
            const targetText = statNumber.textContent;
            
            if (targetText.includes('+')) {
                const target = parseInt(targetText.replace('+', ''));
                animateCounter(statNumber, target, '+', 1500);
            } else if (targetText.includes('%')) {
                const target = parseInt(targetText.replace('%', ''));
                animateCounter(statNumber, target, '%', 1500);
            } else if (!isNaN(parseInt(targetText))) {
                const target = parseInt(targetText);
                animateCounter(statNumber, target, '', 1500);
            }
            
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach(stat => statObserver.observe(stat));

// ===========================
// PARALLAX EFFECT ON HERO
// ===========================
const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        
        if (scrolled < heroHeight) {
            const parallaxSpeed = 0.5;
            heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    }
});

// ===========================
// LAZY LOADING OPTIMIZATION
// ===========================
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===========================
// VISION CARD PROGRESSIVE REVEAL
// ===========================
const visionCards = document.querySelectorAll('.vision-card');

const visionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);
            visionObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

visionCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    visionObserver.observe(card);
});

// ===========================
// TIMELINE ANIMATION
// ===========================
const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
            timelineObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `all 0.6s ease-out ${index * 0.2}s`;
    timelineObserver.observe(item);
});

// ===========================
// CURSOR EFFECT ON CTA BUTTONS
// ===========================
const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');

ctaButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        button.style.setProperty('--mouse-x', `${x}px`);
        button.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ===========================
// SCROLL PROGRESS INDICATOR
// ===========================
function createScrollProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '0%';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(90deg, #3b82f6 0%, #10b981 100%)';
    progressBar.style.zIndex = '10000';
    progressBar.style.transition = 'width 0.1s ease-out';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });
}

createScrollProgressIndicator();

// ===========================
// KEYBOARD NAVIGATION
// ===========================
document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape') {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Home key to scroll to top
    if (e.key === 'Home' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // End key to scroll to bottom
    if (e.key === 'End' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    }
});

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================
// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy functions
const debouncedScrollHandler = debounce(() => {
    highlightActiveNavLink();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ===========================
// LOADING OPTIMIZATION
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    // Remove any loading classes
    document.body.classList.add('loaded');
    
    // Initialize animations
    highlightActiveNavLink();
    
    // Log website loaded
    console.log('Richmore for BSU President - Website Loaded Successfully!');
    console.log('Leadership You Can Trust. A Future You Deserve.');
});

// ===========================
// ACCESSIBILITY ENHANCEMENTS
// ===========================
// Skip to main content
const skipLink = document.createElement('a');
skipLink.href = '#about';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -100px;
    left: 0;
    background: var(--primary-blue);
    color: white;
    padding: 0.5rem 1rem;
    text-decoration: none;
    z-index: 10001;
    border-radius: 0 0 0.5rem 0;
    font-weight: 700;
    transition: top 0.3s;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-100px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// ===========================
// FORM VALIDATION (For future contact forms)
// ===========================
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// ===========================
// ANALYTICS TRACKING (Placeholder)
// ===========================
function trackEvent(category, action, label) {
    // Placeholder for analytics integration
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track button clicks
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = e.target.textContent.trim();
        trackEvent('CTA', 'Click', buttonText);
    });
});

// Track navigation clicks
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const linkText = e.target.textContent.trim();
        trackEvent('Navigation', 'Click', linkText);
    });
});

// ===========================
// SOCIAL SHARE FUNCTIONALITY
// ===========================
function shareOnSocialMedia(platform) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent('Vote Richmore for BSU President - Leadership You Can Trust');
    
    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
        whatsapp: `https://wa.me/?text=${title}%20${url}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
        trackEvent('Social Share', platform, title);
    }
}

// Add share functionality to social links
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach((link, index) => {
    const platforms = ['facebook', 'twitter', 'instagram', 'whatsapp'];
    link.addEventListener('click', (e) => {
        e.preventDefault();
        if (platforms[index] !== 'instagram') {
            shareOnSocialMedia(platforms[index]);
        }
    });
});

// ===========================
// PRINT OPTIMIZATION
// ===========================
window.addEventListener('beforeprint', () => {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

// ===========================
// RESPONSIVE IMAGE LOADING
// ===========================
function updateImageSources() {
    const images = document.querySelectorAll('img[data-src-mobile][data-src-desktop]');
    
    images.forEach(img => {
        if (window.innerWidth < 768) {
            img.src = img.dataset.srcMobile;
        } else {
            img.src = img.dataset.srcDesktop;
        }
    });
}

window.addEventListener('resize', debounce(updateImageSources, 250));
updateImageSources();

// ===========================
// EASTER EGG - KONAMI CODE
// ===========================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        document.body.style.animation = 'flash 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
            alert('You found the secret! Vote Richmore for a brighter Bunda!');
        }, 2000);
        konamiCode = [];
    }
});

// Add rainbow animation
const style = document.createElement('style');
style.textContent = `
    @keyframes flash {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ===========================
// FINAL INITIALIZATION
// ===========================
console.log('%cCampaign Website Ready!', 'color: #10b981; font-size: 20px; font-weight: bold;');
console.log('%cRichmore for BSU President 2026', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%cLeadership You Can Trust. A Future You Deserve.', 'color: #1f2937; font-size: 14px;');