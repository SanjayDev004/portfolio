/* ============================================================
   CONTACT FORM CONFIG — Get your free key at https://web3forms.com
   ============================================================ */

const CONTACT_CONFIG = {
  // Replace with your key from web3forms.com (sent to sanjaydev03082004@gmail.com)
  accessKey: '4c169084-19aa-4af7-b0b6-fb6bb3b7c7f8',
  subject: 'New message from portfolio — Sanjay S',
};

/* ============================================================
   DATA MODULES — Update these arrays to add new content easily
   ============================================================ */

const SKILLS = [
  {
    category: 'Languages',
    items: [
      { name: 'JavaScript (ES6+)', icon: 'devicon-javascript-plain colored', type: 'devicon' },
      { name: 'HTML5', icon: 'devicon-html5-plain colored', type: 'devicon' },
      { name: 'CSS3', icon: 'devicon-css3-plain colored', type: 'devicon' },
    ],
  },
  {
    category: 'Frameworks',
    items: [
      { name: 'Node.js', icon: 'devicon-nodejs-plain colored', type: 'devicon' },
      { name: 'Express.js', icon: 'devicon-express-original colored', type: 'devicon' },
      { name: 'React.js', icon: 'devicon-react-original colored', type: 'devicon' },
      { name: 'LangChain', icon: 'fa-solid fa-link', type: 'fa' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored', type: 'devicon' },
    ],
  },
  {
    category: 'Gen AI / Databases',
    items: [
      { name: 'LLM Integration', icon: 'fa-solid fa-brain', type: 'fa' },
      { name: 'RAG', icon: 'fa-solid fa-database', type: 'fa' },
      { name: 'MongoDB', icon: 'devicon-mongodb-plain colored', type: 'devicon' },
      { name: 'MySQL', icon: 'devicon-mysql-plain colored', type: 'devicon' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Postman', icon: 'fa-solid fa-paper-plane', type: 'fa' },
      { name: 'Git', icon: 'devicon-git-plain colored', type: 'devicon' },
      { name: 'GitHub', icon: 'devicon-github-original', type: 'devicon' },
      { name: 'VS Code', icon: 'devicon-vscode-plain colored', type: 'devicon' },
    ],
  },
];

const INTERNSHIPS = [
  {
    role: 'Developer Trainee',
    company: 'Sharpened Mind Tech & Solutions',
    period: 'Jan 2026 – Mar 2026',
    description: 'Developed and deployed a full-stack MERN application; applied industry-level debugging and Git workflows.',
  },
  {
    role: 'MERN Stack Developer Trainee',
    company: 'Abservetech Private Limited',
    period: 'May 2025 – Jun 2025',
    description: 'Engineered RESTful APIs, optimized MongoDB schemas, and tested APIs using Postman.',
  },
];

const EDUCATION = [
  {
    degree: 'MCA',
    institution: 'Madurai Kamaraj University',
    period: '2024 – 2026',
    score: 'CGPA: 6.9 / 10',
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Madurai Kamaraj University College',
    period: '2021 – 2024',
    score: 'CGPA: 6.7 / 10',
  },
];

const PROJECTS = [
  {
    title: 'AI Interview Coach',
    tech: ['MERN', 'LangChain.js', 'Gemini', 'MongoDB Atlas'],
    description: 'Full-stack AI mock interview platform using RAG for resume-based practice, featuring semantic retrieval and automated evaluation.',
    icon: 'fa-solid fa-user-tie',
    repo: 'https://github.com/SanjayDev004/AI-Interview-Coach',
  },
  {
    title: 'LLM-Powered Knowledge Reinforcement System',
    tech: ['Node.js', 'React.js', 'Python', 'Ollama (Qwen 2.5)'],
    description: 'AI app extracting concepts from videos/PDFs using a locally hosted LLM and the SuperMemo SM-2 spaced repetition algorithm.',
    icon: 'fa-solid fa-graduation-cap',
    repo: 'https://github.com/SanjayDev004/LLM-knowledge-reinforcement-system',
  },
  {
    title: 'Virtual-Mart Full-Stack E-Commerce Platform',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JWT'],
    description: 'RBAC-secured platform with JWT auth, real-time admin dashboard, and 100/100 Lighthouse score.',
    icon: 'fa-solid fa-cart-shopping',
    repo: 'https://github.com/SanjayDev004/Virtual-Mart',
  },
];

const CERTIFICATIONS = [
  {
    title: 'MERN Stack Course',
    issuer: 'Udemy',
    year: '2026',
  },
  {
    title: 'Node.js, Express.js & MongoDB',
    issuer: 'Scaler',
    year: '',
  },
  {
    title: 'Senior Grade Typewriting – English',
    issuer: 'Government of Tamil Nadu',
    year: '',
  },
];

/* ============================================================
   RENDER FUNCTIONS
   ============================================================ */

function renderSkillIcon(item) {
  if (item.type === 'devicon') {
    return `<i class="${item.icon} text-2xl"></i>`;
  }
  return `<i class="${item.icon} text-xl text-accent"></i>`;
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  container.innerHTML = SKILLS.map((group) => `
    <div class="skill-card reveal bg-slate-50 rounded-2xl p-6 border border-slate-100 transition-all duration-300">
      <h3 class="font-display font-semibold text-slate-900 mb-5 text-lg">${group.category}</h3>
      <ul class="space-y-4">
        ${group.items.map((item) => `
          <li class="flex items-center gap-3 text-slate-600">
            <span class="flex-shrink-0 w-8 flex items-center justify-center">${renderSkillIcon(item)}</span>
            <span class="text-sm font-medium">${item.name}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');
}

function renderInternships() {
  const container = document.getElementById('internships-list');
  container.innerHTML = INTERNSHIPS.map((job, index) => `
    <div class="reveal relative pl-8 sm:pl-10 ${index < INTERNSHIPS.length - 1 ? 'pb-2' : ''}">
      <span class="timeline-dot absolute left-0 top-1.5 w-4 h-4 rounded-full bg-accent"></span>
      ${index < INTERNSHIPS.length - 1 ? '<span class="absolute left-[7px] top-6 bottom-0 w-0.5 bg-slate-200"></span>' : ''}
      <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div class="flex flex-wrap items-start justify-between gap-2 mb-2">
          <h3 class="font-display font-semibold text-lg text-slate-900">${job.role}</h3>
          <span class="text-xs sm:text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap">${job.period}</span>
        </div>
        <p class="text-sm font-medium text-slate-500 mb-3">${job.company}</p>
        <p class="text-slate-600 leading-relaxed text-sm sm:text-base">${job.description}</p>
      </div>
    </div>
  `).join('');
}

function renderEducation() {
  const container = document.getElementById('education-list');
  container.innerHTML = EDUCATION.map((edu, index) => `
    <div class="reveal relative pl-8 sm:pl-10 ${index < EDUCATION.length - 1 ? 'pb-2' : ''}">
      <span class="timeline-dot absolute left-0 top-1.5 w-4 h-4 rounded-full gradient-bg"></span>
      ${index < EDUCATION.length - 1 ? '<span class="absolute left-[7px] top-6 bottom-0 w-0.5 bg-slate-200"></span>' : ''}
      <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div class="flex flex-wrap items-start justify-between gap-2 mb-2">
          <h3 class="font-display font-semibold text-lg text-slate-900">${edu.degree}</h3>
          <span class="text-xs sm:text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap">${edu.period}</span>
        </div>
        <p class="text-sm font-medium text-slate-500 mb-3">${edu.institution}</p>
        <p class="text-slate-600 leading-relaxed text-sm sm:text-base">${edu.score}</p>
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById('projects-grid');
  container.innerHTML = PROJECTS.map((project) => `
    <a href="${project.repo}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} on GitHub"
      class="project-card reveal group relative flex flex-col bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-100 transition-all duration-300 hover:border-accent/30">
      <span class="absolute top-5 right-5 flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-400 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:text-accent transition-all duration-300">
        <i class="fa-brands fa-github text-base"></i>
      </span>
      <div class="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent mb-5">
        <i class="${project.icon} text-xl"></i>
      </div>
      <h3 class="font-display font-semibold text-lg text-slate-900 mb-3 pr-8">${project.title}</h3>
      <p class="text-slate-600 text-sm leading-relaxed mb-5 flex-grow">${project.description}</p>
      <div class="flex flex-wrap gap-2 mt-auto mb-4">
        ${project.tech.map((t) => `
          <span class="text-xs font-medium px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600">${t}</span>
        `).join('')}
      </div>
      <span class="inline-flex items-center gap-1.5 text-sm font-medium gradient-text">
        View on GitHub
        <i class="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1"></i>
      </span>
    </a>
  `).join('');
}

function renderCertifications() {
  const container = document.getElementById('certifications-list');
  container.innerHTML = CERTIFICATIONS.map((cert) => `
    <div class="reveal flex items-start gap-4 bg-white rounded-2xl p-6 border border-slate-100 hover:border-accent/30 hover:shadow-md transition-all duration-300">
      <span class="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10 text-accent">
        <i class="fa-solid fa-certificate"></i>
      </span>
      <div>
        <h3 class="font-semibold text-slate-900 text-sm sm:text-base leading-snug">${cert.title}</h3>
        <p class="text-sm text-slate-500 mt-1">${cert.issuer}${cert.year ? ` · ${cert.year}` : ''}</p>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   INTERACTIVITY
   ============================================================ */

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function closeMenu() {
    menu.classList.remove('open');
    menu.classList.add('closed');
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    menu.classList.remove('closed');
    menu.classList.add('open');
    iconOpen.classList.add('hidden');
    iconClose.classList.remove('hidden');
    toggle.setAttribute('aria-expanded', 'true');
  }

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => observer.observe(el));
}

function initNavbarScroll() {
  const navbar = document.getElementById('navbar-inner');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('navbar-glass-scrolled');
    } else {
      navbar.classList.remove('navbar-glass-scrolled');
    }
  });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('hidden-btn');
    } else {
      btn.classList.add('hidden-btn');
    }
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove('active', 'text-accent');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active', 'text-accent');
      }
    });
  });
}

