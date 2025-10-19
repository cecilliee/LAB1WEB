// js/form.js
(function () {
  function $(id) {
    return document.getElementById(id);
  }

  // basic validators
  const isNonEmpty = (s, min = 1) => (s ?? "").trim().length >= min;
  const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((s ?? "").trim());
  const isPhone = (s) => {
    const str = (s ?? "").trim();
    if (!str) return true; // phone is optional
    // accept +, spaces, dashes, () — must contain 9..18 digits
    const digits = str.replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 18;
  };

  function clearErrors() {
    ["name", "email", "tel", "subject", "message"].forEach((f) => {
      const el = $(f);
      if (el) el.removeAttribute("aria-invalid");
      const err = $(f + "-error");
      if (err) err.textContent = "";
    });
  }

  function showError(fieldId, message) {
    const field = $(fieldId);
    const err = $(fieldId + "-error");
    if (field) field.setAttribute("aria-invalid", "true");
    if (err) err.textContent = message;
  }

  function validateForm() {
    clearErrors();
    const name = $("name")?.value;
    const email = $("email")?.value;
    const tel = $("tel")?.value;
    const subject = $("subject")?.value;
    const message = $("message")?.value;

    const problems = [];

    if (!isNonEmpty(name, 2)) {
      showError("name", "Please enter your full name (min 2 characters).");
      problems.push("name");
    }
    if (!isEmail(email)) {
      showError("email", "Please enter a valid email address.");
      problems.push("email");
    }
    if (!isPhone(tel)) {
      showError(
        "tel",
        "Phone must have 9–18 digits (you can include +, spaces, or dashes)."
      );
      problems.push("tel");
    }
    if (!isNonEmpty(subject, 3)) {
      showError("subject", "Subject should be at least 3 characters.");
      problems.push("subject");
    }
    if (!isNonEmpty(message, 10)) {
      showError("message", "Message should be at least 10 characters.");
      problems.push("message");
    }

    if (problems.length) {
      // focus first invalid field
      $(problems[0])?.focus();
      return false;
    }
    return true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const statusEl = document.getElementById("form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault(); // no reload

      if (!validateForm()) {
        if (statusEl)
          statusEl.textContent = "⚠️ Please fix the highlighted fields.";
        return;
      }

      // collect values
      const entry = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        name: $("name").value.trim(),
        email: $("email").value.trim(),
        tel: $("tel").value.trim(),
        subject: $("subject").value.trim(),
        message: $("message").value.trim(),
      };

      // save locally
      const count = window.StorageAPI?.addEntry
        ? window.StorageAPI.addEntry(entry)
        : (function fallbackSave(e) {
            const k = "contact_entries";
            const arr = JSON.parse(localStorage.getItem(k) || "[]");
            arr.push(e);
            localStorage.setItem(k, JSON.stringify(arr));
            return arr.length;
          })(entry);

      if (statusEl) {
        statusEl.textContent = `✅ Saved locally (${count} total). You can view it after login.`;
      }
    });
  });
})();
