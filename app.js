document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // THEME MANAGEMENT (LIGHT / DARK)
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  const moonIcon = themeToggle.querySelector('.moon-icon');
  const sunIcon = themeToggle.querySelector('.sun-icon');

  function updateThemeUI(isDark) {
    if (isDark) {
      htmlElement.classList.add('dark');
      moonIcon.classList.add('hidden');
      sunIcon.classList.remove('hidden');
    } else {
      htmlElement.classList.remove('dark');
      moonIcon.classList.remove('hidden');
      sunIcon.classList.add('hidden');
    }
  }

  // Retrieve theme preference or system setting (default to dark)
  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  if (savedTheme) {
    updateThemeUI(savedTheme === 'dark');
  } else {
    updateThemeUI(prefersDark.matches);
  }

  // Toggle theme click event handler
  themeToggle.addEventListener('click', () => {
    const isDark = htmlElement.classList.contains('dark');
    const nextDark = !isDark;
    updateThemeUI(nextDark);
    localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light');
  });

  // ==========================================================================
  // MOBILE NAVIGATION MENU
  // ==========================================================================
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle active mobile menu state
  mobileMenuToggle.addEventListener('click', () => {
    const spans = mobileMenuToggle.querySelectorAll('span');
    if (spans.length === 3) {
      spans[0].classList.toggle('rotate-45');
      spans[0].classList.toggle('translate-y-1.5');
      spans[1].classList.toggle('opacity-0');
      spans[2].classList.toggle('-rotate-45');
      spans[2].classList.toggle('-translate-y-1.5');
    }
    navMenu.classList.toggle('hidden');
    navMenu.classList.toggle('flex');
  });

  // Close menu when links are clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const spans = mobileMenuToggle.querySelectorAll('span');
      if (spans.length === 3) {
        spans[0].classList.remove('rotate-45', 'translate-y-1.5');
        spans[1].classList.remove('opacity-0');
        spans[2].classList.remove('-rotate-45', '-translate-y-1.5');
      }
      navMenu.classList.add('hidden');
      navMenu.classList.remove('flex');
    });
  });

  // Close mobile menu on resize to desktop view
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      const spans = mobileMenuToggle.querySelectorAll('span');
      if (spans.length === 3) {
        spans[0].classList.remove('rotate-45', 'translate-y-1.5');
        spans[1].classList.remove('opacity-0');
        spans[2].classList.remove('-rotate-45', '-translate-y-1.5');
      }
      navMenu.classList.add('hidden');
      navMenu.classList.remove('flex');
    }
  });

  // ==========================================================================
  // TYPEWRITER ANIMATION (HERO)
  // ==========================================================================
  const typewriter = document.getElementById('typewriter');
  const words = [
    'Junior Developer.',
    'Problem Solver.',
    'AI Automation Builder.',
    'Fast Learner.',
    'Team Player.'
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typewriter.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      typewriter.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  if (typewriter) {
    typeEffect();
  }

  // ==========================================================================
  // SCROLL EFFECTS (PROGRESS BAR, HEADER SHADOW & ACTIVE NAVIGATION HIGHLIGHT)
  // ==========================================================================
  const mainHeader = document.getElementById('main-header');
  const scrollIndicator = document.getElementById('scroll-indicator');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // 1. Scroll Indicator Width
    if (height > 0) {
      const scrolled = (windowScroll / height) * 100;
      scrollIndicator.style.width = scrolled + '%';
    } else {
      scrollIndicator.style.width = '0%';
    }

    // 2. Header scrolled styling class (using Tailwind properties)
    if (windowScroll > 50) {
      mainHeader.classList.add('bg-background/90', 'border-b', 'border-primary/20', 'shadow-md');
      mainHeader.classList.remove('bg-background/30');
    } else {
      mainHeader.classList.remove('bg-background/90', 'border-b', 'border-primary/20', 'shadow-md');
      mainHeader.classList.add('bg-background/30');
    }
  });

  // 3. Highlight Nav Item on Scroll via IntersectionObserver
  const navObserverOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger when section covers middle third of page
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('text-primary', 'font-bold');
          link.classList.add('text-on-surface-variant');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('text-primary', 'font-bold');
            link.classList.remove('text-on-surface-variant');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));

  // ==========================================================================
  // PROJECTS INTERACTIVE FILTER
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Reset classes on buttons to inactive state
      filterButtons.forEach(btn => {
        btn.className = 'filter-btn px-4 py-2 border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-all';
      });
      // Set active classes on the clicked button
      button.className = 'filter-btn px-4 py-2 border border-primary text-primary bg-primary/5 transition-all';

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(',');
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.classList.remove('hide');
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transition = 'opacity 0.4s ease';
          }, 50);
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // ==========================================================================
  // CONTACT FORM VALIDATION & DUMMY SUBMIT FEEDBACK
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('form-toast');

  // Input elements
  const nameField = document.getElementById('form-name');
  const emailField = document.getElementById('form-email');
  const subjectField = document.getElementById('form-subject');
  const messageField = document.getElementById('form-message');

  // Error spans
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');

  function markInvalid(inputEl, errorEl) {
    inputEl.classList.add('border-red-400');
    inputEl.classList.remove('border-outline-variant', 'focus:border-primary');
    errorEl.classList.remove('hidden');
  }

  function resetValidation(inputEl, errorEl) {
    inputEl.classList.remove('border-red-400');
    inputEl.classList.add('border-outline-variant', 'focus:border-primary');
    errorEl.classList.add('hidden');
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;

      // Reset styles
      resetValidation(nameField, nameError);
      resetValidation(emailField, emailError);
      resetValidation(subjectField, subjectError);
      resetValidation(messageField, messageError);

      // Validate Name
      if (nameField.value.trim() === '') {
        markInvalid(nameField, nameError);
        isValid = false;
      }

      // Validate Email
      if (emailField.value.trim() === '') {
        markInvalid(emailField, emailError);
        isValid = false;
      } else if (!validateEmail(emailField.value.trim())) {
        markInvalid(emailField, emailError);
        isValid = false;
      }

      // Validate Subject
      if (subjectField.value.trim() === '') {
        markInvalid(subjectField, subjectError);
        isValid = false;
      }

      // Validate Message
      if (messageField.value.trim() === '') {
        markInvalid(messageField, messageError);
        isValid = false;
      }

      if (isValid) {
        const submitBtn = document.getElementById('btn-submit');
        const submitText = submitBtn.querySelector('span');
        const submitIcon = submitBtn.querySelector('i');

        // Change button state to sending
        submitBtn.disabled = true;
        submitText.textContent = 'Sending...';
        submitIcon.className = 'fa-solid fa-spinner fa-spin';

        setTimeout(() => {
          // Show Success Toast
          toast.classList.remove('hidden');
          toast.classList.add('flex');
          
          // Reset Form Fields
          contactForm.reset();

          // Restore button state
          submitBtn.disabled = false;
          submitText.textContent = 'Transmit Data';
          submitIcon.className = 'fa-solid fa-paper-plane';

          // Hide Toast after 4 seconds
          setTimeout(() => {
            toast.classList.add('hidden');
            toast.classList.remove('flex');
          }, 4000);

        }, 1500);
      }
    });
  }

  // Clear validation styling when user begins typing
  const fields = [
    { input: nameField, error: nameError },
    { input: emailField, error: emailError },
    { input: subjectField, error: subjectError },
    { input: messageField, error: messageError }
  ];

  fields.forEach(field => {
    if (field.input) {
      field.input.addEventListener('input', () => {
        resetValidation(field.input, field.error);
      });
    }
  });

  // ==========================================================================
  // ELEMENT REVEAL SCROLL ANIMATIONS
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger slightly before element enters view
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => revealObserver.observe(el));
});
