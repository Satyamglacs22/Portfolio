// Smooth scrolling navigation
document.addEventListener('DOMContentLoaded', function() {
  // Get all navigation links and CTA buttons
  const navLinks = document.querySelectorAll('nav a, .btn-primary-cta[href^="#"]');
  
  // Add click event listener to each nav link
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // Check if the link is an internal anchor
      const targetId = this.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        
        // Scroll to the target section
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
          top: targetSection.offsetTop - 80, // Offset to account for fixed header
          behavior: 'smooth'
        });
      }
    });
  });

  // Header background change on scroll
  const header = document.querySelector('header');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Theme toggle logic is permanently removed as per "Dark Mode Only" requirement.
});