(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};

  document.querySelectorAll("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (config[key]) {
      el.textContent = config[key];
    }
  });

  document.querySelectorAll("[data-config-email]").forEach(function (el) {
    if (config.email) {
      el.setAttribute("href", "mailto:" + config.email);
      el.textContent = config.email;
    }
  });

  var draftBanner = document.getElementById("draft-banner");
  if (draftBanner && config.isDraft) {
    draftBanner.hidden = false;
  }

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  var form = document.getElementById("contact-form");

  function showError(fieldEl, errorEl, show) {
    fieldEl.classList.toggle("has-error", show);
    errorEl.hidden = !show;
  }

  function buildMessage(name, need) {
    var message =
      "Olá, Michele! Meu nome é " + name + ". " +
      "Conheci seu trabalho pelo site e gostaria de entender melhor como funciona o seu atendimento online. ";

    var detail = need
      ? "Estou buscando acompanhamento para " + need + ". "
      : "Estou buscando acompanhamento psicológico. ";

    return message + detail + "Podemos conversar?";
  }

  function isValidWhatsappNumber(value) {
    return /^\d{12,13}$/.test(value || "");
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("visitor-name");
      var needInput = document.getElementById("visitor-need");
      var name = nameInput.value.trim();
      var need = needInput.value.trim();

      var nameValid = name.length > 0;
      showError(nameInput.closest(".field"), document.getElementById("name-error"), !nameValid);

      if (!nameValid) {
        nameInput.focus();
        return;
      }

      if (!isValidWhatsappNumber(config.whatsappNumber)) {
        window.alert("O número de WhatsApp ainda não foi configurado. Tente novamente mais tarde.");
        return;
      }

      var message = buildMessage(name, need);
      var url = "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(message);

      window.open(url, "_blank", "noopener,noreferrer");
    });

    document.getElementById("visitor-name").addEventListener("input", function (event) {
      if (event.target.value.trim()) {
        showError(event.target.closest(".field"), document.getElementById("name-error"), false);
      }
    });
  }

  var floatBtn = document.getElementById("whatsapp-float");
  if (floatBtn && isValidWhatsappNumber(config.whatsappNumber)) {
    floatBtn.href = "https://wa.me/" + config.whatsappNumber;
    floatBtn.target = "_blank";
    floatBtn.rel = "noopener noreferrer";
  }
})();
