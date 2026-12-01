/* ==========================================================================
   NITHISH S — PORTFOLIO INTERACTIONS & DYNAMIC MOTION CONTROLLER
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    THEME: 'nithish_portfolio_theme',
    PHOTO: 'nithish_profile_photo_data',
    JARVIS_URL: 'nithish_jarvis_app_url'
  };

  // --- Toast Helper ---
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // --- 1. Theme / 3-Demo Style Switcher ---
  const themeButtons = document.querySelectorAll('.theme-btn');
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'fusion';

  function applyTheme(themeName, notify = false) {
    document.body.setAttribute('data-theme', themeName);
    themeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setTheme === themeName);
    });
    localStorage.setItem(STORAGE_KEYS.THEME, themeName);
    if (notify) {
      const labels = {
        fusion: 'Fusion Mode (All 3 Styles)',
        flim: 'Flim Sketchpad Mode',
        letter: 'Letter Gallery Mode',
        twomuch: 'TWOMUCH.STUDIO Mode'
      };
      showToast(`Switched to ${labels[themeName] || themeName}`);
    }
  }

  applyTheme(savedTheme, false);
  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme, true));
  });

  // --- 2. Scroll Progress & Floating Nav State ---
  const progressEl = document.getElementById('scrollProgress');
  const floatingNav = document.getElementById('floatingNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressEl) progressEl.style.width = `${pct}%`;

    if (floatingNav) {
      floatingNav.classList.toggle('scrolled', scrollTop > 40);
    }

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      if (scrollTop >= top) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinksContainer = document.getElementById('navLinks');
  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => navLinksContainer.classList.remove('open'));
    });
  }

  // --- 3. Animated Role Rotator ---
  const roleEl = document.getElementById('roleRotator');
  const roles = [
    'Java Full Stack Developer',
    'Spring Boot & REST API Engineer',
    'React & MERN Full Stack Builder',
    'AI & NLP Application Developer'
  ];
  let roleIdx = 0;

  if (roleEl) {
    setInterval(() => {
      roleEl.style.opacity = '0';
      roleEl.style.transform = 'translateY(6px)';
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        roleEl.textContent = roles[roleIdx];
        roleEl.style.opacity = '1';
        roleEl.style.transform = 'translateY(0)';
      }, 260);
    }, 2800);
  }

  // --- 4. Scroll Reveal Observer ---
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  // --- 5. Search & Category Filter for All 5 Projects ---
  const searchInput = document.getElementById('projectSearch');
  const filterButtons = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');
  const projectRows = document.querySelectorAll('.index-row');
  let activeCategory = 'all';

  function filterProjects() {
    const query = (searchInput?.value || '').trim().toLowerCase();

    projectCards.forEach((card) => {
      const cats = (card.dataset.category || '').toLowerCase();
      const text = card.textContent.toLowerCase();
      const matchCat = activeCategory === 'all' || cats.includes(activeCategory);
      const matchQuery = !query || text.includes(query);
      card.style.display = matchCat && matchQuery ? '' : 'none';
    });

    projectRows.forEach((row) => {
      const cats = (row.dataset.category || '').toLowerCase();
      const text = row.textContent.toLowerCase();
      const matchCat = activeCategory === 'all' || cats.includes(activeCategory);
      const matchQuery = !query || text.includes(query);
      row.style.display = matchCat && matchQuery ? '' : 'none';
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterProjects);
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter || 'all';
      filterProjects();
    });
  });

  // --- 6. Interactive Jarvis Track App Console & Editable Live Link ---
  const jarvisInput = document.getElementById('jarvisCmdInput');
  const jarvisRunBtn = document.getElementById('jarvisRunBtn');
  const jarvisOut = document.getElementById('jarvisOutput');
  const jarvisLinkBtn = document.getElementById('jarvisLiveLink');
  const jarvisSetLinkBtn = document.getElementById('setJarvisLinkBtn');

  function syncJarvisLink() {
    const url = localStorage.getItem(STORAGE_KEYS.JARVIS_URL);
    if (jarvisLinkBtn) {
      if (url) {
        jarvisLinkBtn.href = url;
        jarvisLinkBtn.textContent = 'Launch Jarvis Track App ↗';
        jarvisLinkBtn.target = '_blank';
        jarvisLinkBtn.rel = 'noopener noreferrer';
      } else {
        jarvisLinkBtn.href = '#jarvis-card';
        jarvisLinkBtn.textContent = 'Add Jarvis Link +';
        jarvisLinkBtn.removeAttribute('target');
      }
    }
  }
  syncJarvisLink();

  if (jarvisSetLinkBtn) {
    jarvisSetLinkBtn.addEventListener('click', () => {
      const current = localStorage.getItem(STORAGE_KEYS.JARVIS_URL) || 'https://';
      const entered = window.prompt('Paste your Jarvis Track App Live URL or GitHub link:', current);
      if (entered && entered.trim() && entered.trim() !== 'https://') {
        localStorage.setItem(STORAGE_KEYS.JARVIS_URL, entered.trim());
        syncJarvisLink();
        showToast('Jarvis Track App link saved to Portfolio & Resume!');
      }
    });
  }

  if (jarvisLinkBtn) {
    jarvisLinkBtn.addEventListener('click', (e) => {
      if (!localStorage.getItem(STORAGE_KEYS.JARVIS_URL)) {
        e.preventDefault();
        jarvisSetLinkBtn?.click();
      }
    });
  }

  function runJarvisCommand() {
    if (!jarvisInput || !jarvisOut) return;
    const cmd = jarvisInput.value.trim().toLowerCase();
    if (!cmd) {
      jarvisOut.textContent = '> Jarvis Tracker: Ready. Try "track", "projects", "skills", or "resume".';
      return;
    }
    if (cmd.includes('track') || cmd.includes('status')) {
      jarvisOut.textContent = '> Jarvis Tracker: Tracking 5 live builds — ATS Checker, Ember Store, Hotel Bheema & ScamShield.';
    } else if (cmd.includes('project')) {
      jarvisOut.textContent = '> Jarvis Tracker: Active builds — Ember Store, Jarvis, ATS Checker, Hotel Bheema & ScamShield.';
    } else if (cmd.includes('skill') || cmd.includes('stack') || cmd.includes('java')) {
      jarvisOut.textContent = '> Jarvis Tracker: Java, Spring Boot, React.js, Node.js, Express, MongoDB, MySQL & NLP.';
    } else if (cmd.includes('ember') || cmd.includes('habitat')) {
      jarvisOut.textContent = '> Jarvis Tracker: Ember Store (Habitat) live -> emdee-store.vercel.app';
    } else if (cmd.includes('resume')) {
      jarvisOut.textContent = '> Jarvis Tracker: Updated Java Full Stack resume ready -> resume.html';
    } else {
      jarvisOut.textContent = `> Jarvis Tracker: Logged "${cmd}" — Nithish is open to Java Full Stack roles!`;
    }
  }

  if (jarvisRunBtn) jarvisRunBtn.addEventListener('click', runJarvisCommand);
  if (jarvisInput) {
    jarvisInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runJarvisCommand();
    });
  }

  // --- 7. Contact Form ("Let's Build Something Together") -> Send to Email ---
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName')?.value.trim() || '';
      const address = document.getElementById('senderAddress')?.value.trim() || '';
      const message = document.getElementById('senderMessage')?.value.trim() || '';

      if (!name || !address || !message) {
        if (formStatus) formStatus.textContent = 'Please fill in your name, address/email, and message.';
        return;
      }

      if (formStatus) formStatus.textContent = 'Sending message to s.nithish9698@gmail.com...';

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nAddress / Contact: ${address}\n\nMessage:\n${message}`);
      const mailtoUrl = `mailto:s.nithish9698@gmail.com?subject=${subject}&body=${body}`;

      if (window.location.protocol.startsWith('http')) {
        try {
          const resp = await fetch('https://formsubmit.co/ajax/s.nithish9698@gmail.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              name,
              address,
              message,
              _subject: `Portfolio Message from ${name}`
            })
          });

          if (resp.ok) {
            if (formStatus) formStatus.textContent = 'Message sent directly to s.nithish9698@gmail.com!';
            showToast('Message delivered to s.nithish9698@gmail.com!');
            contactForm.reset();
            return;
          }
        } catch {
          // Fall back to mailto below if offline or blocked
        }
      }

      window.location.href = mailtoUrl;
      if (formStatus) formStatus.textContent = 'Opening your email app to send to s.nithish9698@gmail.com!';
      showToast('Ready to send to s.nithish9698@gmail.com!');
    });
  }

  // --- 8. Copy-to-Clipboard Contact Helpers ---
  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', async (e) => {
      const value = el.dataset.copy;
      if (!value) return;
      if (el.tagName === 'BUTTON') e.preventDefault();
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // --- 9. Interactive 3D Tilt on Cards & Colorful Cursor Sparkles ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    document.querySelectorAll('.project-card, .skill-box, .contact-tile').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    const sparkColors = ['#fecc33', '#ff8400', '#e2ff70', '#30a81d', '#536eff', '#ff3d7f'];
    let lastSpark = 0;
    document.addEventListener('mousemove', (e) => {
      const now = performance.now();
      if (now - lastSpark < 55) return;
      lastSpark = now;
      const dot = document.createElement('span');
      dot.className = 'cursor-spark';
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      dot.style.background = sparkColors[Math.floor(Math.random() * sparkColors.length)];
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 760);
    }, { passive: true });

    // --- 10. Animated Colorful Particle Constellation Canvas ---
    const canvas = document.getElementById('bgCanvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);
      const pointer = { x: -9999, y: -9999 };
      const palette = ['#fecc33', '#ff8400', '#e2ff70', '#30a81d', '#536eff', '#ff3d7f', '#00e5ff'];
      const count = Math.min(48, Math.max(22, Math.floor(w / 32)));
      const particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75,
        r: 2.2 + Math.random() * 2.8,
        color: palette[idx % palette.length]
      }));

      window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });

      window.addEventListener('mousemove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }, { passive: true });

      function tickParticles() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          // Gentle attraction toward cursor
          const dxp = pointer.x - p.x;
          const dyp = pointer.y - p.y;
          const distP = Math.hypot(dxp, dyp);
          if (distP < 140 && distP > 1) {
            p.x += dxp * 0.008;
            p.y += dyp * 0.008;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.65;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = p.color;
              ctx.globalAlpha = (1 - dist / 130) * 0.22;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(tickParticles);
      }
      tickParticles();
    }

    // --- 11. Hero Stats Smooth Count-Up Animation ---
    document.querySelectorAll('.stat-val').forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d.]+)(.*)$/);
      if (!match) return;
      const target = parseFloat(match[1]);
      const suffix = match[2] || '';
      const isDecimal = match[1].includes('.');
      const start = performance.now();
      const duration = 1200;

      function stepCount(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = (isDecimal ? val.toFixed(2) : Math.round(val)) + suffix;
        if (progress < 1) requestAnimationFrame(stepCount);
      }
      requestAnimationFrame(stepCount);
    });
  }
})();
