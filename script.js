document.addEventListener('DOMContentLoaded', () => {
  const loader = document.createElement('div');
  loader.id = 'page-loader';
  loader.className = 'page-loader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `
    <div class="page-loader__card">
      <div class="page-loader__ring"></div>
      <p>Loading portfolio...</p>
    </div>
  `;

  document.body.appendChild(loader);
  document.body.classList.add('is-loading');

  const hideLoader = () => {
    document.body.classList.remove('is-loading');
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 500);
  };

  window.addEventListener('load', hideLoader, { once: true });

  if (document.readyState === 'complete') {
    hideLoader();
  }
});
