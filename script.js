// ===== ANIMATION DES BARRES DE PROGRESSION =====
const animateSkills = () => {
    document.querySelectorAll('progress').forEach(bar => {
        const finalValue = parseInt(bar.getAttribute('value'), 10);

        if (bar.getBoundingClientRect().top < window.innerHeight - 50) {
            bar.value = 0;
            let current = 0;

            const timer = setInterval(() => {
                if (current >= finalValue) {
                    clearInterval(timer);
                } else {
                    current++;
                    bar.value = current;
                }
            }, 15);
        }
    });
};

window.addEventListener('load', animateSkills);
window.addEventListener('scroll', animateSkills);

// ===== DÉFILEMENT FLUIDE POUR LA NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== VALIDATION DU FORMULAIRE DE CONTACT =====
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nom = document.getElementById('nom').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Vérifie que tous les champs sont remplis
    if (nom === '' || email === '' || message === '') {
        formStatus.textContent = '⚠️ Veuillez remplir tous les champs.';
        formStatus.style.color = 'red';
        return;
    }

    // Vérifie le format de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        formStatus.textContent = '⚠️ Email invalide.';
        formStatus.style.color = 'red';
        return;
    }

    // Message de succès
    formStatus.textContent = '✅ Message envoyé avec succès !';
    formStatus.style.color = 'green';
    form.reset();

    // Efface le message après 3 secondes
    setTimeout(() => {
        formStatus.textContent = '';
    }, 3000);
});

// ===== APPARITION DES SECTIONS AU SCROLL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});
