// Admin page: protect, render table, controls
(function () {
  function escapeHTML(str) {
    return String(str).replace(
      /[&<>"']/g,
      (s) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[s])
    );
  }

  function renderTable(entries) {
    const tbody = document.querySelector("#entries tbody");
    const total = document.getElementById("total");
    tbody.innerHTML = "";

    if (total) total.textContent = entries.length.toString();

    if (!entries.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="6">No entries yet.</td>`;
      tbody.appendChild(tr);
      return;
    }

    for (const e of entries) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHTML(new Date(e.createdAt).toLocaleString())}</td>
        <td>${escapeHTML(e.name)}</td>
        <td>${escapeHTML(e.email)}</td>
        <td>${escapeHTML(e.tel)}</td>
        <td>${escapeHTML(e.subject)}</td>
        <td>${escapeHTML(e.message)}</td>
      `;
      tbody.appendChild(tr);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    // gate
    if (window.Auth && Auth.requireAuth) Auth.requireAuth();

    // render
    renderTable(StorageAPI.getEntries());

    // buttons
    const logoutBtn = document.getElementById("logoutBtn");
    const clearBtn = document.getElementById("clearBtn");

    logoutBtn?.addEventListener("click", () => Auth.logout());

    clearBtn?.addEventListener("click", () => {
      if (confirm("Delete ALL saved entries?")) {
        StorageAPI.saveEntries([]);
        renderTable(StorageAPI.getEntries());
      }
    });
  });
})();
