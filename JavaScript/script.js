// ========================================
// TRISHI - MODERN FASHION & FITNESS BRAND
// MAIN JAVASCRIPT FILE
// ========================================

// ========================================
// MOBILE NAVIGATION
// ========================================
const menuIcon = document.getElementById("menuIcon");
const closeIcon = document.getElementById("closeIcon");
const navLinks = document.getElementById("navLinks");

if (menuIcon && closeIcon && navLinks) {
    menuIcon.addEventListener("click", () => {
        navLinks.classList.add("active");
        menuIcon.style.display = "none";
        closeIcon.style.display = "block";
    });

    closeIcon.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.style.display = "block";
        closeIcon.style.display = "none";
    });

    // Close menu when clicking on a link
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuIcon.style.display = "block";
            closeIcon.style.display = "none";
        });
    });
}

// ========================================
// PRELOADER
// ========================================
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('mainContent');

    if (preloader && mainContent) {
        preloader.classList.add('fade-out');
        setTimeout(function() {
            mainContent.classList.add('show');
        }, 800);
    }
});

// // ========================================
// // ADD TO CART FUNCTIONALITY
// // ========================================
// let cart = [];

// document.querySelectorAll('.btn-add-cart').forEach(button => {
//     button.addEventListener('click', function(e) {
//         e.preventDefault();
        
//         const productCard = this.closest('.product-card');
//         const productName = productCard.querySelector('h3').textContent;
//         const productPrice = productCard.querySelector('.price').textContent;
//         const productCategory = productCard.querySelector('.product-category').textContent;
        
//         // Get selected size if available
//         const sizeElements = productCard.querySelectorAll('.size.active');
//         const selectedSize = sizeElements.length > 0 ? sizeElements[0].textContent : 'One Size';

//         const product = {
//             id: Date.now(),
//             name: productName,
//             price: productPrice,
//             category: productCategory,
//             size: selectedSize,
//             quantity: 1
//         };

//         cart.push(product);
        
//         // Show confirmation
//         showNotification(`${productName} added to cart!`);
        
//         // Log cart
//         console.log('Cart:', cart);
//     });
// });

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #FF1493 0%, #FF69B4 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(255, 20, 147, 0.3);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}


/* ---- Countdown to 31 Jan 2026 23:59:59 ---- */
const end = new Date('2025-12-04T23:59:59');

// Cache countdown elements (may not exist on every page)
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minsEl = document.getElementById('mins');
const secsEl = document.getElementById('secs');

function update() {
    const now = new Date();
    const diff = end - now;

    if (diff <= 0) {
        document.querySelectorAll('.countdown-value').forEach(el => el.textContent = '00');
        return;
    }

    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const m = Math.floor((diff % (1000*60*60)) / (1000*60));
    const s = Math.floor((diff % (1000*60)) / 1000);

    if (daysEl) daysEl.textContent  = String(d).padStart(2,'0');
    if (hoursEl) hoursEl.textContent = String(h).padStart(2,'0');
    if (minsEl) minsEl.textContent  = String(m).padStart(2,'0');
    if (secsEl) secsEl.textContent  = String(s).padStart(2,'0');
}

// Only start interval if any of the countdown elements exist on the page
if (daysEl || hoursEl || minsEl || secsEl) {
  update();
  setInterval(update, 1000);
}








// Slider

$(document).ready(function() {

    let current = 0;
    let images = $("#slider img")
    let total = images.length;
    // Ensure images are hidden initially and show the first image
    images.hide();
    function showImage (index) {
        images.removeClass("active").stop(true, true).fadeOut(400);
        images.eq(index).addClass("active").stop(true, true).fadeIn(400);
    }

    // show first image on init
    if (total > 0) {
        showImage(0);
    }

    $("#next").click(function() {
        current = (current + 1) % total;
        showImage(current);
    });

    $("#prev").click(function() {
        current = (current - 1 + total) % total;
        showImage(current);
    });

    // Auto slide every 5 seconds (5000ms)
    setInterval(function() {
        $("#next").click();
    }, 5000);
});






// ========================================
// SMOOTH SCROLL BEHAVIOR
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ========================================
// CONTACT FORM SUBMISSION
// ========================================
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelector('input[placeholder="Subject"]').value;
        const message = this.querySelector('textarea').value;

        // Simple validation
        if (name && email && subject && message) {
            showNotification('Message sent successfully! Thank you for contacting us.');
            this.reset();
        } else {
            showNotification('Please fill out all fields.');
        }
    });
}

// ========================================
// NEWSLETTER SUBSCRIPTION
// ========================================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;

        if (email) {
            showNotification('Thank you for subscribing! Check your email for exclusive offers.');
            emailInput.value = '';
        } else {
            showNotification('Please enter a valid email address.');
        }
    });
}

// ========================================
// QUICK VIEW FUNCTIONALITY
// ========================================
document.querySelectorAll('.btn-overlay').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.price').textContent;
        
        showNotification(`${productName} (${productPrice}) - Quick view coming soon!`);
    });
});

// ========================================
// LAZY LOADING ANIMATION
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .testimonial-card, .timeline-item, .mission-card, .impact-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ========================================
// ACTIVE NAV LINK INDICATOR
// ========================================
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

updateActiveNavLink();

// ========================================
// CONSOLE GREETING
// ========================================
console.log('%cWelcome to TRISHI!', 'font-size: 20px; font-weight: bold; color: #FF1493;');
console.log('%cEmpower Your Inner Strength', 'font-size: 14px; color: #FFD700; font-style: italic;');
console.log('%cVersion 1.0', 'font-size: 12px; color: #666;');
