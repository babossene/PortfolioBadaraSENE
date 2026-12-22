// Sélection des éléments de navigation et des faces du cube 3D
const navs = document.querySelectorAll('.nav-list li');
const cube = document.querySelector('.box');
const sections = document.querySelectorAll('.section');

// Sélection des onglets de la section Parcours (Resume)
const resumeLists = document.querySelectorAll('.resume-list');
const resumeBoxs = document.querySelectorAll('.resume-box');

// Sélection des onglets de la section Portfolio
const portfolioLists = document.querySelectorAll('.portfolio-list');
const portfolioBoxs = document.querySelectorAll('.portfolio-box');

// Gestion du clic sur la navbar fixe et rotation 3D du cube
navs.forEach((nav, idx) => {
    nav.addEventListener('click', () => {
        const activeNav = document.querySelector('.nav-list li.active');
        if (activeNav) activeNav.classList.remove('active');
        nav.classList.add('active');

        cube.style.transform = `rotateY(${idx * -90}deg)`;

        const activeSection = document.querySelector('.section.active');
        if (activeSection) activeSection.classList.remove('active');
        sections[idx].classList.add('active');

        // Réinitialisation du scroll en haut de la section affichée (utile sur mobile)
        sections[idx].scrollTop = 0;

        // Gestion du délai de visibilité de la section Contact
        const arrSecs = Array.from(sections).slice(1, -1);
        arrSecs.forEach((sec) => {
            if (sec.classList.contains('active')) {
                sections[4].classList.add('action-contact');
            }
        });
        if (sections[0].classList.contains('active')) {
            sections[4].classList.remove('action-contact');
        }
    });
});

// Changement d'onglet dans la section Parcours (Expérience / Compétences / Formation)
resumeLists.forEach((list, idx) => {
    list.addEventListener('click', () => {
        const activeList = document.querySelector('.resume-list.active');
        const activeBox = document.querySelector('.resume-box.active');
        if (activeList) activeList.classList.remove('active');
        if (activeBox) activeBox.classList.remove('active');

        list.classList.add('active');
        resumeBoxs[idx].classList.add('active');
        resumeBoxs[idx].scrollTop = 0;
    });
});

// Changement d'onglet dans la section Portfolio (My Work / My service)
portfolioLists.forEach((list, idx) => {
    list.addEventListener('click', () => {
        const activeList = document.querySelector('.portfolio-list.active');
        const activeBox = document.querySelector('.portfolio-box.active');
        if (activeList) activeList.classList.remove('active');
        if (activeBox) activeBox.classList.remove('active');

        list.classList.add('active');
        portfolioBoxs[idx].classList.add('active');
        portfolioBoxs[idx].scrollTop = 0;
    });
});

// Redirection des flèches de la section My Services vers la section Contact
const serviceContactLinks = document.querySelectorAll('.service-contact-link');
serviceContactLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        if (navs[4]) navs[4].click();
    });
});

// Masquage de la section Contact après l'animation initiale d'entrée du cube
setTimeout(() => {
    sections[4].classList.remove('active');
}, 1500);
