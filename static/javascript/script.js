// ===== HERO CANVAS ANIMATION =====
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let particles = [];
const particleCount = 120;

for (let i = 0; i < particleCount; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 1,
        dy: (Math.random() - 0.5) * 1
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw lines between close particles
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(237,226,226,${1 - dist / 120})`;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    // Draw particles
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(237,226,226,0.7)';
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    requestAnimationFrame(animateParticles);
}
animateParticles();


// ===== SCROLL REVEAL =====
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'all 1s ease';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(50px)';
    observer.observe(section);
});


// ===== COUNTUP STATS =====
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        let count = +counter.innerText.replace(/\D/g,''); // remove "+" if exists
        const increment = Math.ceil(target / 200);

        if (count < target) {
            counter.innerText = count + increment;
            setTimeout(updateCount, 10);
        } else {
            counter.innerText = target + "+";
        }
    };

    const counterObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            updateCount();
            counterObserver.unobserve(counter);
        }
    }, { threshold: 0.5 });

    counterObserver.observe(counter);
});


// ===== MOBILE HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('active'));
});


// ===== SIMPLE TESTIMONIAL CAROUSEL =====
const carouselTrack = document.querySelector('.carousel-track');
if(carouselTrack){
    let carouselIndex = 0;
    setInterval(() => {
        carouselIndex++;
        if (carouselIndex >= carouselTrack.children.length) carouselIndex = 0;
        carouselTrack.style.transform = `translateX(${-carouselIndex * 320}px)`;
        carouselTrack.style.transition = 'transform 0.5s ease';
    }, 5000);
}

// Select everything you want to animate
const elementsToFade = document.querySelectorAll('section, .card, h1, h2, h3, p, a, img, .btn');

const autoFadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
            autoFadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

// Add fade class to all selected elements
elementsToFade.forEach(el => {
    el.classList.add('auto-fade');
    autoFadeObserver.observe(el);
});
