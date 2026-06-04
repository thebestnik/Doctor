document.addEventListener('DOMContentLoaded', () => {
  // --- STICKY NAV & MOBILE MENU ---
  const header = document.querySelector('header');
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header transition
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle mobile menu drawer
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('svg');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          // Change to close icon
          icon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
        } else {
          // Change back to burger icon
          icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
        }
      }
    });
  }

  // Close mobile menu on click of link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('svg');
        if (icon) {
          icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
        }
      }
    });
  });

  // Set active link based on current path
  const currentPath = window.location.pathname;
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (currentPath.includes(linkHref) && linkHref !== 'index.html') {
      link.classList.add('active');
    } else if (currentPath.endsWith('/') || currentPath.endsWith('index.html')) {
      if (linkHref === 'index.html' || linkHref === './' || linkHref === '/') {
        link.classList.add('active');
      }
    }
  });

  // --- BUTTON RIPPLE EFFECT ---
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Avoid interference with form validation
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // --- TESTIMONIAL SLIDER ---
  const testimonialSlider = document.querySelector('.testimonial-slider');
  if (testimonialSlider) {
    const track = document.querySelector('.testimonial-track');
    const slides = Array.from(track.children);
    const prevBtn = document.querySelector('.slider-btn-prev');
    const nextBtn = document.querySelector('.slider-btn-next');
    let currentIndex = 0;
    let slideInterval;

    const setSlidePosition = () => {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % slides.length;
      setSlidePosition();
    };

    const prevSlide = () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      setSlidePosition();
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
      });
    }

    const startTimer = () => {
      slideInterval = setInterval(nextSlide, 5000);
    };

    const resetTimer = () => {
      clearInterval(slideInterval);
      startTimer();
    };

    startTimer();
  }

  // --- FAQ ACCORDION ---
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      const isActive = question.classList.contains('active');
      
      // Close all open answers
      faqQuestions.forEach(q => {
        q.classList.remove('active');
        q.nextElementSibling.style.maxHeight = null;
      });

      if (!isActive) {
        question.classList.add('active');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  // --- APPOINTMENT FORM RESERVATION ---
  const bookingForm = document.getElementById('bookingForm');
  const appointmentForm = document.getElementById('appointmentForm'); // Support both IDs
  const activeForm = bookingForm || appointmentForm;

  if (activeForm) {
    activeForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = activeForm.querySelector('[name="name"]').value.trim();
      const phone = activeForm.querySelector('[name="phone"]').value.trim();
      const email = activeForm.querySelector('[name="email"]').value.trim();
      const date = activeForm.querySelector('[name="date"]').value;
      const message = activeForm.querySelector('[name="message"]').value.trim();
      
      // Handle department/service selector if present
      const serviceElement = activeForm.querySelector('[name="service"]');
      const service = serviceElement ? serviceElement.value : 'General Consultation';

      // Validation check
      if (!name || !phone || !date) {
        alert('Please fill in all required fields (Name, Phone Number, and Date).');
        return;
      }

      // Generate mock reservation ID
      const reservationId = 'ARSH-' + Math.floor(100000 + Math.random() * 900000);

      // Create booking object
      const appointmentDetails = {
        id: reservationId,
        name,
        phone,
        email,
        date,
        service,
        message,
        timestamp: new Date().toISOString()
      };

      // Save to localStorage list
      const existingBookings = JSON.parse(localStorage.getItem('arsh_appointments') || '[]');
      existingBookings.push(appointmentDetails);
      localStorage.setItem('arsh_appointments', JSON.stringify(existingBookings));

      // Show success modal
      showSuccessModal(appointmentDetails);
      activeForm.reset();
    });
  }

  // --- SUCCESS MODAL INJECTOR & ACTION ---
  function showSuccessModal(details) {
    let modal = document.getElementById('bookingModal');
    
    // Create modal if it doesn't exist
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'bookingModal';
      modal.className = 'modal';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close-btn" aria-label="Close modal">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <div class="modal-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3>Appointment Requested!</h3>
        <p>Thank you <strong>${escapeHtml(details.name)}</strong>. We have received your request and will call you shortly to confirm your slot.</p>
        <div style="background-color: var(--primary-light); padding: 1rem; border-radius: var(--radius-md); text-align: left; margin-bottom: 1.5rem; border: 1px dashed var(--primary);">
          <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; font-size:0.875rem;">
            <span>Reference ID:</span>
            <strong>${details.id}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; font-size:0.875rem;">
            <span>Requested Date:</span>
            <strong>${details.date}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:0.875rem;">
            <span>Service/Department:</span>
            <strong>${escapeHtml(details.service)}</strong>
          </div>
        </div>
        <button class="btn btn-primary modal-ok-btn" style="width:100%">Great, Thank You</button>
      </div>
    `;

    modal.classList.add('active');

    // Close buttons
    const closeBtn = modal.querySelector('.modal-close-btn');
    const okBtn = modal.querySelector('.modal-ok-btn');
    
    const closeModal = () => {
      modal.classList.remove('active');
    };

    closeBtn.addEventListener('click', closeModal);
    okBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
  }

  // --- SERVICES FILTERING ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (filterButtons.length > 0 && serviceCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button class
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        serviceCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'flex';
            // Subtle transition back in
            card.style.opacity = '0';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transition = 'opacity 0.4s ease';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
});
