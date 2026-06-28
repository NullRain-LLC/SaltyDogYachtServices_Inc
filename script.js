/* script.js */

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCTA();
    initializeModal();
    initializeServiceCards();
    initializeServiceModals();
});

// ===== Navigation Toggle =====
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!navToggle || !navMenu) return;

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.header')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== CTA Button Functionality =====
function initializeCTA() {
    const ctaButtons = document.querySelectorAll('#ctaButton, #ctaQuote, .nav-cta, .services-cta .cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openBookingModal();
        });
    });
}

// ===== Modal Functionality =====
function initializeModal() {
    const modal = document.getElementById('bookingModal');
    const closeButton = document.getElementById('closeModal');
    const form = document.querySelector('.booking-form');

    if (!modal) return;

    // Close modal when clicking close button
    if (closeButton) {
        closeButton.addEventListener('click', closeBookingModal);
    }

    // Close modal when clicking outside the modal content
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeBookingModal();
        }
    });

    // Handle form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(form);
        });
    }
}

function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const name = formData.get('name');
    const vesselName = formData.get('vessel');
    const serviceName = formData.get('service');
    
    // Display success message
    showSuccessMessage(name, vesselName, serviceName);
    
    // Reset form
    form.reset();
    
    // Close modal after 2 seconds
    setTimeout(closeBookingModal, 2000);
}

function showSuccessMessage(name, vessel, service) {
    const modal = document.getElementById('bookingModal');
    const formContent = modal.querySelector('.booking-form');
    
    if (formContent) {
        formContent.style.display = 'none';
    }
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">✓</div>
            <h3 style="color: #1a3a52; margin-bottom: 0.5rem;">Booking Request Received!</h3>
            <p style="color: #666; margin-bottom: 1rem;">
                Thank you, <strong>${name}</strong>! We've received your request for <strong>${service}</strong> services for the <strong>${vessel}</strong>. Our team will contact you shortly.
            </p>
            <p style="color: #999; font-size: 0.9rem;">Redirecting in 2 seconds...</p>
        </div>
    `;
    
    modal.querySelector('.modal-content').appendChild(successMessage);
}

// ===== Smooth Scroll Enhancement =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Accessibility: Close modal with Escape key =====
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('bookingModal');
        if (modal && modal.classList.contains('active')) {
            closeBookingModal();
        }
        closeAllServiceModals();
    }
});

// ===== Service Card Functionality =====
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.getAttribute('data-service');
            openServiceModal(serviceName);
        });
    });
}

// ===== Service Modal Functionality =====
function initializeServiceModals() {
    const serviceModals = document.querySelectorAll('.service-modal');
    
    serviceModals.forEach(modal => {
        const closeButton = modal.querySelector('.service-modal-close');
        
        if (closeButton) {
            closeButton.addEventListener('click', function() {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        // Close modal when clicking outside the content
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
}

function openServiceModal(serviceName) {
    closeAllServiceModals();
    const modalId = serviceName + 'Modal';
    const modal = document.getElementById(modalId);
    
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        modal.scrollTop = 0;
    }
}

function closeAllServiceModals() {
    const serviceModals = document.querySelectorAll('.service-modal');
    serviceModals.forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = 'auto';
}