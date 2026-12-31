(function () {
  "use strict";

  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("form[data-lead-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector("[data-form-status]");
      var honey = form.querySelector("[name='_gotcha']");
      if (honey && honey.value) return;

      var required = form.querySelectorAll("[required]");
      for (var i = 0; i < required.length; i++) {
        if (!required[i].checkValidity()) {
          required[i].reportValidity();
          return;
        }
      }

      var btn = form.querySelector("[type='submit']");
      if (btn) btn.disabled = true;
      if (status) status.textContent = "Sending…";

      var data = new FormData(form);
      fetch(form.getAttribute("action"), {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          if (!res.ok) throw new Error("formspree");
          form.reset();
          if (status) status.textContent = "Received. Kareem replies personally — usually the same day.";
        })
        .catch(function () {
          if (status) status.textContent = "Could not send just now. Call or text (818) 402-7326, or email kjamal@rodeore.com.";
        })
        .finally(function () {
          if (btn) btn.disabled = false;
        });
    });
  });
})();
