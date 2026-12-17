
/* AURENWEB — interactividad */

// ======================================
// 1. MENÚ ADAPTABLE
// ======================================

const menuToggle = document.getElementById("menuToggle");
const menuNavegacion = document.getElementById("menuNavegacion");

function closeMenu() {
  if (!menuToggle || !menuNavegacion) return;

  menuNavegacion.classList.remove("active");
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}

if (menuToggle && menuNavegacion) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuNavegacion.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );
    menuToggle.classList.toggle("is-open", isOpen);
  });

  menuNavegacion.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (
      !menuNavegacion.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}


// ======================================
// 2. AÑO AUTOMÁTICO
// ======================================

const yearElement = document.getElementById("anio");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ======================================
// 3. ANIMACIONES
// ======================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


// ======================================
// 4. FORMULARIO DE COTIZACIÓN
// ======================================

const numeroWhatsApp = "595984879013";

const formOverlay = document.getElementById("formOverlay");
const closeForm = document.getElementById("closeForm");
const webRequestForm = document.getElementById("webRequestForm");

const formPages = document.querySelectorAll(".form-page");
const formNext = document.getElementById("formNext");
const formBack = document.getElementById("formBack");
const formSubmit = document.getElementById("formSubmit");

const formProgress = document.getElementById("formProgress");
const formStep = document.getElementById("formStep");
const formPageCounter = document.getElementById("formPageCounter");

const serviceRequested = document.getElementById("serviceRequested");

let currentPage = 0;
let lastFocusedElement = null;

const pageNames = [
  "INFORMACIÓN DEL PROYECTO",
  "FUNCIONES Y REFERENCIAS",
  "DETALLES FINALES"
];


// ======================================
// 5. ACTUALIZAR PÁGINAS
// ======================================

function updateFormPage() {
  if (!formPages.length) return;

  formPages.forEach((page, index) => {
    const isActive = index === currentPage;

    page.classList.toggle("active", isActive);
    page.setAttribute("aria-hidden", String(!isActive));
  });

  // Barra de progreso
  if (formProgress) {
    const progress = ((currentPage + 1) / formPages.length) * 100;
    formProgress.style.width = `${progress}%`;
  }

  // Nombre de la etapa
  if (formStep) {
    formStep.textContent =
      pageNames[currentPage] || "COTIZACIÓN";
  }

  // Contador dinámico: 01 / 03
  if (formPageCounter) {
    const actual = String(currentPage + 1).padStart(2, "0");
    const total = String(formPages.length).padStart(2, "0");

    formPageCounter.textContent = `${actual} / ${total}`;
  }

  // Botones de navegación
  if (formBack) {
    formBack.hidden = currentPage === 0;
  }

  if (formNext) {
    formNext.hidden = currentPage === formPages.length - 1;
  }

  if (formSubmit) {
    formSubmit.hidden = currentPage !== formPages.length - 1;
  }
}


// ======================================
// 6. ABRIR FORMULARIO
// ======================================

function openRequestForm(servicio = "Cotización general") {
  if (!formOverlay || !webRequestForm || !formPages.length) {
    console.error("No se encontró la estructura del formulario.");
    return;
  }

  lastFocusedElement = document.activeElement;

  currentPage = 0;
  webRequestForm.reset();

  if (serviceRequested) {
    serviceRequested.value = servicio;
  }

  updateFormPage();

  formOverlay.classList.add("active");
  formOverlay.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  const firstField = document.getElementById("projectName");

  if (firstField) {
    firstField.focus();
  }
}


// ======================================
// 7. CERRAR FORMULARIO
// ======================================

function closeRequestForm() {
  if (!formOverlay) return;

  formOverlay.classList.remove("active");
  formOverlay.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  if (
    lastFocusedElement &&
    typeof lastFocusedElement.focus === "function"
  ) {
    lastFocusedElement.focus();
  }
}

if (closeForm) {
  closeForm.addEventListener("click", closeRequestForm);
}

if (formOverlay) {
  formOverlay.addEventListener("click", (event) => {
    if (event.target === formOverlay) {
      closeRequestForm();
    }
  });
}


