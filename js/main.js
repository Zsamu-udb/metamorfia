/* ==========================================================================
   METAMORFIA — Interacciones mínimas
   Menú móvil, preguntas frecuentes y contacto. Sin dependencias.
   ========================================================================== */

(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Cierra el menú al elegir una sección
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });

  // Cierra con Escape y devuelve el foco al botón
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
})();

/* El formulario prepara el mensaje; el envío se confirma en WhatsApp. */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var nameInput = form.querySelector('[name="name"]');
    if (!name) {
      if (nameInput) {
        nameInput.setCustomValidity("Escribe tu nombre.");
        nameInput.reportValidity();
      }
      return;
    }
    var modality = String(data.get("modality") || "");
    var message = String(data.get("message") || "").trim();
    var text = "Hola, Lina. Soy " + name + ". Quisiera información para agendar una sesión.\nModalidad: " + modality + ".";
    if (message) text += "\n\n" + message;
    var url = "https://wa.me/573203583979?text=" + encodeURIComponent(text);
    var fallback = document.getElementById("contact-fallback");
    var status = document.getElementById("contact-status");
    if (fallback) fallback.setAttribute("href", url);
    if (status) status.hidden = false;
    window.open(url, "_blank", "noopener,noreferrer");
  });
  form.addEventListener("input", function () {
    var nameInput = form.querySelector('[name="name"]');
    if (nameInput) nameInput.setCustomValidity("");
    var status = document.getElementById("contact-status");
    var fallback = document.getElementById("contact-fallback");
    if (status) status.hidden = true;
    if (fallback) fallback.removeAttribute("href");
  });
})();

/* ---------------------------------------------------------------------
   Acordeón de Preguntas frecuentes (página Proceso / FAQ).
   Cada pregunta puede abrirse de forma independiente; no se cierran
   las demás al abrir una (mejor para quien compara respuestas).
   --------------------------------------------------------------------- */
(function () {
  "use strict";

  var questions = document.querySelectorAll(".faq-item__question");
  if (!questions.length) return;

  questions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
    });
  });
})();
