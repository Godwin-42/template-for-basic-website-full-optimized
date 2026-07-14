/**
 * Project: Multi-Purpose Optimized Business Template
 * Scripts: Custom Interactive Logic & Component Integrations (Vanilla JS)
 * Namespace: templateMain
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // 1. Sticky Navigation Header
  // ==========================================================================
  const header = document.querySelector('.header-nav');
  const scrollThreshold = 50;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      if (header.dataset.theme === 'dark') {
        header.classList.add('scrolled-dark');
      } else {
        header.classList.add('scrolled');
      }
    } else {
      header.classList.remove('scrolled', 'scrolled-dark');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Run on load in case page is refreshed already scrolled
  handleScroll();


  // ==========================================================================
  // 2. Active Nav Link Tracking on Scroll & Smooth Scrolling
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 100; // Offset for sticky nav

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav);


  // ==========================================================================
  // 3. Custom FAQ Accordion Logic (Smooth height transition)
  // ==========================================================================
  const accordionHeaders = document.querySelectorAll('.accordion-header-custom');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.accordion-content-custom');
      const isOpen = item.classList.contains('open');

      // Close all other items first (Single open behavior)
      document.querySelectorAll('.accordion-item-custom').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
          otherItem.querySelector('.accordion-content-custom').style.maxHeight = null;
          otherItem.querySelector('.accordion-header-custom').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('open');
        content.style.maxHeight = null;
        header.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });


  // ==========================================================================
  // 4. Portfolio / Gallery Categories Filtering
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      galleryItems.forEach(item => {
        // Simple show/hide animation via scaling/opacity
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // ==========================================================================
  // 5. Client-Side Enquiry & Newsletter Form Submission Handle
  // ==========================================================================
  const enquiryForm = document.getElementById('heroEnquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', event => {
      event.preventDefault();

      // Simple Bootstrap native validation check
      if (!enquiryForm.checkValidity()) {
        event.stopPropagation();
        enquiryForm.classList.add('was-validated');
        return;
      }

      // If valid, trigger submit state mock
      const submitBtn = enquiryForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      // Setup Loader state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...`;

      // Brief loader then redirect to Thank You page
      setTimeout(() => {
        window.location.href = 'thankyou.html';
      }, 1500);
    });
  }

  // Newsletter Form Handler
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', event => {
      event.preventDefault();
      
      if (!newsletterForm.checkValidity()) {
        event.stopPropagation();
        newsletterForm.classList.add('was-validated');
        return;
      }

      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const submitBtn = newsletterForm.querySelector('button');
      
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '...';

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        newsletterForm.classList.remove('was-validated');
        
        // Show temporary alert placeholder
        alert(`Thank you! ${emailInput.value} has been added to our newsletter list.`);
        newsletterForm.reset();
      }, 1000);
    });
  }


  // ==========================================================================
  // 6. Scroll Reveal Observer (Vanilla Scroll Animations)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal-item');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once revealed, no need to monitor it again
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(element => {
      element.classList.add('revealed');
    });
  }

  // ==========================================================================
  // 7. Mobile Nav Auto-Close on Link Click
  // ==========================================================================
  const navbarCollapse = document.getElementById('navbarNav');
  const bsCollapse = (typeof bootstrap !== 'undefined') && navbarCollapse ? (bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false })) : null;

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse.classList.contains('show') && bsCollapse) {
        bsCollapse.hide();
      }
    });
  });

  // ==========================================================================
  // 8. Floating Action Buttons (Scroll-to-top behavior)
  // ==========================================================================
  const scrollBtn = document.getElementById('btnScrollTop');

  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
      } else {
        scrollBtn.classList.remove('show');
      }
    });

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
