const spotlight = document.getElementById('spotlight');

document.addEventListener('mousemove', (e) => {
    spotlight.style.setProperty('--x', `${e.clientX}px`);
    spotlight.style.setProperty('--y', `${e.clientY}px`);
});


const cards = document.querySelectorAll('.glow-card');

cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--card-y', `${e.clientY - rect.top}px`);
    });
});


const titleEl = document.getElementById('scramble-title');
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&";
let scrambleInterval = null;

titleEl.addEventListener('mouseenter', () => {
    let iteration = 0;
    const originalText = titleEl.dataset.value;
    clearInterval(scrambleInterval);

    scrambleInterval = setInterval(() => {
        titleEl.innerText = originalText
            .split("")
            .map((letter, index) => {
                if (index < iteration) return originalText[index];
                return letters[Math.floor(Math.random() * letters.length)];
            })
            .join("");

        if (iteration >= originalText.length) {
            clearInterval(scrambleInterval);
        }
        iteration += 1 / 3;
    }, 30);
});


const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

revealElements.forEach((el) => observer.observe(el));


const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = 'home';
    const isAtBottom = (window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 20;

    if (isAtBottom) {
        current = 'links';
    } else {
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 220;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
    }

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
document.getElementById('current-year').textContent = new Date().getFullYear();
