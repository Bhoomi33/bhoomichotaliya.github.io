/* ── SCRIPT.JS FOR BHOOMI CHOTALIYA PORTFOLIO ── */

document.addEventListener('DOMContentLoaded', () => {
  // ── INIT MODULES ──
  initTheme();
  initMobileMenu();
  initNeuralCanvas();
  initScrollReveal();
  initProjectModals();
  initActiveNav();
  initHeaderScroll();
  initGallery();
});

/* ── 1. HEADER SCROLL STATE ── */
function initHeaderScroll() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ── 2. THEME MANAGER ── */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial theme
  const initialTheme = storedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);
  updateThemeIcon(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById('theme-toggle');
  if (theme === 'dark') {
    // Sun icon SVG
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41zm-12.37 12.37c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41z"/>
      </svg>
    `;
  } else {
    // Moon icon SVG
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.8 3.5-8.9 8.2-9.8.6-.1 1.2.3 1.3.9.1.6-.2 1.2-.8 1.4-3.4 1-5.7 4.1-5.7 7.6 0 4.4 3.6 8 8 8 3.5 0 6.6-2.3 7.6-5.7.2-.6.8-.9 1.4-.8.6.1 1 .7.9 1.3-.9 4.7-5 8.1-9.8 8.1z"/>
      </svg>
    `;
  }
}

/* ── 3. MOBILE MENU ── */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-toggle');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('nav a');

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    nav.classList.toggle('active');
    
    // Toggle hamburger icon between open/close
    if (nav.classList.contains('active')) {
      menuBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      `;
    } else {
      menuBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      `;
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      nav.classList.remove('active');
      menuBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      `;
    });
  });
}

/* ── 4. NEURAL NETWORK CANVAS ANIMATION ── */
function initNeuralCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let particlesArray = [];
  let mouse = { x: null, y: null, radius: 150 };

  // Track parent container measurements
  const resizeCanvas = () => {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    createParticles();
  };

  // Particles generator
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    update() {
      // Check borders
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }

      // Handle Mouse repelling effect
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < mouse.radius) {
        if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
          this.x += 2;
        }
        if (mouse.x > this.x && this.x > this.size * 10) {
          this.x -= 2;
        }
        if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
          this.y += 2;
        }
        if (mouse.y > this.y && this.y > this.size * 10) {
          this.y -= 2;
        }
      }

      // Normal movement
      this.x += this.directionX;
      this.y += this.directionY;

      this.draw();
    }
  }

  function createParticles() {
    particlesArray = [];
    // Adjust density based on screen sizing
    const numberOfParticles = Math.floor((canvas.width * canvas.height) / 14000);
    const color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();

    for (let i = 0; i < numberOfParticles; i++) {
      let size = (Math.random() * 2) + 1.5;
      let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
      let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
      let directionX = (Math.random() * 0.4) - 0.2;
      let directionY = (Math.random() * 0.4) - 0.2;

      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  function connect() {
    let opacityValue = 1;
    const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    
    // Convert accent color to RGB for opacity modifications
    let rgb = "196, 89, 10"; // Default light theme orange RGB
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
      rgb = "224, 112, 31"; // Dark theme orange RGB
    }

    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 110) {
          opacityValue = 1 - (distance / 110);
          ctx.strokeStyle = `rgba(${rgb}, ${opacityValue * 0.15})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connect();
    animationFrameId = requestAnimationFrame(animate);
  }

  // Mouse interactivity hooks
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Watch color changes
  const observer = new MutationObserver(() => {
    createParticles();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();

  // Optimisation: Pause animation when tab goes background
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrameId);
    } else {
      animate();
    }
  });
}

