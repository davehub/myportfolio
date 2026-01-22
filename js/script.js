   // Menu mobile
   const mobileMenuBtn = document.getElementById('mobile-menu-btn');
   const mobileMenu = document.getElementById('mobile-menu');
   
   mobileMenuBtn.addEventListener('click', () => {
       mobileMenu.classList.toggle('hidden');
   });
   
   // Fermer le menu mobile en cliquant sur un lien
   const mobileLinks = document.querySelectorAll('#mobile-menu a');
   mobileLinks.forEach(link => {
       link.addEventListener('click', () => {
           mobileMenu.classList.add('hidden');
       });
   });
   
   // Animation des barres de compétences au défilement
   const skillBars = document.querySelectorAll('.skill-progress');
   
   const animateSkillBars = () => {
       skillBars.forEach(bar => {
           const rect = bar.getBoundingClientRect();
           if (rect.top < window.innerHeight - 100) {
               const width = bar.getAttribute('data-width');
               bar.style.width = width + '%';
           }
       });
   };
   
   // Animation au chargement initial
   window.addEventListener('load', animateSkillBars);
   
   // Animation au défilement
   window.addEventListener('scroll', animateSkillBars);
   
   // Bouton retour en haut
   const backToTopBtn = document.getElementById('back-to-top');
   
   window.addEventListener('scroll', () => {
       if (window.pageYOffset > 300) {
           backToTopBtn.classList.remove('hidden');
       } else {
           backToTopBtn.classList.add('hidden');
       }
   });
   
   backToTopBtn.addEventListener('click', () => {
       window.scrollTo({ top: 0, behavior: 'smooth' });
   });
   
   // Animation d'apparition des éléments au défilement
   const observerOptions = {
       threshold: 0.1,
       rootMargin: '0px 0px -100px 0px'
   };
   
   const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
           if (entry.isIntersecting) {
               entry.target.classList.add('slide-left', 'slide-right');
           }
       });
   }, observerOptions);
   
   // Observer les éléments à animer
   document.querySelectorAll('.slide-left, .slide-right').forEach(el => {
       observer.observe(el);
   });
   
   // Formulaire de contact (simulation)
   const contactForm = document.getElementById('contact-form');
   contactForm.addEventListener('submit', (e) => {
       e.preventDefault();
       
       // Simulation d'envoi de formulaire
       const submitBtn = contactForm.querySelector('button[type="submit"]');
       const originalText = submitBtn.textContent;
       
       submitBtn.textContent = 'Envoi en cours...';
       submitBtn.disabled = true;
       
       setTimeout(() => {
           alert('Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.');
           contactForm.reset();
           submitBtn.textContent = originalText;
           submitBtn.disabled = false;
       }, 1500);
   });
   
   // Navigation fluide
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
       anchor.addEventListener('click', function(e) {
           e.preventDefault();
           
           const targetId = this.getAttribute('href');
           if (targetId === '#') return;
           
           const targetElement = document.querySelector(targetId);
           if (targetElement) {
               window.scrollTo({
                   top: targetElement.offsetTop - 80,
                   behavior: 'smooth'
               });
           }
       });
   });
   
   // Ajout d'animations aléatoires aux formes flottantes
   document.querySelectorAll('.floating-shape').forEach(shape => {
       const randomDelay = Math.random() * 5;
       const randomDuration = 6 + Math.random() * 4;
       shape.style.animationDelay = `${randomDelay}s`;
       shape.style.animationDuration = `${randomDuration}s`;
   });