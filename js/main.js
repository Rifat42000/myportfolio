// Hamburger menu functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Update smooth scroll to only target hash links that exist on the page
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll animation to elements
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach((element) => {
    observer.observe(element);
});

// Animate tech stack items on scroll
const techItems = document.querySelectorAll('.tech-item');
const techObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add delay based on index for cascade effect
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 100);
        }
    });
}, { threshold: 0.5 });

techItems.forEach(item => {
    techObserver.observe(item);
});

// Enhanced typewriter animation
const typewriterTexts = document.querySelectorAll('.typewriter');
let currentIndex = 0;

function animateTypewriter() {
    // Hide all typewriter texts
    typewriterTexts.forEach(text => {
        text.classList.remove('active');
        text.classList.remove('fade-out');
    });

    // Show current text
    typewriterTexts[currentIndex].classList.add('active');

    // Schedule next animation
    setTimeout(() => {
        // Start fade out
        typewriterTexts[currentIndex].classList.add('fade-out');
        
        // Wait for fade out, then show next text
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % typewriterTexts.length;
            requestAnimationFrame(animateTypewriter);
        }, 300); // Reduced fade out time for snappier transitions
        
    }, 4000); // Increased display time for better readability
}

// Start the animation sequence with a slight initial delay
document.fonts.ready.then(() => {
    setTimeout(animateTypewriter, 1000);
});

// Add this to your head section in HTML
// <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&display=swap" rel="stylesheet"> 