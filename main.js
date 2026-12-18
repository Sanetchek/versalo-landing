(function () {
  "use strict";

  window.dataLayer = window.dataLayer || [];

  var form = document.getElementById("signup-form");
  if (!form) return;

  var nameInput = document.getElementById("name");
  var emailInput = document.getElementById("email");
  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var success = document.getElementById("form-success");
  var submitBtn = form.querySelector('button[type="submit"]');

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, errorEl, message) {
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
    } else {
      errorEl.textContent = "";
      errorEl.hidden = true;
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    }
  }

  function validateName() {
    var value = nameInput.value.trim();
    if (!value) {
      setError(nameInput, nameError, "Enter your name");
      return false;
    }
    setError(nameInput, nameError, "");
    return true;
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    if (!value) {
      setError(emailInput, emailError, "Enter your email");
      return false;
    }
    if (!EMAIL_RE.test(value)) {
      setError(emailInput, emailError, "Enter a valid email");
      return false;
    }
    setError(emailInput, emailError, "");
    return true;
  }

  nameInput.addEventListener("input", function () {
    if (!nameError.hidden) validateName();
  });

  emailInput.addEventListener("input", function () {
    if (!emailError.hidden) validateEmail();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameOk = validateName();
    var emailOk = validateEmail();
    if (!nameOk || !emailOk) {
      if (!nameOk) nameInput.focus();
      else emailInput.focus();
      return;
    }

    window.dataLayer.push({ event: "generate_lead", plan: "starter" });

    success.hidden = false;
    submitBtn.disabled = true;
    nameInput.disabled = true;
    emailInput.disabled = true;
  });
})();
