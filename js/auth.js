// Login + auth utilities
(function () {
  const USERNAME = "Cecil";
  const PASSWORD = "Zxcv123";

  function isAuthed() {
    return sessionStorage.getItem("auth") === "true";
  }

  function requireAuth() {
    if (!isAuthed()) location.href = "login.html";
  }

  function logout() {
    sessionStorage.removeItem("auth");
    sessionStorage.removeItem("authUser");
    location.href = "login.html";
  }

  // Attach on login page if present
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const err = document.getElementById("err");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("u").value.trim();
      const p = document.getElementById("p").value;

      if (u === USERNAME && p === PASSWORD) {
        sessionStorage.setItem("auth", "true");
        sessionStorage.setItem("authUser", u);
        location.href = "admin.html";
      } else {
        const msg = "Invalid username or password.";
        alert(msg); // alert ❗
        if (err) err.textContent = msg; // inline error ❗
      }
    });
  });

  // expose for admin logout
  window.Auth = { isAuthed, requireAuth, logout };
})();
