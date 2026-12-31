/**
 * Udara Lakshan - Personal Portfolio (Step 1)
 * Interactive logic for Navigation and Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navbar = document.getElementById('navbar');

  let isMenuOpen = false;

  // Toggle Mobile Menu
  function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    mobileMenuBtn.setAttribute('aria-expanded', isMenuOpen);

    if (isMenuOpen) {
      mobileMenu.classList.remove('hidden');
      // Force repaint before adding transition classes
      requestAnimationFrame(() => {
        mobileMenu.classList.remove('opacity-0', '-translate-y-2');
        mobileMenu.classList.add('opacity-100', 'translate-y-0');
      });
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    } else {
      closeMobileMenu();
    }
  }

  // Close Mobile Menu cleanly
  function closeMobileMenu() {
    if (!isMenuOpen) return;
    isMenuOpen = false;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');

    mobileMenu.classList.remove('opacity-100', 'translate-y-0');
    mobileMenu.classList.add('opacity-0', '-translate-y-2');

    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');

    setTimeout(() => {
      if (!isMenuOpen) {
        mobileMenu.classList.add('hidden');
      }
    }, 200);
  }

  // Event Listeners for Mobile Menu
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  // Close when clicking any nav link
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (isMenuOpen && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMobileMenu();
    }
  });

  // Close mobile menu automatically when crossing to desktop breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && isMenuOpen) {
      closeMobileMenu();
    }
  }, { passive: true });

  // Dynamic Navbar Scroll Styling & Top Scroll Progress Bar
  const progressBar = document.getElementById('scroll-progress-bar');
  let lastScrollY = window.scrollY;

  function handleScroll() {
    const currentScrollY = window.scrollY;

    // Navbar background and shadow toggle
    if (currentScrollY > 20) {
      navbar.classList.add('bg-[#09090B]/90', 'border-zinc-800', 'shadow-lg', 'shadow-black/20');
      navbar.classList.remove('bg-[#09090B]/75', 'border-zinc-800/80');
    } else {
      navbar.classList.add('bg-[#09090B]/75', 'border-zinc-800/80');
      navbar.classList.remove('bg-[#09090B]/90', 'border-zinc-800', 'shadow-lg', 'shadow-black/20');
    }

    // Top Scroll Progress Calculation
    if (progressBar) {
      const scrollTop = currentScrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial call on load

  // --------------------------------------------------------------------------
  // Hero Typewriter Animation
  // --------------------------------------------------------------------------
  const typewriterElement = document.getElementById('typewriter-text');
  if (typewriterElement) {
    const roles = [
      "Software & POS Systems Developer",
      "Modern Web Application Builder",
      "MySQL & Backend Architect"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    function typeRole() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 45;
      } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 85;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        // Pause when full phrase is displayed
        isDeleting = true;
        typingSpeed = 2000;
      } else if (isDeleting && charIndex === 0) {
        // Switch to next phrase after erasing
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 350;
      }

      setTimeout(typeRole, typingSpeed);
    }

    // Begin typing after initial hero entrance finishes
    setTimeout(typeRole, 750);
  }

  // --------------------------------------------------------------------------
  // Interactive Mouse Spotlight (Desktop Only)
  // --------------------------------------------------------------------------
  const isDesktopPointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
  const spotlight = document.getElementById('mouse-spotlight');
  if (spotlight && isDesktopPointer) {
    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;
    let isTracking = false;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isTracking) {
        spotlight.style.opacity = '1';
        isTracking = true;
        requestAnimationFrame(updateSpotlight);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      spotlight.style.opacity = '0';
      isTracking = false;
    });

    function updateSpotlight() {
      if (!isTracking) return;

      // Smooth interpolation for butter-smooth momentum
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      spotlight.style.setProperty('--mouse-x', `${currentX.toFixed(1)}px`);
      spotlight.style.setProperty('--mouse-y', `${currentY.toFixed(1)}px`);

      if (isTracking) {
        requestAnimationFrame(updateSpotlight);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Project Category Filter Logic (Step 2)
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update active button state and classes
        filterBtns.forEach((b) => {
          b.classList.remove('bg-accent', 'text-background', 'shadow-cyan-glow-sm', 'border-accent');
          b.classList.add('bg-surface/80', 'text-textMuted', 'border-zinc-800');
          b.setAttribute('aria-pressed', 'false');
        });

        btn.classList.add('bg-accent', 'text-background', 'shadow-cyan-glow-sm', 'border-accent');
        btn.classList.remove('bg-surface/80', 'text-textMuted', 'border-zinc-800');
        btn.setAttribute('aria-pressed', 'true');

        // Animate filtering of cards
        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const shouldShow = filter === 'all' || category === filter;

          if (shouldShow) {
            // Unhide immediately then transition opacity & scale
            card.classList.remove('hidden');
            requestAnimationFrame(() => {
              card.classList.remove('filter-hidden');
            });
          } else {
            // Fade out then set display:none
            card.classList.add('filter-hidden');
            setTimeout(() => {
              if (card.classList.contains('filter-hidden')) {
                card.classList.add('hidden');
              }
            }, 250);
          }
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // Scroll Reveal Animations via IntersectionObserver (Step 3)
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach((el) => {
      el.classList.add('is-revealed');
    });
  }

  // --------------------------------------------------------------------------
  // Interactive Contact Form (Web3Forms AJAX Handler - Step 4)
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  const btnText = document.getElementById('btn-text');

  if (contactForm && formStatus && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Show loading state
      const originalText = btnText ? btnText.textContent : 'Send Message';
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Sending...';
      submitBtn.classList.add('opacity-80', 'cursor-not-allowed');

      formStatus.classList.add('hidden');
      formStatus.className = 'hidden rounded-xl p-4 text-sm font-medium text-center transition-all duration-300';

      const formData = new FormData(contactForm);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        });

        const result = await response.json();

        if (response.status === 200 && result.success) {
          formStatus.textContent = '✓ Message sent successfully! I will get back to you shortly.';
          formStatus.className = 'rounded-xl p-4 text-sm font-medium text-center bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
          contactForm.reset();
        } else {
          // Provide friendly message if Web3Forms access key is unconfigured
          if (result.message && result.message.toLowerCase().includes('access key')) {
            formStatus.textContent = 'Demo Mode: Form validated! (To receive emails, paste your free Web3Forms access key in the HTML).';
            formStatus.className = 'rounded-xl p-4 text-sm font-medium text-center bg-amber-500/10 text-amber-400 border border-amber-500/30';
          } else {
            formStatus.textContent = result.message || 'Something went wrong. Please try again or reach out directly.';
            formStatus.className = 'rounded-xl p-4 text-sm font-medium text-center bg-rose-500/10 text-rose-400 border border-rose-500/30';
          }
        }
      } catch (error) {
        formStatus.textContent = 'Unable to send message right now. Please email directly at lakshanudara817@gmail.com';
        formStatus.className = 'rounded-xl p-4 text-sm font-medium text-center bg-rose-500/10 text-rose-400 border border-rose-500/30';
      } finally {
        formStatus.classList.remove('hidden');
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = originalText;
        submitBtn.classList.remove('opacity-80', 'cursor-not-allowed');
      }
    });
  }

  // --------------------------------------------------------------------------
  // Back to Top Smooth Scroll (Step 4)
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 1. Fast Minimal Preloader (Intro Curtain Reveal)
  // --------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const hidePreloader = () => {
      preloader.classList.add('is-hidden');
      const cleanup = () => {
        preloader.style.display = 'none';
      };
      preloader.addEventListener('transitionend', cleanup, { once: true });
      // Fallback in case transitionend does not fire (e.g. reduced motion)
      setTimeout(cleanup, 750);
    };

    setTimeout(hidePreloader, 800);
  }

  // --------------------------------------------------------------------------
  // 2. Interactive Particle Network (Hero Background Canvas)
  // --------------------------------------------------------------------------
  const heroSection = document.getElementById('hero');
  const heroCanvas = document.getElementById('hero-particles');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroSection && heroCanvas && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let particles = [];
      let rafId = null;
      let isHeroVisible = true;

      const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
      const mouse = { x: null, y: null, active: false };

      function getConfig() {
        const isMobile = window.innerWidth < 768;
        return {
          count: isMobile ? 20 : 52,
          linkDistance: isMobile ? 95 : 130,
          mouseDistance: 150,
          speed: isMobile ? 0.25 : 0.34,
        };
      }

      function createParticle(w, h, speed) {
        const isCyan = Math.random() < 0.72;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 2 * speed,
          vy: (Math.random() - 0.5) * 2 * speed,
          radius: Math.random() * 1.1 + 1.1,
          color: isCyan ? 'rgba(6, 182, 212, 0.45)' : 'rgba(148, 163, 184, 0.28)',
        };
      }

      function resizeCanvas() {
        const rect = heroSection.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;

        heroCanvas.width = Math.floor(width * dpr);
        heroCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const { count, speed } = getConfig();
        if (particles.length !== count) {
          particles = Array.from({ length: count }, () => createParticle(width, height, speed));
        } else {
          particles.forEach((p) => {
            if (p.x > width) p.x = Math.random() * width;
            if (p.y > height) p.y = Math.random() * height;
          });
        }
      }

      function drawFrame() {
        if (!isHeroVisible || document.hidden) {
          rafId = null;
          return;
        }

        const { linkDistance, mouseDistance } = getConfig();
        const linkDistSq = linkDistance * linkDistance;
        const mouseDistSq = mouseDistance * mouseDistance;

        ctx.clearRect(0, 0, width, height);

        // Update and draw particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x <= 0 || p.x >= width) p.vx *= -1;
          if (p.y <= 0 || p.y >= height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          // Connect nearby particles
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < linkDistSq) {
              const alpha = (1 - Math.sqrt(distSq) / linkDistance) * 0.14;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(6, 182, 212, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }

          // Connect particles near cursor on desktop
          if (isFinePointer && mouse.active && mouse.x !== null && mouse.y !== null) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < mouseDistSq) {
              const alpha = (1 - Math.sqrt(distSq) / mouseDistance) * 0.34;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
        }

        rafId = requestAnimationFrame(drawFrame);
      }

      function startLoop() {
        if (!rafId && isHeroVisible && !document.hidden) {
          rafId = requestAnimationFrame(drawFrame);
        }
      }

      if (isFinePointer) {
        heroSection.addEventListener('mousemove', (e) => {
          const rect = heroSection.getBoundingClientRect();
          mouse.x = e.clientX - rect.left;
          mouse.y = e.clientY - rect.top;
          mouse.active = true;
        }, { passive: true });

        heroSection.addEventListener('mouseleave', () => {
          mouse.active = false;
        });
      }

      if ('IntersectionObserver' in window) {
        const heroObserver = new IntersectionObserver(
          (entries) => {
            isHeroVisible = entries[0].isIntersecting;
            if (isHeroVisible) startLoop();
          },
          { threshold: 0.01 }
        );
        heroObserver.observe(heroSection);
      }

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) startLoop();
      });

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeCanvas, 120);
      });

      resizeCanvas();
      startLoop();
    }
  }

  // --------------------------------------------------------------------------
  // 4. Magnetic Buttons (Desktop Only)
  // --------------------------------------------------------------------------
  const magneticButtons = document.querySelectorAll('.magnetic-btn');
  if (magneticButtons.length > 0 && isDesktopPointer && !prefersReducedMotion) {
    const maxPull = 7;

    magneticButtons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

        const pullX = Math.max(-1, Math.min(1, relX)) * maxPull;
        const pullY = Math.max(-1, Math.min(1, relY)) * maxPull;

        btn.classList.add('is-magnetic-active');
        btn.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.classList.remove('is-magnetic-active');
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }
});
