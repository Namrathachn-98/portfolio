/* ==========================================================================
   NAMRATHA U - DATA ANALYST & ENGINEERING PORTFOLIO SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTypingEffect();
  initFilterTabs();
  initThemeToggle();
  initMobileMenu();
  initActiveNavOnScroll();
  initParticleCanvas();
  initPhotoTilt();
  initContactForm();
  initModalEvents();
});

/* Typing Effect in Hero Title */
const roles = [
  'Aspiring Data Analyst',
  'Python & SQL Practitioner',
  'EDA & Visualization Enthusiast',
  'Reinforcement Learning Builder',
  'B.E. CSE Student'
];
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;

function initTypingEffect() {
  const typingElement = document.getElementById('typingText');
  if (!typingElement) return;

  const currentRole = roles[roleIdx];

  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typingElement.textContent = currentRole.substring(0, charIdx + 1);
    charIdx++;
  }

  let typeSpeed = isDeleting ? 40 : 85;

  if (!isDeleting && charIdx === currentRole.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    typeSpeed = 450;
  }

  setTimeout(initTypingEffect, typeSpeed);
}

/* Category Filter Tabs for Achievements & Certifications */
function initFilterTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const docCards = document.querySelectorAll('.doc-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      docCards.forEach((card) => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.45s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* Case Study & Achievement Modal Content */
const detailRecords = {
  ecommerce: {
    tag: 'EDA Project',
    title: 'E-Commerce Sales & Customer Analytics',
    sub: 'Python • Pandas • NumPy • Matplotlib • Seaborn',
    body: `
      <p>Comprehensive exploratory data analysis conducted on <strong>541,909 retail transaction records</strong> from the Sample Superstore dataset.</p>
      <ul>
        <li>Cleaned raw transactional records to handle formatting issues and prepare reliable analytical dimensions.</li>
        <li>Analyzed sales and profitability trends across customer segments, product categories, and geographic regions.</li>
        <li>Built clear visual narratives using Matplotlib and Seaborn to communicate key commercial drivers.</li>
      </ul>
    `,
    repoUrl: 'https://github.com/Namrathachn-98/Ecommerce-Sales-analysis'
  },
  autoscaler: {
    tag: 'Major Project',
    title: 'Cost-Aware Intelligent Auto-Scaling Using Reinforcement Learning',
    sub: 'Python • Machine Learning • Reinforcement Learning',
    body: `
      <p>Cloud infrastructure optimization project focused on balancing application performance with cloud expenditure through data-driven auto-scaling.</p>
      <ul>
        <li>Analyzed cloud workload patterns and resource utilization metrics to support dynamic scaling decisions.</li>
        <li>Applied machine learning models to improve resource efficiency and workload responsiveness.</li>
        <li>Engineered a Reinforcement Learning auto-scaling approach achieving an <strong>18% reduction in cloud infrastructure costs</strong>.</li>
      </ul>
    `,
    repoUrl: 'https://github.com/Namrathachn-98/cost-aware-cloud-autoscaler'
  },
  adherex: {
    tag: 'Aavishkar Pravah 2.0 Hackathon',
    title: 'AdhereX AI — Predictive Healthcare Platform',
    sub: '24-Hour Hackathon Sprint • 3D Digital Twin • LLM Integration',
    body: `
      <p>Rapidly prototyped during the <strong>Aavishkar Pravah 2.0 Hackathon</strong> within a 24-hour development sprint.</p>
      <ul>
        <li>Combined predictive healthcare modeling with an interactive 3D digital twin representation.</li>
        <li>Integrated Large Language Model (LLM) workflows to deliver accessible, context-aware healthcare guidance.</li>
      </ul>
    `
  },
  sih: {
    tag: 'Smart India Hackathon 2025',
    title: 'Solar Mulching Machine Concept (IoT)',
    sub: 'CleanTech & Smart Agriculture Hardware Concept',
    body: `
      <p>Designed for <strong>Smart India Hackathon 2025</strong> to address sustainable agricultural field operations.</p>
      <ul>
        <li>Conceptualized a solar-powered mulching machine architecture integrated with IoT sensors and control telemetry.</li>
      </ul>
    `
  },
  'nasscom-eda': {
    tag: 'Certification • 2026',
    title: 'Exploratory Data Analysis',
    sub: 'FutureSkills Prime • IT-ITeS SSC Nasscom',
    body: `
      <p>Earned certification in <strong>Exploratory Data Analysis</strong> from <strong>FutureSkills Prime, IT-ITeS SSC Nasscom (2026)</strong>, validating practical proficiency in data inspection, cleaning, and insight discovery.</p>
    `
  },
  'aws-ml': {
    tag: 'Gold Category • 93%',
    title: 'AWS Machine Learning',
    sub: 'FutureSkills Prime • Nasscom (2026)',
    body: `
      <p>Awarded <strong>Gold Category (93%)</strong> in <strong>AWS Machine Learning</strong> through <strong>FutureSkills Prime, Nasscom (2026)</strong>, demonstrating strong mastery of cloud-based machine learning concepts and workflows.</p>
    `
  },
  'aws-sa': {
    tag: 'Gold Category • 92%',
    title: 'AWS Solutions Architect',
    sub: 'FutureSkills Prime • Nasscom (2026)',
    body: `
      <p>Awarded <strong>Gold Category (92%)</strong> in <strong>AWS Solutions Architect</strong> through <strong>FutureSkills Prime, Nasscom (2026)</strong>, recognizing proficiency in scalable and cost-aware cloud architecture design.</p>
    `
  },
  'oracle-cert': {
    tag: 'Certification',
    title: 'Cloud Infrastructure Foundations',
    sub: 'Oracle Academy Certified',
    body: `
      <p>Earned the <strong>Oracle Academy Cloud Infrastructure Foundations</strong> certification, demonstrating core knowledge of cloud architecture, compute, storage, networking, and security fundamentals.</p>
    `
  }
};

function openProjectModal(key) {
  const item = detailRecords[key];
  if (!item) return;

  document.getElementById('modalTag').textContent = item.tag;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalSub').textContent = item.sub;
  document.getElementById('modalBody').innerHTML = item.body;

  const footer = document.getElementById('modalFooter');
  footer.innerHTML = '';

  if (item.repoUrl) {
    const repoLink = document.createElement('a');
    repoLink.href = item.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'btn btn-primary btn-sm';
    repoLink.innerHTML = '<i class="fa-brands fa-github"></i> Open GitHub Repo';
    footer.appendChild(repoLink);
  }

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn btn-secondary btn-sm';
  closeBtn.textContent = 'Close';
  closeBtn.onclick = closeModal;
  footer.appendChild(closeBtn);

  showModal();
}

function openResumeModal() {
  const printable = document.getElementById('printableResume');
  if (!printable) return;

  document.getElementById('modalTag').textContent = 'Curriculum Vitae';
  document.getElementById('modalTitle').textContent = 'Namratha U — Resume';
  document.getElementById('modalSub').textContent = 'Aspiring Data Analyst | B.E. Computer Science & Engineering';
  document.getElementById('modalBody').innerHTML = `<div class="modal-resume-preview">${printable.innerHTML}</div>`;

  const footer = document.getElementById('modalFooter');
  footer.innerHTML = `
    <button type="button" class="btn btn-primary btn-sm" onclick="printResume()">
      <i class="fa-solid fa-print"></i> Print / Save as PDF
    </button>
    <button type="button" class="btn btn-secondary btn-sm" onclick="closeModal()">Close</button>
  `;

  showModal();
}

function printResume() {
  closeModal();
  setTimeout(() => {
    window.print();
  }, 150);
}

function showModal() {
  const modal = document.getElementById('detailModal');
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.getElementById('detailModal');
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

function initModalEvents() {
  const modal = document.getElementById('detailModal');
  modal?.addEventListener('click', (e) => {
    if (e.target.id === 'detailModal') closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* Light / Dark Theme Switcher */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const icon = toggleBtn?.querySelector('i');
  const savedTheme = localStorage.getItem('namratha_portfolio_theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (icon) {
      icon.className = savedTheme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  toggleBtn?.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('namratha_portfolio_theme', newTheme);

    if (icon) {
      icon.className = newTheme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  });
}

/* Mobile Drawer Menu */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');

  hamburgerBtn?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

/* Active Nav Highlighting on Scroll */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* Interactive Photo Card 3D Tilt Effect */
function initPhotoTilt() {
  const card = document.getElementById('photoCard');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / rect.height) * 14;
    const rotateY = (x / rect.width) * 14;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  });
}

/* Canvas Particle Animation Background */
function initParticleCanvas() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2 + 1,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.5 + 0.2
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6, 182, 212, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* Contact Form -> Mailto Composer + Inline Status */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('messageSubject').value.trim();
    const message = document.getElementById('messageBody').value.trim();

    const body = `Hi Namratha,\n\n${message}\n\nFrom: ${name} (${email})`;
    const mailtoUrl = `mailto:namrathachn98@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    if (statusEl) {
      statusEl.textContent = `Opening your email client to message Namratha U (namrathachn98@gmail.com).`;
    }
  });
}
