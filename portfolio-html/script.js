// Portfolio functionality
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

function initializePortfolio() {
    // Initialize all components
    initializeNavigation();
    initializeScrollEffects();
    populateSkills();
    populateEducation();
    populateInterests();
    populateAchievements();
    populateProjects();
    initializeContactForm();
    initializeMobileMenu();
}

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            scrollToSection(section);
            
            // Close mobile menu if open
            const mobileNav = document.getElementById('mobileNav');
            mobileNav.classList.remove('active');
        });
    });
}

// Scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Scroll effects
function initializeScrollEffects() {
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        // Header background on scroll
        if (window.scrollY > 0) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active navigation highlighting
        const sections = ['home', 'about', 'projects', 'contact'];
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const offsetTop = section.offsetTop;
                const offsetHeight = section.offsetHeight;
                
                if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('data-section') === sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    });
}

// Mobile menu
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const hamburgers = mobileMenuBtn.querySelectorAll('.hamburger');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileNav.classList.toggle('active');
        
        // Animate hamburger
        hamburgers.forEach((hamburger, index) => {
            if (mobileNav.classList.contains('active')) {
                if (index === 0) hamburger.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                if (index === 1) hamburger.style.opacity = '0';
                if (index === 2) hamburger.style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                hamburger.style.transform = 'none';
                hamburger.style.opacity = '1';
            }
        });
    });
}

// Populate skills
function populateSkills() {
    const frontendSkills = document.getElementById('frontendSkills');
    const backendSkills = document.getElementById('backendSkills');
    const toolsSkills = document.getElementById('toolsSkills');
    
    // Frontend skills
    portfolioData.skills.frontend.forEach(skill => {
        const tag = createSkillTag(skill);
        frontendSkills.appendChild(tag);
    });
    
    // Backend skills
    portfolioData.skills.backend.forEach(skill => {
        const tag = createSkillTag(skill);
        backendSkills.appendChild(tag);
    });
    
    // Database and tools
    [...portfolioData.skills.database, ...portfolioData.skills.tools].forEach(skill => {
        const tag = createSkillTag(skill);
        toolsSkills.appendChild(tag);
    });
}

function createSkillTag(skill) {
    const tag = document.createElement('span');
    tag.className = 'skill-tag';
    tag.textContent = skill;
    return tag;
}

// Populate education
function populateEducation() {
    const timeline = document.getElementById('educationTimeline');
    
    portfolioData.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'education-item';
        
        const yearStatus = edu.status ? `${edu.year} (${edu.status})` : edu.year;
        
        item.innerHTML = `
            <div class="education-degree">${edu.degree}</div>
            <div class="education-institution">${edu.institution}</div>
            ${edu.university ? `<div class="education-institution">${edu.university}</div>` : ''}
            <div class="education-year">${yearStatus}</div>
            <div class="education-grade">${edu.cgpa ? `CGPA: ${edu.cgpa}` : edu.percentage}</div>
        `;
        
        timeline.appendChild(item);
    });
}

// Populate interests
function populateInterests() {
    const interestsContainer = document.getElementById('interestsTags');
    
    portfolioData.interests.forEach(interest => {
        const tag = document.createElement('span');
        tag.className = 'interest-tag';
        tag.textContent = interest;
        interestsContainer.appendChild(tag);
    });
}

// Populate achievements
function populateAchievements() {
    const achievementsList = document.getElementById('achievementsList');
    
    portfolioData.achievements.forEach(achievement => {
        const item = document.createElement('li');
        item.textContent = achievement;
        achievementsList.appendChild(item);
    });
}

// Populate projects
function populateProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    portfolioData.projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.onclick = () => openProjectModal(project);
    
    const iconSvg = getProjectIcon(project.type);
    
    card.innerHTML = `
        <div class="project-header">
            <div class="project-info">
                ${iconSvg}
                <div>
                    <h3 class="project-title">${project.name}</h3>
                    <p class="project-type">${project.type}</p>
                </div>
            </div>
            <div class="project-actions">
                <button class="project-action" onclick="event.stopPropagation()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                    </svg>
                </button>
                <button class="project-action" onclick="event.stopPropagation()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15,3 21,3 21,9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                </button>
            </div>
        </div>
        
        <p class="project-description">${project.description}</p>
        
        <div class="project-technologies">
            <h4 class="project-tech-title">TECHNOLOGIES</h4>
            <div class="project-tech-tags">
                ${project.technologies.slice(0, 4).map(tech => 
                    `<span class="tech-tag">${tech}</span>`
                ).join('')}
                ${project.technologies.length > 4 ? 
                    `<span class="tech-tag more">+${project.technologies.length - 4} MORE</span>` : ''
                }
            </div>
        </div>
        
        <div class="project-footer">
            <span class="project-status">${project.status}</span>
            <button class="project-details-btn">VIEW DETAILS</button>
        </div>
    `;
    
    return card;
}

function getProjectIcon(type) {
    const icons = {
        'Full Stack Web Application': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="accent-icon">
            <ellipse cx="12" cy="5" rx="9" ry="3"/>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
        </svg>`,
        'Web Application': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="accent-icon">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>`,
        'Frontend Design': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="accent-icon">
            <polyline points="16,18 22,12 16,6"/>
            <polyline points="8,6 2,12 8,18"/>
        </svg>`,
        'Backend Application': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="accent-icon">
            <ellipse cx="12" cy="5" rx="9" ry="3"/>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
        </svg>`
    };
    
    return icons[type] || icons['Web Application'];
}

// Project modal
function openProjectModal(project) {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalType = document.getElementById('modalType');
    const modalDescription = document.getElementById('modalDescription');
    const modalTechnologies = document.getElementById('modalTechnologies');
    
    modalTitle.textContent = project.name;
    modalType.textContent = project.type;
    modalDescription.textContent = project.description;
    
    modalTechnologies.innerHTML = '';
    project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'modal-tech-tag';
        tag.textContent = tech;
        modalTechnologies.appendChild(tag);
    });
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Contact form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Simulate form submission
        console.log('Form submitted:', data);
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('projectModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScrollPolyfill = function(target) {
        const targetPosition = target.offsetTop;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = Math.abs(distance) * 0.5; // Adjust speed
        let start = null;
        
        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            
            // Easing function
            const ease = percentage * (2 - percentage);
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (progress < duration) {
                window.requestAnimationFrame(step);
            }
        }
        
        window.requestAnimationFrame(step);
    };
    
    // Override scrollToSection for older browsers
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            smoothScrollPolyfill(element);
        }
    };
}