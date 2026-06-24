// Shared utilities across all pages

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '<i class="bi bi-star-fill text-warning"></i>';
  if (half) stars += '<i class="bi bi-star-half text-warning"></i>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '<i class="bi bi-star text-warning"></i>';
  return stars;
}

function showToast(msg, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = 'position:fixed;top:80px;right:20px;z-index:9999;';
    document.body.appendChild(container);
  }
  const id = 'toast_' + Date.now();
  const colors = { success: '#2f9e44', warning: '#f08c00', error: '#e03131' };
  container.innerHTML += `
    <div id="${id}" style="
      background:${colors[type] || colors.success};
      color:#fff;padding:12px 20px;border-radius:10px;
      margin-bottom:10px;font-size:14px;font-weight:500;
      box-shadow:0 4px 15px rgba(0,0,0,0.2);
      animation: slideIn 0.3s ease;
      max-width: 300px;
    ">
      ${msg}
    </div>`;
  setTimeout(() => { const el = document.getElementById(id); if (el) el.remove(); }, 3000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (nav) {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
});