// ======================================
// 8. TECLA ESCAPE
// ======================================

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (
    formOverlay &&
    formOverlay.classList.contains("active")
  ) {
    closeRequestForm();
  }

  closeMenu();
});


// ======================================
// 9. BOTONES DE COTIZACIÓN
// ======================================

document.querySelectorAll(".js-open-quote").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openRequestForm("Cotización general");
  });
});


// ======================================
// 10. TARJETAS DE SERVICIOS
// ======================================

document.querySelectorAll(".service-card").forEach((card) => {
  card.style.cursor = "pointer";

  // Accesibilidad para teclado
  if (!card.hasAttribute("tabindex")) {
    card.setAttribute("tabindex", "0");
  }

  card.setAttribute("role", "button");

  function selectService() {
    const titulo = card.querySelector("h3");

    const servicio = titulo
      ? titulo.textContent.trim()
      : "Servicio general";

    openRequestForm(servicio);
  }

  card.addEventListener("click", selectService);

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectService();
    }
  });
});


// ======================================
// 11. BOTÓN SIGUIENTE
// ======================================

if (formNext) {
  formNext.addEventListener("click", () => {
    const activePage = formPages[currentPage];

    if (!activePage) return;

    const requiredFields = activePage.querySelectorAll("[required]");

    for (const field of requiredFields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        field.focus();
        return;
      }
    }

    if (currentPage < formPages.length - 1) {
      currentPage++;
      updateFormPage();

      const nextField = formPages[currentPage].querySelector(
        "input:not([type='hidden']), select, textarea, button"
      );

      if (nextField) {
        nextField.focus();
      }
    }
  });
}


// ======================================
// 12. BOTÓN VOLVER
// ======================================

if (formBack) {
  formBack.addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage--;
      updateFormPage();

      const firstField = formPages[currentPage].querySelector(
        "input:not([type='hidden']), select, textarea"
      );

      if (firstField) {
        firstField.focus();
      }
    }
  });
}


// ======================================
// 13. ENVIAR SOLICITUD A WHATSAPP
// ======================================

if (webRequestForm) {
  webRequestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const datos = new FormData(webRequestForm);

    const servicio =
      datos.get("serviceRequested") || "Cotización general";

    const funciones = datos.getAll("features");

    const nombre =
      datos.get("projectName") || "No especificado";

    const tipo =
      datos.get("projectType") || "No especificado";

    const estado =
      datos.get("businessStatus") || "No especificado";

    const referencia =
      datos.get("referenceLink") || "No proporcionada";

    const descripcion =
      datos.get("projectDescription") || "No especificada";

    const tiempo =
      datos.get("projectTime") || "No definido";

    const presupuesto =
      datos.get("projectBudget") || "Prefiere conversarlo";

    const listaFunciones = funciones.length
      ? funciones.map((item) => "• " + item).join("\n")
      : "No especificadas";

    const mensaje = `
Hola AURENWEB. Quiero solicitar una cotización.

━━━━━━━━━━━━━━━━━━
SERVICIO SOLICITADO
━━━━━━━━━━━━━━━━━━

${servicio}

━━━━━━━━━━━━━━━━━━
INFORMACIÓN DEL PROYECTO
━━━━━━━━━━━━━━━━━━

Nombre: ${nombre}
Tipo de página: ${tipo}
Estado del negocio: ${estado}

━━━━━━━━━━━━━━━━━━
FUNCIONES SOLICITADAS
━━━━━━━━━━━━━━━━━━

${listaFunciones}

━━━━━━━━━━━━━━━━━━
REFERENCIA
━━━━━━━━━━━━━━━━━━

${referencia}

━━━━━━━━━━━━━━━━━━
DETALLES DEL PROYECTO
━━━━━━━━━━━━━━━━━━

${descripcion}

━━━━━━━━━━━━━━━━━━
INFORMACIÓN ADICIONAL
━━━━━━━━━━━━━━━━━━

Tiempo estimado: ${tiempo}
Presupuesto: ${presupuesto}

Quedo atento/a a su respuesta.
Gracias.
    `.trim();

    const enlace =
      `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(enlace, "_blank", "noopener,noreferrer");

    closeRequestForm();
  });
}


// ======================================
// FIN DE AURENWEB
// ======================================
