(() => {
  const brand = document.querySelector('#navbar .navbar-brand');
  const heading = document.querySelector('#subtitle');
  if (!brand || !heading) return;
  const title = heading.dataset.typedText || heading.textContent.trim();
  if (!title) return;

  const label = document.createElement('span');
  label.className = 'reading-title';
  label.textContent = label.title = title;
  brand.after(label);
  const nav = brand.closest('nav');
  const update = () => {
    const pastTitle = heading.getBoundingClientRect().bottom <= nav.offsetHeight;
    nav.classList.toggle('reading-post', pastTitle && window.scrollY > 0);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
})();
