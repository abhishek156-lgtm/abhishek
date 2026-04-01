// ========================================
// ANHISKES PORTFOLIO - JAVASCRIPT
// ========================================

// Typing Effect for Tagline
const typingText = document.querySelector('.typing-text');
const phrases = [
    'Web Developer',
    'Python Enthusiast',
    'JavaScript Developer',
    'Backend Developer',
    'Problem Solver'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before new phrase
    }
    
    setTimeout(typeEffect, typeSpeed);
}

// Start typing effect
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    loadVisitorCount();
    animateStats();
});

// Scroll to Contact Section
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
}

// Load Visitor Count from API
async function loadVisitorCount() {
    const visitorCountEl = document.getElementById('visitorCount');
    try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        if (data.success) {
            animateCounter(visitorCountEl, data.visitors);
        }
    } catch (error) {
        console.log('Could not load visitor count');
        visitorCountEl.textContent = '---';
    }
}

// Animate Counter
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 1500;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// Animate Stats Numbers on Scroll
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const responseMessage = document.getElementById('responseMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<span class="btn-text">> SENDING...</span>';
    submitBtn.disabled = true;
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            responseMessage.textContent = '✅ ' + data.message;
            responseMessage.className = 'response-message success';
            contactForm.reset();
            
            // Create celebration effect
            createConfetti();
        } else {
            responseMessage.textContent = '❌ ' + (data.error || 'Something went wrong');
            responseMessage.className = 'response-message error';
        }
    } catch (error) {
        responseMessage.textContent = '❌ Network error. Please try again.';
        responseMessage.className = 'response-message error';
    }
    
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    
    // Hide message after 5 seconds
    setTimeout(() => {
        responseMessage.className = 'response-message';
    }, 5000);
});

// Confetti Effect on Form Success
function createConfetti() {
    const colors = ['#00ff41', '#00ffff', '#ff00ff'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            opacity: ${Math.random()};
            transform: rotate(${Math.random() * 360}deg);
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(confetti);
        
        // Animate falling
        confetti.animate([
            { top: '-10px', opacity: 1 },
            { top: '100vh', opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => confetti.remove();
    }
}

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.9)';
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Project Card Tilt Effect
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Add loading class to elements for fade-in effect
document.querySelectorAll('section, .project-card, .stat-card').forEach((el, index) => {
    el.classList.add('loading');
    el.style.animationDelay = `${index * 0.1}s`;
});

// Console Easter Egg
console.log(`
%c╔═══════════════════════════════════════╗
║                                       ║
║   👋 Hey there, fellow developer!     ║
║                                       ║
║   Looking at the console, huh?        ║
║   I like your curiosity!              ║
║                                       ║
║   Built by Anhiskes with ❤️           ║
║                                       ║
╚═══════════════════════════════════════╝
`, 'color: #00ff41; font-family: monospace; font-size: 12px;');

// Keyboard Shortcut - Press 'H' to go home
document.addEventListener('keydown', (e) => {
    if (e.key === 'h' && !e.ctrlKey && !e.metaKey && 
        document.activeElement.tagName !== 'INPUT' && 
        document.activeElement.tagName !== 'TEXTAREA') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});
