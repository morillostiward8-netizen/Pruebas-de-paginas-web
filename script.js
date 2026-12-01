document.addEventListener("DOMContentLoaded", () => {
  
  // 1. MENÚ MÓVIL RESPONSIVO
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Cerrar menú al hacer clic en un enlace (en móvil)
  document.querySelectorAll(".nav-item").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });

  // 2. EFECTO DE MÁQUINA DE ESCRIBIR
  const roles = [
    "Desarrollador Web.",
    "Creador de Interfaces.",
    "Apasionado por JavaScript."
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingElement = document.getElementById("typing-text");

  function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800; // Pausa al terminar de escribir
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  // 3. COPIAR CORREO AL PORTAPAPELES
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const myEmail = "contacto@tunombre.com";

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(myEmail).then(() => {
      copyFeedback.classList.add("show");
      setTimeout(() => {
        copyFeedback.classList.remove("show");
      }, 2500);
    });
  });

  // 4. ANIMACIÓN DE BARRAS DE HABILIDADES AL HACER SCROLL
  const skillsSection = document.getElementById("habilidades");
  const progressBars = document.querySelectorAll(".progress-fill");
  let animated = false;

  function animateSkills() {
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight - 100 && !animated) {
      progressBars.forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
      });
      animated = true;
    }
  }
  window.addEventListener("scroll", animateSkills);
  animateSkills(); // Ejecutar por si ya está visible al cargar

  // 5. FILTRADO DE PROYECTOS
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Actualizar botón activo
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterValue === "todos" || filterValue === category) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });

  // 6. VENTANA MODAL DE PROYECTOS
  const modal = document.getElementById("project-modal");
  const closeModalBtn = document.getElementById("close-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalTech = document.getElementById("modal-tech");

  document.querySelectorAll(".open-modal").forEach(btn => {
    btn.addEventListener("click", () => {
      modalTitle.textContent = btn.getAttribute("data-title");
      modalDesc.textContent = btn.getAttribute("data-desc");
      modalTech.textContent = btn.getAttribute("data-tech");
      modal.classList.add("open");
    });
  });

  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
    }
  });

  // 7. VALIDACIÓN DEL FORMULARIO DE CONTACTO
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const charCount = document.getElementById("char-count");
  const formSuccess = document.getElementById("form-success");

  // Contador de caracteres en tiempo real
  messageInput.addEventListener("input", () => {
    charCount.textContent = messageInput.value.length;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    // Validar nombre
    const nameError = document.getElementById("name-error");
    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Por favor, ingresa un nombre válido.";
      isValid = false;
    } else {
      nameError.textContent = "";
    }

    // Validar correo
    const emailError = document.getElementById("email-error");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "Ingresa un correo electrónico válido.";
      isValid = false;
    } else {
      emailError.textContent = "";
    }

    // Validar mensaje
    const messageError = document.getElementById("message-error");
    if (messageInput.value.trim().length < 10) {
      messageError.textContent = "El mensaje debe tener al menos 10 caracteres.";
      isValid = false;
    } else {
      messageError.textContent = "";
    }

    // Si todo es correcto
    if (isValid) {
      formSuccess.style.display = "block";
      form.reset();
      charCount.textContent = "0";
      setTimeout(() => {
        formSuccess.style.display = "none";
      }, 4000);
    }
  });

});