// Simple localStorage helpers shared by form/admin
(function () {
  const STORAGE_KEY = "contact_entries";

  function getEntries() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveEntries(arr) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  }

  function addEntry(entry) {
    const list = getEntries();
    list.push(entry);
    saveEntries(list);
    return list.length;
  }

  // expose globally
  window.StorageAPI = { getEntries, saveEntries, addEntry };
})();