/* ── 5. SCROLL REVEAL STAGGER ANIMATIONS ── */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // If element is parent, stagger children
        const staggerGroup = entry.target.dataset.stagger;
        if (staggerGroup) {
          const children = entry.target.querySelectorAll('.project-row, .cert-card, .stat-cell, .skill-block');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add('revealed');
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, index * 80);
          });
        }
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ── 6. ACTIVE NAVIGATION SPY ── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 150; // offset

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ── 7. PROJECT DETAILS MODAL & DATA MAPPING ── */
const projectData = {
  "01": {
    name: "ResuMind AI — Where Intelligence Meets Resume",
    badge: "Accepted · IEEE",
    tagline: "Full-stack AI platform for resume generation, screening, CV generation & mock interviews.",
    desc: "ResuMind AI streamlines recruitment metrics using advanced Generative AI and NLP patterns. It embeds recruiter-level evaluations by analyzing job descriptions against candidate skills to compute offer feasibility vectors. The platform automates screening heuristics, checks for grammar clarity, and provides mock interactive interview grids containing speech analysis modules, detailed action feedback logs, and suspicious candidate activity logging.",
    tech: ["Gemini API", "Python", "Streamlit", "Speech-to-Text", "NLP Parser", "Keyword Extraction", "FAISS", "Vector Heuristics"],
    role: "Lead AI Engineer & Developer",
    duration: "3 Months (Spring 2025)",
    team: "2 Members",
    highlights: "Accepted for publication in IEEE. Implemented custom prompt chains achieving 92% accurate correlation with real human recruitment evaluators."
  },
  "02": {
    name: "RAG-Based Document Q&A System",
    badge: "Active Pipeline",
    tagline: "Agentic document analytics pipeline enabling accurate, context-grounded information retrieval from any uploaded PDF.",
    desc: "A production-grade Retrieval-Augmented Generation pipeline. Uploaded PDFs are parsed asynchronously, split dynamically using overlapping token thresholds, indexed into local vector databases, and matching embeddings are retrieved using similarity scoring algorithms. LangChain orchestrates query expansion and prompts LLMs to extract structural JSON answers anchored explicitly in the documentation sources, completely removing hallucinations.",
    tech: ["LangChain", "FAISS", "Cohere API", "Streamlit", "RAG Archs", "Recursive Chunking", "Python"],
    role: "Sole Creator & ML Architect",
    duration: "2 Months",
    team: "Individual Project",
    highlights: "Enables parsing files up to 200MB. Uses semantic chunk ranking to yield 40% higher contextual relevance in multi-document search sweeps."
  },
  "03": {
    name: "AI Virtual Clothes Try-On",
    badge: "Published · IJRPR",
    tagline: "Web-based virtual try-on system enabling users to visualise outfits on a customisable 3D avatar.",
    desc: "A cyber-physical fashion rendering system that brings static outfits to life in web interfaces. Uses custom Python-based computer vision engines to map 2D garment patterns onto Three.js rendered canvas models. Pose estimation modules capture anthropometric data bounds from standard webcams, advising style customizers on exact proportions, body shapes, and measurements, generating 3D virtual fittings in web viewports.",
    tech: ["Python", "OpenCV", "Three.js", "Blender", "Deep Learning", "Pose Estimation", "WebGL Animation"],
    role: "Full-Stack & computer vision Lead",
    duration: "4 Months",
    team: "3 Members",
    highlights: "Published in IJRPR Journal. Integrated pose measurement libraries calculating physical body proportions within 1.5cm tolerances."
  },
  "04": {
    name: "Movie Recommendation System",
    badge: "Content-Based Filter",
    tagline: "Content-based filtering system using Python & Scikit-learn with cosine similarity.",
    desc: "A clean, responsive content-filtering search application. Preprocesses extensive movie datasets, generating structured TF-IDF matrices containing tags, cast listings, and plots. Employs distance calculation algorithms (Cosine Similarity) to query matrices in real time and return closely related match metrics inside an intuitive Streamlit interface dashboard.",
    tech: ["Python", "scikit-learn", "TF-IDF Vectorizer", "Cosine Similarity", "Streamlit", "Pandas", "Feature Engineering"],
    role: "Developer",
    duration: "1 Month",
    team: "Individual Project",
    highlights: "Processes 5,000+ film records in under 80ms. Features custom tag weighting adjustments to dynamically alter search recommendations."
  }
};

