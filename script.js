const modal_container = document.getElementById("modal_container");
const modal_btn1 = document.getElementById("modal_btn1");
const modal_btn2 = document.getElementById("modal_btn2");

// Modal de bienvenida al cargar
window.addEventListener("load", () => {
  createModal(`
    <h3 class="modal-title">Bienvenido al proyecto de modales</h3>
    <img class="modal-img" src="https://cdn-icons-png.flaticon.com/512/148/148767.png" alt="icono modal">
    <p class="modal-description">
      Este ejemplo muestra cómo se puede crear un modal emergente completamente desde JavaScript,
      incluyendo animaciones y estilos personalizados.
    </p>
    <button class="modal-btn">¡Entendido!</button>
  `, "modal-aparecer");
});

// Modal informativo
modal_btn1.addEventListener("click", () => {
  createModal(`
    <h3>Información sobre modales</h3>
    <p>Los modales son ventanas emergentes que permiten mostrar mensajes, formularios o alertas sin abandonar la página principal.</p>
  `, "modal-desdeArriba");
});

// Modal con enlace
modal_btn2.addEventListener("click", () => {
  createModal(`
    <h3>Visita el proyecto</h3>
    <a href="https://github.com/Carr3/modal-emergente-yael" target="_blank" rel="noopener noreferrer">Ir al proyecto</a>
  `, "modal-desdeAbajo");
});

// Función generadora del modal
const createModal = (content = "sin contenido", style = "") => {
  modal_container.innerHTML = `
    <div class="modal" id="modal">
      <div class="modal-content ${style}">
        ${content}
        <button class="modal-btn-closed" id="modal_btn_closed">x</button>
      </div>
    </div>
  `;

  document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal" || e.target.id === "modal_btn_closed") {
      modal_container.innerHTML = "";
    }
  });
};
