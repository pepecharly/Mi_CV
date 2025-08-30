
    // Cambio de idioma
    const langBtn = document.getElementById('lang-btn');
    let isEnglish = false;

    function changeLanguage() {
      document.querySelectorAll('[data-es]').forEach(el => {
        if (el.hasAttribute('data-es')) {
          el.textContent = isEnglish ? el.getAttribute('data-en') : el.getAttribute('data-es');
        }
      });
      
      // Actualizar placeholder de botón
      langBtn.textContent = isEnglish ? 'English' : 'Español';
      
      // Actualizar enlaces de descarga
      const cvLinks = document.querySelectorAll('.btn-secondary');
      if (cvLinks.length > 0) {
        cvLinks[0].textContent = isEnglish ? 
          cvLinks[0].textContent.replace('Descargar CV', 'Download CV') : 
          cvLinks[0].textContent.replace('Download CV', 'Descargar CV');
      }
      
      isEnglish = !isEnglish;
    }

    langBtn.addEventListener('click', changeLanguage);

    // Mostrar/Ocultar experiencia
    const toggleBtn = document.getElementById('toggle-experience');
    const hiddenItems = document.querySelectorAll('.experience-item.hidden');
    
    toggleBtn.addEventListener('click', function() {
      let allVisible = true;
      
      hiddenItems.forEach(item => {
        if (item.style.display === 'none' || item.classList.contains('hidden')) {
          allVisible = false;
        }
      });
      
      if (allVisible) {
        // Ocultar todas las experiencias adicionales
        hiddenItems.forEach(item => {
          item.style.display = 'none';
          item.classList.add('hidden');
        });
        
        // Actualizar texto del botón
        this.innerHTML = '<i class="fas fa-chevron-down"></i> <span data-es="Mostrar toda la experiencia" data-en="Show all experience">Mostrar toda la experiencia</span>';
      } else {
        // Mostrar todas las experiencias adicionales
        hiddenItems.forEach(item => {
          item.style.display = 'block';
          item.classList.remove('hidden');
        });
        
        // Actualizar texto del botón
        this.innerHTML = '<i class="fas fa-chevron-up"></i> <span data-es="Mostrar menos experiencia" data-en="Show less experience">Mostrar menos experiencia</span>';
      }
      
      // Actualizar texto del botón según idioma
      if (isEnglish) {
        this.querySelector('span').textContent = allVisible ? 
          'Show all experience' : 'Show less experience';
      } else {
        this.querySelector('span').textContent = allVisible ? 
          'Mostrar toda la experiencia' : 'Mostrar menos experiencia';
      }
    });

    // Animación al hacer scroll
    document.addEventListener('DOMContentLoaded', function() {
      const fadeElements = document.querySelectorAll('.fade-in');
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('appear');
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });
      
      fadeElements.forEach(el => {
        observer.observe(el);
      });
      
      // Inicializar elementos de experiencia
      const hiddenItems = document.querySelectorAll('.experience-item.hidden');
      hiddenItems.forEach(item => {
        item.style.display = 'none';
      });
      
      // Formulario de contacto
      const contactForm = document.getElementById('contactForm');
      const formSuccess = document.getElementById('formSuccess');
      const formError = document.getElementById('formError');
      
      if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          
          // Simular envío del formulario
          const name = document.getElementById('name').value;
          const email = document.getElementById('email').value;
          const message = document.getElementById('message').value;
          
          // Validar campos requeridos
          if (!name || !email || !message) {
            formError.style.display = 'block';
            formSuccess.style.display = 'none';
            return;
          }
          
          // Mostrar mensaje de éxito
          formSuccess.style.display = 'block';
          formError.style.display = 'none';
          
          // Limpiar formulario
          contactForm.reset();
          
          // Ocultar mensajes después de 5 segundos
          setTimeout(() => {
            formSuccess.style.display = 'none';
            formError.style.display = 'none';
          }, 5000);
        });
      }
    });
