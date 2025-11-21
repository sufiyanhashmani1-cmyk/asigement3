// Animate skill bars on page load
document.addEventListener('DOMContentLoaded', function() {
    // Animate skill progress bars
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkills = () => {
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, 100);
        });
    };

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate skills when skills section is visible
                if (entry.target.classList.contains('skills-section')) {
                    animateSkills();
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    // Add smooth scrolling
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

    // Add hover effect to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add print functionality
    const addPrintButton = () => {
        const header = document.querySelector('.header');
        const printBtn = document.createElement('button');
        printBtn.innerHTML = '🖨️ Print CV';
        printBtn.style.cssText = `
            position: absolute;
            top: 2rem;
            right: 2rem;
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 0.75rem 1.5rem;
            border-radius: 50px;
            cursor: pointer;
            font-weight: 600;
            font-size: 0.95rem;
            transition: all 0.3s ease;
            z-index: 10;
        `;
        
        printBtn.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255, 255, 255, 0.3)';
            this.style.transform = 'scale(1.05)';
        });
        
        printBtn.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.2)';
            this.style.transform = 'scale(1)';
        });
        
        printBtn.addEventListener('click', function() {
            window.print();
        });
        
        header.style.position = 'relative';
        header.appendChild(printBtn);
    };

    addPrintButton();

    // Add dynamic year to footer
    const footer = document.querySelector('.footer p');
    const currentYear = new Date().getFullYear();
    footer.textContent = `© ${currentYear} Amna Hashmani. All rights reserved.`;

    // Add typing effect to title
    const titleElement = document.querySelector('.title');
    const titleText = titleElement.textContent;
    titleElement.textContent = '';
    let charIndex = 0;

    const typeTitle = () => {
        if (charIndex < titleText.length) {
            titleElement.textContent += titleText.charAt(charIndex);
            charIndex++;
            setTimeout(typeTitle, 50);
        }
    };

    setTimeout(typeTitle, 500);

    // Add parallax effect to header
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Add click animation to award badge
    const awardBadge = document.querySelector('.award-badge');
    if (awardBadge) {
        awardBadge.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'slideInLeft 0.8s ease-out';
            }, 10);
        });
    }

    // Add interactive timeline dots
    const timelineDots = document.querySelectorAll('.timeline-dot');
    timelineDots.forEach(dot => {
        dot.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        dot.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add gradient animation to avatar
    const avatar = document.querySelector('.avatar');
    if (avatar) {
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            avatar.style.filter = `hue-rotate(${hue}deg)`;
        }, 50);
    }

    // Console message
    console.log('%c👋 Welcome to Amna Hashmani\'s CV!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
    console.log('%c🏆 Microsoft Best Female Developer 2025', 'font-size: 14px; color: #10b981;');
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});
