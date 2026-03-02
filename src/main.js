document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const body = document.body;
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    // 1. Mouse Spotlight Effect
    window.addEventListener('mousemove', (e) => {
        root.style.setProperty('--mouse-x', `${e.clientX}px`);
        root.style.setProperty('--mouse-y', `${e.clientY}px`);
    });

    // 2. Scroll Spy (Navigation Highlighting)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // Section is active when 50% visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // 3. Smooth Scrolling for Navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Card Click Simulation (optional)
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            console.log('Project/Experience card clicked');
        });
    });

    console.log('%c A.S.Y. Portfolio %c Inspired by brittanychiang.com ', 'background: #0f172a; color: #5eead4; border-radius: 5px; padding: 5px; font-weight: bold;', 'color: #94a3b8;');
});