function initProjectModals() {
  const overlay = document.getElementById('project-modal');
  const card = overlay.querySelector('.modal-card');
  const closeBtn = document.getElementById('modal-close');
  const projectRows = document.querySelectorAll('.project-row');

  const openModal = (id) => {
    const data = projectData[id];
    if (!data) return;

    // Build the dynamic HTML
    document.getElementById('modal-project-badge').textContent = data.badge;
    document.getElementById('modal-project-name').textContent = data.name;
    document.getElementById('modal-project-tagline').textContent = data.tagline;
    document.getElementById('modal-project-desc').textContent = data.desc;
    document.getElementById('modal-project-role').textContent = data.role;
    document.getElementById('modal-project-duration').textContent = data.duration;
    document.getElementById('modal-project-team').textContent = data.team;
    document.getElementById('modal-project-highlights').textContent = data.highlights;

    // Populating Tech Stack list items
    const techList = document.getElementById('modal-project-tech');
    techList.innerHTML = '';
    data.tech.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tag tag-accent';
      span.textContent = t;
      techList.appendChild(span);
    });

    // Toggle states and freeze viewport scroll
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  // Bind clicks on rows
  projectRows.forEach(row => {
    row.addEventListener('click', () => {
      const index = row.querySelector('.project-index').textContent.trim();
      openModal(index);
    });
  });

  // Bind closing events
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
  });
}

/* ── 8. GALLERY FILTER & LIGHTBOX CONTROLLERS ── */
function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const imgRow = document.querySelector('.gallery-images');
  const vidRow = document.querySelector('.gallery-videos');
  const labels = document.querySelectorAll('.gallery-row-label');
  
  if (filterBtns.length === 0) return;
  
  const imgLabel = labels[0];
  const vidLabel = labels[1];

  // ── GALLERY VISIBILITY FILTER ──
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');

      if (filterValue === 'all') {
        if (imgRow) imgRow.style.display = '';
        if (imgLabel) imgLabel.style.display = '';
        if (vidRow) vidRow.style.display = '';
        if (vidLabel) vidLabel.style.display = '';
      } else if (filterValue === 'image') {
        if (imgRow) imgRow.style.display = '';
        if (imgLabel) imgLabel.style.display = '';
        if (vidRow) vidRow.style.display = 'none';
        if (vidLabel) vidLabel.style.display = 'none';
      } else if (filterValue === 'video') {
        if (imgRow) imgRow.style.display = 'none';
        if (imgLabel) imgLabel.style.display = 'none';
        if (vidRow) vidRow.style.display = '';
        if (vidLabel) vidLabel.style.display = '';
      }
    });
  });

  // ── GALLERY LIGHTBOX INTERACTIVITY ──
  const lightbox = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lbMedia');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbClose = document.getElementById('lbClose');
  const galleryCards = document.querySelectorAll('.gallery-card');

  if (!lightbox) return;

  const openLightbox = (card) => {
    const type = card.getAttribute('data-type');
    const title = card.getAttribute('data-title') || '';
    const desc = card.getAttribute('data-desc') || '';

    lbMedia.innerHTML = '';

    if (type === 'image') {
      const originalImg = card.querySelector('img');
      if (originalImg) {
        const img = document.createElement('img');
        img.src = originalImg.src;
        img.alt = originalImg.alt || title;
        lbMedia.appendChild(img);
      }
    } else if (type === 'video') {
      const originalVid = card.querySelector('video source');
      if (originalVid) {
        const vid = document.createElement('video');
        vid.autoplay = true;
        vid.loop = true;
        vid.controls = true;
        vid.playsInline = true;
        
        const source = document.createElement('source');
        source.src = originalVid.src;
        source.type = 'video/mp4';
        
        vid.appendChild(source);
        lbMedia.appendChild(vid);
        vid.play().catch(err => console.log('Video autoplay blocked:', err));
      }
    }

    lbTitle.textContent = title;
    lbDesc.textContent = desc;
    
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    
    const vid = lbMedia.querySelector('video');
    if (vid) {
      vid.pause();
    }
    lbMedia.innerHTML = '';
  };

  // Bind clicks on cards
  galleryCards.forEach(card => {
    card.addEventListener('click', () => openLightbox(card));
  });

  // Bind close buttons and overlays
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
}
