/**
 * Zeekon Builders and Developers Pvt Ltd - Premium Website Script
 * Orchestrates high-fidelity interactions, counts, reveals, sliders, and navigation states.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. STICKY HEADER & NAVBAR DECORATIONS
     ========================================================================== */
  const header = document.getElementById('header');
  
  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Trigger immediately in case page is refreshed while scrolled

  /* ==========================================================================
     2. MOBILE NAVIGATION MENU OVERLAY (HAMBURGER)
     ========================================================================== */
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  const body = document.body;

  const toggleMenu = () => {
    const isOpen = navLinks.classList.contains('open');
    navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', !isOpen);
    
    // Prevent body scrolling when mobile menu is open
    if (!isOpen) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = '';
    }
  };

  menuBtn.addEventListener('click', toggleMenu);

  // Close mobile nav when clicking on a link
  const navItems = navLinks.querySelectorAll('a');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  /* ==========================================================================
     3. INTERSECTION OBSERVER - ACTIVE NAV LINKS & VIEWPORT REVEALS
     ========================================================================== */
  const sections = document.querySelectorAll('section, footer');
  const navLinksList = document.querySelectorAll('.nav-link');

  // Active Navbar Section Tracker
  const navOptions = {
    root: null,
    threshold: 0.25, // Active when 25% of section is visible
    rootMargin: "-80px 0px 0px 0px" // Account for header offset
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (!id) return;
        
        navLinksList.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, navOptions);

  sections.forEach(section => navObserver.observe(section));

  // Viewport Reveal Animation Observer (.reveal, .reveal-left, .reveal-right)
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealOptions = {
    root: null,
    threshold: 0.1, // Trigger when 10% visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before it fully hits viewport
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Animate only once
      }
    });
  }, revealOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================================================
     4. ANIMATED COUNTER STATISTICS
     ========================================================================== */
  const counterElements = document.querySelectorAll('[data-target]');
  
  const animateCounters = (elements) => {
    elements.forEach(counter => {
      const targetValue = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;
      let currentValue = 0;
      const increment = targetValue / steps;

      const updateCounter = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
          counter.textContent = targetValue + (counter.parentElement.classList.contains('why-counter-item') && counter.getAttribute('data-target') === '100' ? '%' : '+');
          clearInterval(updateCounter);
        } else {
          counter.textContent = Math.floor(currentValue);
        }
      }, stepDuration);
    });
  };

  // Observe both hero and why section counters to animate when they enter view
  const statsRows = document.querySelectorAll('.hero-stats, .why-counters-row');
  if (statsRows.length) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('hero-stats')) {
            animateCounters(document.querySelectorAll('.hero-stat-num'));
          }
          if (entry.target.classList.contains('why-counters-row')) {
            animateCounters(document.querySelectorAll('.why-counter-num'));
          }
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsRows.forEach(row => statsObserver.observe(row));
  }

  /* ==========================================================================
     5. PROJECT PORTFOLIO CATEGORY FILTERING
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Manage active button class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Custom micro-animation transition for project filters
        card.style.opacity = '0';
        card.style.transform = 'scale(0.85) translateY(20px)';
        
        setTimeout(() => {
          if (filterValue === 'all' || cardCategory === filterValue) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1) translateY(0)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  /* ==========================================================================
     6. TESTIMONIALS SLIDER CAROUSEL
     ========================================================================== */
  const slider = document.getElementById('testimonial-slider');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const dotsContainer = document.getElementById('slider-dots');
  const dots = dotsContainer.querySelectorAll('.slider-dot');
  
  let currentSlideIndex = 0;
  const slideCount = slides.length;
  let autoSlideTimer;

  const updateSliderPosition = () => {
    slider.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Manage dots active states
    dots.forEach((dot, index) => {
      if (index === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const goToNextSlide = () => {
    currentSlideIndex = (currentSlideIndex + 1) % slideCount;
    updateSliderPosition();
  };

  const goToPrevSlide = () => {
    currentSlideIndex = (currentSlideIndex - 1 + slideCount) % slideCount;
    updateSliderPosition();
  };

  // Nav click handlers
  nextBtn.addEventListener('click', () => {
    goToNextSlide();
    resetAutoSlide();
  });

  prevBtn.addEventListener('click', () => {
    goToPrevSlide();
    resetAutoSlide();
  });

  // Dots click handlers
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      currentSlideIndex = parseInt(dot.getAttribute('data-index'), 10);
      updateSliderPosition();
      resetAutoSlide();
    });
  });

  // Auto sliding
  const startAutoSlide = () => {
    autoSlideTimer = setInterval(goToNextSlide, 6000); // Shift every 6 seconds
  };

  const resetAutoSlide = () => {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  };

  startAutoSlide();

  // Pause auto slider on hover to improve customer reading experience
  const testimonialArea = document.getElementById('testimonials');
  if (testimonialArea) {
    testimonialArea.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    testimonialArea.addEventListener('mouseleave', startAutoSlide);
  }

  /* ==========================================================================
     7. FLOATING ACTIONS - BACK TO TOP ACCURACY
     ========================================================================== */
  const toTopBtn = document.getElementById('btn-totop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      toTopBtn.classList.add('show');
    } else {
      toTopBtn.classList.remove('show');
    }
  });

  toTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ==========================================================================
     8. FORM VALIDATION & WOW INQUIRY RESPONSE
     ========================================================================== */
  const inquiryForm = document.getElementById('inquiry-form');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Meticulous form parsing
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const service = document.getElementById('service').value;
      const budget = document.getElementById('budget').options[document.getElementById('budget').selectedIndex].text;
      const message = document.getElementById('message').value.trim();

      if (!name || !phone || !service || !message) {
        alert("Please fill in all required fields marked with *");
        return;
      }

      // Premium visual feedback container replacement
      const formCard = inquiryForm.parentElement;
      
      // Animate form departure
      formCard.style.opacity = '0';
      formCard.style.transform = 'translateY(15px)';

      setTimeout(() => {
        formCard.innerHTML = `
          <div style="text-align: center; padding: 40px 10px; animation: fadeInUp 0.8s ease-out forwards;">
            <div style="width: 80px; height: 80px; border-radius: 50%; background-color: rgba(197, 168, 128, 0.1); border: 2px solid var(--luxury-gold); display: flex; align-items: center; justify-content: center; margin: 0 auto 30px; color: var(--luxury-gold);">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h3 style="font-family: var(--font-headings); font-size: 1.8rem; font-weight: 800; color: var(--primary-dark); margin-bottom: 15px;">Inquiry Succeeded!</h3>
            <p style="font-family: var(--font-secondary); font-size: 1rem; color: var(--text-dark); margin-bottom: 24px; font-weight: 500;">Thank you, <span style="color: var(--luxury-gold); font-weight: 700;">${name}</span>.</p>
            <div style="background-color: var(--concrete-gray); padding: 25px; border-radius: var(--radius-md); text-align: left; margin-bottom: 30px; border-left: 3px solid var(--luxury-gold); font-size: 0.9rem; line-height: 1.6;">
              <p style="margin-bottom: 8px;"><strong style="color: var(--primary-dark);">Service:</strong> ${service} Construction</p>
              <p style="margin-bottom: 8px;"><strong style="color: var(--primary-dark);">Budget Tier:</strong> ${budget}</p>
              <p style="margin-bottom: 8px;"><strong style="color: var(--primary-dark);">Contact Registered:</strong> ${phone}</p>
              <p><strong style="color: var(--primary-dark);">Message:</strong> "${message.substring(0, 100)}${message.length > 100 ? '...' : ''}"</p>
            </div>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 30px;">Our lead structural engineer will review your blueprint requirements and contact you shortly.</p>
            <button onclick="window.location.reload();" class="btn btn-outline-gold" style="padding: 12px 28px; font-size: 0.85rem;">New Inquiry</button>
          </div>
        `;
        formCard.style.opacity = '1';
        formCard.style.transform = 'translateY(0)';
      }, 500);
    });
  }

  /* ==========================================================================
     9. NEWSLETTER SUBSCRIPTION FEEDBACK
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      const email = emailInput.value.trim();
      
      if (email) {
        // Micro success notification
        const formContainer = newsletterForm.parentElement;
        newsletterForm.style.opacity = '0';
        
        setTimeout(() => {
          newsletterForm.style.display = 'none';
          const successMsg = document.createElement('p');
          successMsg.style.fontFamily = 'var(--font-secondary)';
          successMsg.style.fontSize = '0.85rem';
          successMsg.style.color = 'var(--luxury-gold)';
          successMsg.style.fontWeight = '600';
          successMsg.style.marginTop = '10px';
          successMsg.style.animation = 'fadeInUp 0.5s ease-out forwards';
          successMsg.innerHTML = `✓ Subscribed successfully with ${email}!`;
          formContainer.appendChild(successMsg);
        }, 300);
      }
    });
  }
});
