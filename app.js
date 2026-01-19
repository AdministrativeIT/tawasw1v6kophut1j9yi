document.addEventListener('DOMContentLoaded', () => {
  loadMenu();
});

function loadMenu() {
  const menu = document.getElementById('menu');
  if (!menu) return;

  fetch('menu.html')
    .then(res => res.text())
    .then(html => {
      menu.innerHTML = html;
      bindMenu();
      setActiveMenu();
    });
}

function bindMenu() {
  document.querySelectorAll('.menu-parent').forEach(parent => {
    parent.addEventListener('click', () => {
      parent.classList.toggle('open');
      parent.nextElementSibling.classList.toggle('open');
    });
  });
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
}

function setActiveMenu() {
  const page = location.pathname.split('/').pop();
  document.querySelectorAll('.side-nav a').forEach(a => {
    if (a.getAttribute('href') === page) {
      a.classList.add('active');
    }
  });
}
