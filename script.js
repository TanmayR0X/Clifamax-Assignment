// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
});

// Countdown Timer
function updateCountdown() {
    const summitDate = new Date('2025-09-15T09:00:00').getTime();
    const now = new Date().getTime();
    const difference = summitDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    } else {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');
    
    mobileMenu.classList.toggle('mobile-menu-open');
    
    if (mobileMenu.classList.contains('mobile-menu-open')) {
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'block';
    } else {
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
    
    // Reinitialize icons after DOM change
    lucide.createIcons();
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIcon = document.getElementById('menuIcon');
        const closeIcon = document.getElementById('closeIcon');
        
        if (mobileMenu.classList.contains('mobile-menu-open')) {
            mobileMenu.classList.remove('mobile-menu-open');
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
            lucide.createIcons();
        }
    }
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenu.classList.contains('mobile-menu-open') && 
        !navbar.contains(event.target) && 
        !menuToggle.contains(event.target)) {
        toggleMobileMenu();
    }
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.85)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.6)';
    }
});

// Toggle Sidebar
function toggleSidebar() {
  const sidebar = document.getElementById('floatingSidebar');
  const icon = document.getElementById('mainToggleIcon');

  sidebar.classList.toggle('hidden');

  const isEye = icon.getAttribute('data-lucide') === 'eye';
  icon.setAttribute('data-lucide', isEye ? 'eye-off' : 'eye');

  // Reinitialize icons after toggle (important for Lucide)
  setTimeout(() => {
    lucide.createIcons();
  }, 50);
}
