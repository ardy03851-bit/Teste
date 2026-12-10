/* Small, dependency-free interactions for the Piper's Hill College home page. */
(() => {
  const header = document.getElementById('site-header');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const navigation = document.getElementById('primary-navigation');
  const navGroups = Array.from(document.querySelectorAll('.nav-group'));

  const closeMenu = (restoreFocus = false) => {
    if (!header || !menuToggle) return;
    header.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open site navigation');
    if (restoreFocus) menuToggle.focus();
  };

  if (header && menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close site navigation' : 'Open site navigation');
    });

    navGroups.forEach((group) => {
      group.addEventListener('toggle', () => {
        if (!group.open) return;
        navGroups.forEach((otherGroup) => {
          if (otherGroup !== group) otherGroup.open = false;
        });
      });
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!header.contains(event.target)) {
        closeMenu();
        navGroups.forEach((group) => { group.open = false; });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const openGroup = navGroups.find((group) => group.open);
      navGroups.forEach((group) => { group.open = false; });
      if (header.classList.contains('is-open')) {
        closeMenu(true);
      } else if (openGroup) {
        const summary = openGroup.querySelector('summary');
        if (summary) summary.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 961px)').matches) closeMenu();
    });
  }

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  const searchForm = document.getElementById('site-search-form');
  const searchInput = document.getElementById('site-search-input');
  const searchStatus = document.getElementById('search-status');
  const searchResults = document.getElementById('search-results');
  const searchIndex = Array.isArray(window.PHC_SITE_INDEX) ? window.PHC_SITE_INDEX : [];

  const normalize = (value) => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en-IE')
    .trim();

  const findMatches = (query) => {
    const tokens = normalize(query).split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];

    return searchIndex
      .map((item) => {
        const title = normalize(item.title);
        const searchable = normalize(`${item.title} ${item.section} ${item.terms}`);
        if (!tokens.every((token) => searchable.includes(token))) return null;

        let score = 0;
        tokens.forEach((token) => {
          if (title === token) score += 0;
          else if (title.startsWith(token)) score += 1;
          else if (title.includes(token)) score += 2;
          else score += 4;
        });
        return { item, score };
      })
      .filter(Boolean)
      .sort((a, b) => a.score - b.score || a.item.title.localeCompare(b.item.title, 'en-IE'));
  };

  const renderSearchResults = (rawQuery) => {
    if (!searchStatus || !searchResults) return;
    const query = String(rawQuery || '').trim();
    searchResults.replaceChildren();

    if (!query) {
      searchStatus.textContent = searchIndex.length
        ? 'Search the archived school pages without sending your query anywhere.'
        : 'Site search is unavailable right now. Use the quick links above instead.';
      return;
    }

    if (!searchIndex.length) {
      searchStatus.textContent = 'Site search is unavailable right now. Use the quick links above instead.';
      return;
    }

    const matches = findMatches(query);
    if (!matches.length) {
      searchStatus.textContent = `No pages found for “${query}”. Try a broader search term.`;
      return;
    }

    const visibleMatches = matches.slice(0, 8);
    searchStatus.textContent = matches.length === 1
      ? '1 matching page.'
      : `Showing ${visibleMatches.length} of ${matches.length} matching pages.`;

    visibleMatches.forEach(({ item }) => {
      const result = document.createElement('li');
      result.className = 'search-result';

      const link = document.createElement('a');
      link.href = item.href;

      const category = document.createElement('span');
      category.className = 'search-result-category';
      category.textContent = item.section;

      const title = document.createElement('span');
      title.className = 'search-result-title';
      title.textContent = item.title;

      const arrow = document.createElement('span');
      arrow.className = 'search-result-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';

      link.append(category, title, arrow);
      result.append(link);
      searchResults.append(result);
    });
  };

  if (searchForm && searchInput) {
    searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      renderSearchResults(searchInput.value);
    });
  }
})();