function setFormStatus(message, type) {
  const status = document.getElementById('form-status');
  status.textContent = message;
  status.classList.remove('hidden', 'text-green-700', 'bg-green-50', 'text-red-700', 'bg-red-50');
  if (type === 'success') {
    status.classList.add('text-green-700', 'bg-green-50');
  } else {
    status.classList.add('text-red-700', 'bg-red-50');
  }
}

function setFormLoading(isLoading) {
  const btn = document.getElementById('submit-btn');
  const text = document.getElementById('submit-text');
  const loading = document.getElementById('submit-loading');
  btn.disabled = isLoading;
  text.classList.toggle('hidden', isLoading);
  loading.classList.toggle('hidden', !isLoading);
}

async function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById('form-status');
  status.classList.add('hidden');

  if (CONTACT_CONFIG.accessKey === 'YOUR_ACCESS_KEY_HERE') {
    setFormStatus('Form not configured yet. Add your Web3Forms access key in CONTACT_CONFIG (script.js).', 'error');
    return;
  }

  setFormLoading(true);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: CONTACT_CONFIG.accessKey,
        subject: CONTACT_CONFIG.subject,
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim(),
      }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      setFormStatus(`Thank you! Your message was sent. I'll get back to you soon.`, 'success');
      form.reset();
    } else {
      setFormStatus(data.message || 'Something went wrong. Please try again or email me directly.', 'error');
    }
  } catch {
    setFormStatus('Network error. Please check your connection or email me directly.', 'error');
  } finally {
    setFormLoading(false);
  }
}

function initContactForm() {
  document.getElementById('contact-form').addEventListener('submit', handleFormSubmit);
}

/* ============================================================
   INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderInternships();
  renderEducation();
  renderProjects();
  renderCertifications();
  initMobileMenu();
  initScrollReveal();
  initNavbarScroll();
  initBackToTop();
  initActiveNav();
  initContactForm();

  // Re-observe dynamically rendered reveal elements
  setTimeout(initScrollReveal, 50);
});
