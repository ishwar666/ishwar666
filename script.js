const root = document.documentElement;
const themeToggle = document.querySelector('[data-theme-toggle]');
const storedTheme = localStorage.getItem('theme');

if (storedTheme) {
  root.setAttribute('data-theme', storedTheme);
}

if (themeToggle) {
  const syncThemeButtonText = () => {
    const currentTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    themeToggle.textContent = currentTheme === 'dark' ? '☀️ Light' : '🌙 Dark';
  };

  syncThemeButtonText();

  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    syncThemeButtonText();
  });
}

const translateSelect = document.querySelector('[data-translate-select]');
if (translateSelect) {
  const selectedLang = localStorage.getItem('siteLang') || 'en';
  translateSelect.value = selectedLang;

  translateSelect.addEventListener('change', (event) => {
    const lang = event.target.value;
    localStorage.setItem('siteLang', lang);

    if (lang === 'en') {
      window.location.href = window.location.pathname;
      return;
    }

    const encodedUrl = encodeURIComponent(window.location.href);
    window.open(`https://translate.google.com/translate?sl=en&tl=${lang}&u=${encodedUrl}`, '_blank', 'noopener');
  });
}

const pageIndex = [
  { title: 'Home', url: 'index.html', tags: ['hero', 'application', 'customer', 'sensor'] },
  { title: 'About', url: 'about.html', tags: ['company', 'team', 'overview'] },
  { title: 'Product', url: 'products.html', tags: ['rtd', 'thermocouple', 'transmitter'] },
  { title: 'Resources', url: 'resources.html', tags: ['datasheet', 'guide', 'documents'] },
  { title: 'Career', url: 'career.html', tags: ['jobs', 'hiring', 'opportunities'] },
  { title: 'Contact', url: 'contact.html', tags: ['inquiry', 'sales', 'support'] },
];

function renderSearchResults(query, resultRoot) {
  resultRoot.innerHTML = '';
  const text = query.trim().toLowerCase();
  const matches = pageIndex.filter((item) => {
    return item.title.toLowerCase().includes(text) || item.tags.some((tag) => tag.includes(text));
  });

  if (!text) {
    resultRoot.innerHTML = '<p class="search-help">Type page name or keyword (example: product, career, contact).</p>';
    return;
  }

  if (!matches.length) {
    resultRoot.innerHTML = '<p class="search-help">No result found. Try another keyword.</p>';
    return;
  }

  matches.forEach((item) => {
    const link = document.createElement('a');
    link.href = item.url;
    link.className = 'search-result';
    link.innerHTML = `<strong>${item.title}</strong><span>${item.tags.join(' • ')}</span>`;
    resultRoot.appendChild(link);
  });
}

function setupSearchDialog() {
  const trigger = document.querySelector('[data-search-open]');
  if (!trigger) return;

  const overlay = document.createElement('div');
  overlay.className = 'search-overlay';
  overlay.innerHTML = `
    <div class="search-dialog" role="dialog" aria-modal="true" aria-label="Site search">
      <div class="search-head">
        <h3>Search Pages</h3>
        <button class="btn-icon" data-search-close aria-label="Close search">✕</button>
      </div>
      <input class="input" data-search-input type="text" placeholder="Search for page or topic..." />
      <div class="search-results" data-search-results></div>
    </div>
  `;
  document.body.appendChild(overlay);

  const closeBtn = overlay.querySelector('[data-search-close]');
  const input = overlay.querySelector('[data-search-input]');
  const resultRoot = overlay.querySelector('[data-search-results]');

  renderSearchResults('', resultRoot);

  const openSearch = () => {
    overlay.classList.add('open');
    input.focus();
  };

  const closeSearch = () => {
    overlay.classList.remove('open');
  };

  trigger.addEventListener('click', openSearch);
  closeBtn.addEventListener('click', closeSearch);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeSearch();
  });
  input.addEventListener('input', (event) => renderSearchResults(event.target.value, resultRoot));
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSearch();
  });
}

setupSearchDialog();

const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.slider-arrow.left');
const next = document.querySelector('.slider-arrow.right');

if (slides.length && prev && next) {
  let currentIndex = 0;
  let autoPlay;

  const showSlide = (index) => {
    slides.forEach((slide) => slide.classList.remove('active'));
    slides[index].classList.add('active');
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  };

  const startAutoPlay = () => {
    autoPlay = setInterval(nextSlide, 5000);
  };

  const resetAutoPlay = () => {
    clearInterval(autoPlay);
    startAutoPlay();
  };

  next.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });

  prev.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });

  startAutoPlay();
}
