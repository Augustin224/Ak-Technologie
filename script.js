
function createMobileMenu() {
    const navContainer = document.querySelector('.nav-container');

    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    hamburger.setAttribute('aria-label', 'Menu');
    

    navContainer.insertBefore(hamburger, navContainer.querySelector('.nav-menu'));
    

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        document.querySelector('.nav-menu').classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            document.querySelector('.nav-menu').classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
}


function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}


function navbarScroll() {
    const nav = document.querySelector('nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
       
        if (currentScroll > 100) {
            nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        

        
        lastScroll = currentScroll;
    });
}



function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
               
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
   
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    

    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
    
 
    document.querySelectorAll('.section-title, .services-intro, .experience-text').forEach(element => {
        observer.observe(element);
    });
}

function animateCounter() {
    const experienceSection = document.querySelector('.experience');
    let hasAnimated = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                

                const h2 = experienceSection.querySelector('h2');
                const targetNumber = 5;
                let currentNumber = 0;
                
                const interval = setInterval(() => {
                    if (currentNumber < targetNumber) {
                        currentNumber++;
                        h2.textContent = `${currentNumber} ans d'expériences avec le cabinet AK-TECH`;
                    } else {
                        clearInterval(interval);
                    }
                }, 80);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(experienceSection);
}


function createProjectModals() {
    const projects = [
        {
            title: "Plateforme E-commerce",
            description: "Développement d'une plateforme de vente en ligne complète avec gestion des stocks et paiements sécurisés.",
            details: "Cette solution complète comprend un système de gestion de produits, un panier d'achat intelligent, l'intégration de passerelles de paiement sécurisées (Stripe, PayPal), un système de suivi des commandes en temps réel, et un tableau de bord administrateur complet.",
            technologies: ["React", "Node.js", "MongoDB", "Stripe API", "AWS"],
            image: "data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='400' height='400' fill='%23667eea'/%3E%3C/svg%3E"
        },
        {
            title: "Application de Gestion",
            description: "Solution mobile de gestion d'entreprise avec tableau de bord analytique et notifications en temps réel.",
            details: "Application mobile native développée pour iOS et Android permettant la gestion complète des opérations d'entreprise. Inclut des tableaux de bord interactifs, des graphiques en temps réel, un système de notifications push, et une synchronisation cloud automatique.",
            technologies: ["React Native", "Firebase", "TypeScript", "Redux", "Chart.js"],
            image: "data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='400' height='400' fill='%2364b5f6'/%3E%3C/svg%3E"
        },
        {
            title: "Migration Cloud",
            description: "Migration complète d'infrastructure vers le cloud avec optimisation des performances et réduction des coûts.",
            details: "Migration stratégique de l'infrastructure on-premise vers AWS Cloud. Mise en place d'une architecture microservices, containerisation avec Docker et Kubernetes, CI/CD pipeline automatisé, et monitoring avancé avec réduction de 40% des coûts d'infrastructure.",
            technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
            image: "data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='400' height='400' fill='%234db6ac'/%3E%3C/svg%3E"
        }
    ];
    

    const modalHTML = `
        <div id="projectModal" class="modal">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <div class="modal-body">
                    <div class="modal-image-container">
                        <img src="" alt="" id="modalImage">
                    </div>
                    <div class="modal-info">
                        <h2 id="modalTitle"></h2>
                        <p id="modalDescription"></p>
                        <p id="modalDetails"></p>
                        <div class="modal-technologies">
                            <h3>Technologies utilisées :</h3>
                            <div id="modalTechList"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.modal-close');
    
  
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            openModal(projects[index]);
        });
    });
    

    function openModal(project) {
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalDescription').textContent = project.description;
        document.getElementById('modalDetails').textContent = project.details;
        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalImage').alt = project.title;

        const techList = document.getElementById('modalTechList');
        techList.innerHTML = project.technologies.map(tech => 
            `<span class="tech-badge">${tech}</span>`
        ).join('');
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
  
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}


function createContactForm() {
    const servicesSection = document.querySelector('.services');
    
    const contactHTML = `
        <section id="contact" class="contact-section">
            <div class="contact-container">
                <h2 class="section-title">Contactez-nous</h2>
                <p class="contact-intro">Vous avez un projet ? Parlons-en ensemble !</p>
                
                <form id="contactForm" class="contact-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="name">Nom complet *</label>
                            <input type="text" id="name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email *</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="phone">Téléphone</label>
                            <input type="tel" id="phone" name="phone">
                        </div>
                        <div class="form-group">
                            <label for="service">Service souhaité</label>
                            <select id="service" name="service">
                                <option value="">Sélectionnez un service</option>
                                <option value="web">Développement Web & Mobile</option>
                                <option value="security">Cybersécurité</option>
                                <option value="maintenance">Maintenance & Support</option>
                                <option value="cloud">Cloud & Infrastructure</option>
                                <option value="autre">Autre</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="message">Message *</label>
                        <textarea id="message" name="message" rows="6" required></textarea>
                    </div>
                    
                    <button type="submit" class="cta-button submit-btn">
                        Envoyer le message
                    </button>
                    
                    <div id="formMessage" class="form-message"></div>
                </form>
            </div>
        </section>
    `;
    

    const projectsSection = document.querySelector('.projects');
    projectsSection.insertAdjacentHTML('afterend', contactHTML);
    

    const form = document.getElementById('contactForm');
    form.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formMessage = document.getElementById('formMessage');
    const submitBtn = document.querySelector('.submit-btn');
    

    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours...';
    

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    emailjs.init("khzQP6Y_wDqZr9517");
    

    emailjs.send(
        "service_bgrl9bs",    
        "template_5k9mdqj",   
        {
            from_name: data.name,
            from_email: data.email,
            phone: data.phone || 'Bien réçu',
            service: data.service ||"AK-TECH",
            message: data.message,
            to_email: "augustingalilee224@gmail.com" 
        }
    )
    .then(() => {
        formMessage.className = 'form-message success';
        formMessage.textContent = '✓ Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
        

        e.target.reset();

        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer le message';
        

        setTimeout(() => {
            formMessage.className = 'form-message';
            formMessage.textContent = '';
        }, 5000);
    })
    .catch((error) => {
        console.error('Erreur EmailJS:', error);
        formMessage.className = 'form-message error';
        formMessage.textContent = '✗ Erreur lors de l\'envoi. Veuillez réessayer.';
        
 
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer le message';
    });
    
 

}

function initParallax() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        
        if (heroContent && heroImage) {
            heroContent.style.transform = `translateY(${rate * 0.3}px)`;
            heroImage.style.transform = `translateY(${rate * 0.5}px)`;
        }
    });
}


function addStatistics() {
    const experienceContainer = document.querySelector('.experience-container');
    
    const statsHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number" data-target="250">0</div>
                <div class="stat-label">Projets réalisés</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" data-target="150">0</div>
                <div class="stat-label">Clients satisfaits</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" data-target="25">0</div>
                <div class="stat-label">Experts IT</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" data-target="98">0</div>
                <div class="stat-label">% Satisfaction</div>
            </div>
        </div>
    `;
    
    experienceContainer.insertAdjacentHTML('beforeend', statsHTML);
    

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.stats-grid'));
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target + (stat.parentElement.querySelector('.stat-label').textContent.includes('%') ? '%' : '+');
            }
        };
        
        updateCounter();
    });
}


function createPageLoader() {
    const loaderHTML = `
        <div id="pageLoader" class="page-loader active">
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <p>Chargement...</p>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('afterbegin', loaderHTML);
    
   
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.getElementById('pageLoader').classList.remove('active');
            setTimeout(() => {
                document.getElementById('pageLoader').remove();
            }, 500);
        }, 1000);
    });
}

function createScrollTopButton() {
    const buttonHTML = `
        <button id="scrollTopBtn" class="scroll-top-btn" aria-label="Retour en haut">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
        </button>
    `;
    
    document.body.insertAdjacentHTML('beforeend', buttonHTML);
    
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {

    createPageLoader();
    createMobileMenu();
    initSmoothScroll();
    navbarScroll();
    animateOnScroll();
    animateCounter();
    createProjectModals();
    createContactForm();
    initParallax();
    addStatistics();
    createScrollTopButton();
    
    console.log('✓ Site web initialisé avec succès !');
});

