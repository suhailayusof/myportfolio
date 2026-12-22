// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();
// Theme toggle with prefers-color-scheme support
const toggle = document.getElementById('themeToggle');
const stored = localStorage.getItem('theme');
if (stored) document.documentElement.dataset.theme = stored;
toggle.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = current;
  localStorage.setItem('theme', current);
});
// Optional: switch variables for light theme
const observer = new MutationObserver(() => {
  const light = document.documentElement.dataset.theme === 'light';
  const r = document.documentElement.style;
  if (light) {
    r.setProperty('--bg', '#ffffff');
    r.setProperty('--text', '#0b0c10');
    r.setProperty('--muted', '#475569');
    r.setProperty('--card', '#f8fafc');
    r.setProperty('--accent', '#2563eb');
    r.setProperty('--border', '#e5e7eb');
  } else {
    r.setProperty('--bg', '#0b0c10');
    r.setProperty('--text', '#e5e7eb');
    r.setProperty('--muted', '#9aa0a6');
    r.setProperty('--card', '#111318');
    r.setProperty('--accent', '#60a5fa');
    r.setProperty('--border', '#1f2430');
  }
});
observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });