const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const giscusScript = document.querySelector('script[src="https://giscus.app/client.js"]');
const savedTheme = localStorage.getItem('blog-theme');

if (savedTheme === 'light' || savedTheme === 'dark') {
  root.dataset.theme = savedTheme;
}

function updateThemeButton() {
  const isLight = root.dataset.theme === 'light';
  themeButton.setAttribute('aria-label', isLight ? '切换深色模式' : '切换浅色模式');
  themeButton.querySelector('span').textContent = isLight ? '☾' : '☼';
}

function updateCommentsTheme() {
  if (!giscusScript) return;
  const theme = root.dataset.theme === 'light' ? 'light' : 'dark';
  giscusScript.dataset.theme = theme;
  const frame = document.querySelector('iframe.giscus-frame');
  if (frame && frame.contentWindow) {
    frame.contentWindow.postMessage({ giscus: { setConfig: { theme } } }, 'https://giscus.app');
  }
}

updateThemeButton();
updateCommentsTheme();
if (giscusScript) {
  giscusScript.addEventListener('error', () => {
    document.querySelector('.comments-error').hidden = false;
  });
  giscusScript.addEventListener('load', () => {
    const frame = document.querySelector('iframe.giscus-frame');
    if (frame) {
      frame.addEventListener('load', updateCommentsTheme);
      updateCommentsTheme();
    }
  });
}
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('blog-theme', root.dataset.theme);
  updateThemeButton();
  updateCommentsTheme();
});

const grid = document.querySelector('.article-grid');
const search = document.querySelector('#search');

if (grid && search) {
  const filters = document.querySelectorAll('.filter');
  const cards = grid.querySelectorAll('.article-card');
  const emptyState = document.querySelector('.empty-state');
  const pagination = document.querySelector('.pagination');
  let category = '';

  function filterArticles() {
    const query = search.value.trim().toLocaleLowerCase();
    const hasFilters = category !== '' || query !== '';
    let visibleCount = 0;

    cards.forEach((card) => {
      const categories = JSON.parse(card.dataset.categories);
      const matchesCategory = category === '' || categories.includes(category);
      const matchesSearch = `${card.dataset.categories} ${card.textContent}`.toLocaleLowerCase().includes(query);
      const matchesPage = hasFilters || card.dataset.page === grid.dataset.page;
      card.hidden = !(matchesCategory && matchesSearch && matchesPage);
      if (!card.hidden) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
    if (pagination) pagination.hidden = hasFilters;
  }

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      category = filter.dataset.filter;
      filters.forEach((item) => {
        const active = item === filter;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      filterArticles();
    });
  });
  search.addEventListener('input', filterArticles);
  filterArticles();
}
