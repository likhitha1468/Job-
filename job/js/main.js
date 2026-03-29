// js/main.js — Entry point
// Imports and full wiring will be added in Task 8.
// Stub: set footer year so the page is functional from Task 1.

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
