document.addEventListener('DOMContentLoaded', () => {
    // Inicializa los iconos Lucide
    lucide.createIcons();

    // --- Tema Oscuro/Claro ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const userTheme = localStorage.getItem('theme');

    function setTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            if (themeIcon) themeIcon.setAttribute('data-lucide', 'moon');
        } else {
            document.documentElement.classList.remove('dark');
            if (themeIcon) themeIcon.setAttribute('data-lucide', 'sun');
        }
        lucide.createIcons();
        localStorage.setItem('theme', theme);
    }

    if (themeToggle) {
        setTheme(userTheme || (prefersDark ? 'dark' : 'light'));
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.classList.contains('dark');
            setTheme(isDark ? 'light' : 'dark');
        });
    }

    // --- Menú móvil ---
    const menuBtn = document.getElementById('menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const menuIcon = menuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                menuIcon.setAttribute('data-lucide', 'menu');
            } else {
                menuIcon.setAttribute('data-lucide', 'x');
            }
            lucide.createIcons();
        });

        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const menuIcon = menuBtn.querySelector('i');
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // --- Modal de Proyecto ---
    const modal = document.getElementById('project-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            setTimeout(() => modal.classList.add('hidden'), 300);
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModalBtn.click();
        });
    }

    // --- Proyectos dinámicos ---
    const projects = [
        {
            title: "Sistema de Gestión de Seguridad",
            tags: ["React", "Node.js", "MongoDB", "Ciberseguridad"],
            problem: "Necesidad de un sistema centralizado para gestionar políticas de seguridad y monitorear vulnerabilidades en tiempo real.",
            solution: "Desarrollé una plataforma web full-stack que permite a los administradores definir políticas de seguridad, realizar auditorías automatizadas y generar reportes detallados.",
            result: "Reducción del 40% en incidentes de seguridad y mejora del 60% en el tiempo de respuesta ante vulnerabilidades.",
            role: "Desarrollador Full Stack & Especialista en Ciberseguridad",
            tech: "React, Node.js, Express, MongoDB, JWT, Docker",
            links: [
                { url: "#", label: "Demo", icon: "external-link" },
                { url: "#", label: "GitHub", icon: "github" }
            ],
            image: null
        },
        {
            title: "Aplicación de Análisis de Datos",
            tags: ["Python", "Pandas", "React", "D3.js"],
            problem: "Falta de herramientas accesibles para que equipos no técnicos puedan analizar y visualizar datos complejos.",
            solution: "Creé una aplicación web interactiva que transforma datos brutos en visualizaciones comprensibles, con paneles personalizables y exportación de reportes.",
            result: "Los equipos de negocio pueden ahora realizar análisis complejos sin depender del departamento de TI, reduciendo tiempos de espera en un 75%.",
            role: "Desarrollador Frontend & Analista de Datos",
            tech: "Python, Pandas, React, D3.js, FastAPI",
            links: [
                { url: "#", label: "Demo", icon: "external-link" },
                { url: "#", label: "GitHub", icon: "github" }
            ],
            image: null
        },
        {
            title: "Plataforma E-learning",
            tags: ["Vue.js", "Firebase", "Tailwind CSS"],
            problem: "Necesidad de una plataforma de aprendizaje en línea escalable y accesible para instituciones educativas.",
            solution: "Diseñé y desarrollé una plataforma completa de e-learning con gestión de cursos, evaluaciones automáticas y seguimiento del progreso de estudiantes.",
            result: "Implementada en 3 instituciones, beneficiando a más de 500 estudiantes con una tasa de satisfacción del 94%.",
            role: "Desarrollador Full Stack & Diseñador UX/UI",
            tech: "Vue.js, Firebase, Tailwind CSS, Vuex",
            links: [
                { url: "#", label: "Demo", icon: "external-link" },
                { url: "#", label: "Caso de Estudio", icon: "file-text" }
            ],
            image: null
        }
    ];

    function renderProjects() {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;
        grid.innerHTML = '';
        projects.forEach((p, idx) => {
            const card = document.createElement('div');
            card.className = "bg-white/50 dark:bg-p-slate-dark/50 border border-p-gold/30 rounded-xl shadow-md p-6 flex flex-col hover:shadow-xl transition-all duration-300 cursor-pointer fade-in";
            card.innerHTML = `
                <h3 class="text-2xl font-bold mb-2 text-p-gold">${p.title}</h3>
                <div class="flex flex-wrap gap-2 mb-4">
                    ${p.tags.map(tag => `<span class="px-2 py-1 bg-p-gold/10 text-p-gold rounded text-xs font-semibold">${tag}</span>`).join('')}
                </div>
                <p class="text-p-slate-dark/80 dark:text-p-dark-text/80 mb-4 flex-grow">${p.problem}</p>
                <button class="mt-auto text-p-gold font-semibold hover:underline flex items-center">
                    Ver Detalles <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
                </button>
            `;
            card.addEventListener('click', () => openProjectModal(idx));
            grid.appendChild(card);
        });
        lucide.createIcons();
    }
    renderProjects();

    function openProjectModal(idx) {
        const p = projects[idx];
        const modalTitle = document.getElementById('modal-title');
        if (!modalTitle) return;

        modalTitle.textContent = p.title;
        document.getElementById('modal-tags').innerHTML = p.tags.map(tag => `<span class="px-2 py-1 bg-p-gold/10 text-p-gold rounded text-xs font-semibold">${tag}</span>`).join('');
        document.getElementById('modal-problem').textContent = p.problem;
        document.getElementById('modal-solution').textContent = p.solution;
        document.getElementById('modal-result').textContent = p.result;
        document.getElementById('modal-role').textContent = p.role;
        document.getElementById('modal-tech').textContent = p.tech;
        document.getElementById('modal-links').innerHTML = (p.links || []).map(link =>
            `<a href="${link.url}" target="_blank" class="inline-flex items-center text-p-gold hover:opacity-80 transition-opacity duration-300 border border-p-gold/50 rounded-lg px-4 py-2">
                <i data-lucide="${link.icon}" class="w-4 h-4 mr-2" stroke="currentColor"></i> ${link.label}
            </a>`
        ).join('');
        document.getElementById('modal-image-placeholder').innerHTML = p.image
            ? `<img src="${p.image}" alt="Imagen del proyecto" class="rounded-lg max-h-48 mx-auto">`
            : '<div class="w-full h-48 bg-gradient-to-br from-p-gold/10 to-p-gold/5 rounded-lg flex items-center justify-center text-p-gold">Imagen del Proyecto</div>';
        
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('show'), 10);
        lucide.createIcons();
    }

    // --- Formulario de contacto (solo frontend) ---
    const contactForm = document.getElementById('contact-form');
    const formMsg = document.getElementById('form-message');
    if (contactForm && formMsg) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            formMsg.textContent = "¡Gracias por tu mensaje! Pronto me pondré en contacto.";
            formMsg.className = "mt-4 text-center font-semibold text-p-gold";
            formMsg.classList.remove('hidden');
            contactForm.reset();
            setTimeout(() => formMsg.classList.add('hidden'), 5000);
        });
    }

    // --- Scroll suave para enlaces internos ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Efecto de aparición al hacer scroll ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('#about, #projects, #contact');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // --- Cambiar estilo del header al hacer scroll ---
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('shadow-lg');
            } else {
                header.classList.remove('shadow-lg');
            }
        }
    });
});