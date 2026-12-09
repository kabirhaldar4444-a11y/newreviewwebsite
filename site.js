(function () {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const main = $('#main');
  const dialog = $('#search-dialog');
  const reviewDialog = $('#review-dialog');
  const projectById = Object.fromEntries(portfolioProjects.map(p => [p.id, p]));
  const companyById = Object.fromEntries(companies.map(c => [c.id, c]));
  const storyById = Object.fromEntries(stories.map(s => [s.id, s]));

  const icons = {
    bookmark: '<path d="M6 4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16l-6-4-6 4z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
    pin: '<path d="M19.5 10c0 5.1-7.5 11-7.5 11s-7.5-5.9-7.5-11a7.5 7.5 0 0 1 15 0z"/><circle cx="12" cy="10" r="2.3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    building: '<path d="M4 21h16M6 21V4l12-1v18M9 8h1m3 0h1M9 12h1m3 0h1M9 16h1m3 0h1"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>'
  };

  function icon(name) {
    return `<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  }
  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function formatDate(value) {
    return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value + 'T12:00:00Z'));
  }
  function dateTag(value) { return `<time datetime="${value}">${formatDate(value)}</time>`; }

  // ---------------- Reading List State ----------------
  const storageKey = 'brickscore-reading-list-v1';
  function loadSaved() {
    try {
      const items = JSON.parse(localStorage.getItem(storageKey));
      return Array.isArray(items)
        ? items.filter(key => typeof key === 'string' && (key.startsWith('project/') ? projectById[key.slice(8)] : key.startsWith('story/') && storyById[key.slice(6)]))
        : [];
    } catch { return []; }
  }

  let saved = loadSaved();
  let homeSector = 'Spotlight Picks';
  let companyRegion = 'All regions';
  let newsType = 'All updates';
  let registerRegion = 'All regions';
  let registerCompany = 'All companies';
  let registerSector = 'All sectors';
  let registerPhase = 'All statuses';
  let registerQuery = '';
  let companyPortfolioPhase = 'all';
  let toastTimer;

  function announce(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function updateSavedNav() {
    const savedNav = $('.saved-nav');
    if (savedNav) savedNav.innerHTML = 'Saved' + (saved.length ? ` <b class="saved-count">${saved.length}</b>` : '');
  }

  function setSaved(key) {
    const adding = !saved.includes(key);
    saved = adding ? [...saved, key] : saved.filter(k => k !== key);
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* ignore */ }
    if (location.hash === '#/saved') {
      render(false);
    } else {
      document.querySelectorAll('[data-save]').forEach(btn => {
        if (btn.dataset.save === key) {
          btn.setAttribute('aria-pressed', String(adding));
          btn.title = adding ? 'Remove from reading list' : 'Save to reading list';
          const label = btn.querySelector('span');
          if (label) label.textContent = adding ? 'Saved' : 'Save';
        }
      });
    }
    updateSavedNav();
    announce(adding ? 'Saved to your reading list' : 'Removed from reading list');
  }

  function saveButton(type, id, title, withText = false) {
    const key = type + '/' + id;
    const active = saved.includes(key);
    return `<button type="button" class="save-button ${withText ? 'text-save' : ''}" aria-label="Save ${esc(title)}" aria-pressed="${active}" data-save="${key}" title="${active ? 'Remove from reading list' : 'Save to reading list'}">${icon('bookmark')}${withText ? `<span>${active ? 'Saved' : 'Save'}</span>` : ''}</button>`;
  }

  // ---------------- Shared UI Builders ----------------
  function portfolioStatusBadge(item) {
    const isDone = item.phase === 'completed';
    return `<span class="status-pill ${isDone ? 'live' : 'active'}">${esc(item.status)}</span>`;
  }
  function regionIcon(place) { return `<span class="location">${icon('pin')}${esc(place)}</span>`; }
  function tag(text) { return `<span class="tag">${esc(text)}</span>`; }
  function sectionHead(title, href, label, eyebrowText = '') {
    return `<div class="section-head">
      <div>
        ${eyebrowText ? `<p class="eyebrow">${esc(eyebrowText)}</p>` : ''}
        <h2>${esc(title)}</h2>
      </div>
      ${href ? `<a class="section-link" href="${href}">${esc(label)} →</a>` : ''}
    </div>`;
  }
  function lead(kicker, title, deck) {
    return `<div class="page-lead"><p class="eyebrow">${esc(kicker)}</p><h1>${esc(title)}</h1>${deck ? `<p class="lead-deck">${esc(deck)}</p>` : ''}</div>`;
  }
  function chips(values, selected, group) {
    return `<div class="chips" role="group" aria-label="${esc(group)}">${values.map(v => `<button type="button" class="chip" data-filter="${esc(group)}" data-value="${esc(v)}" aria-pressed="${selected === v}">${esc(v)}</button>`).join('')}</div>`;
  }
  function select(label, values, selected, id) {
    return `<label class="select-label"><span>${esc(label)}</span><select id="${id}">${values.map(v => `<option ${v === selected ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label>`;
  }

  function card(item) {
    const stats = readerReviews.getStatsFor('customer', item.id);
    const score = stats.avg || '4.7';
    return `<article class="project-card">
      <div class="card-visual">
        <a href="#/project/${item.id}" tabindex="-1" aria-hidden="true">
          <img src="${esc(item.image)}" data-fallback="${esc(item.imageFallback)}" alt="${esc(item.imageLabel || item.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=this.dataset.fallback;">
        </a>
        ${item.sector ? `<span class="image-tag">${esc(item.sector)}</span>` : ''}
        <div class="card-save-float">${saveButton('project', item.id, item.name)}</div>
        <a class="photo-source-badge" href="${esc(item.imageCredit)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
      </div>
      <div class="card-copy">
        <div class="card-meta-row">
          <a class="card-org" href="#/company/${item.companyId}">${item.flag ? esc(item.flag) + ' ' : ''}${esc(item.companyShort)}</a>
          ${portfolioStatusBadge(item)}
        </div>
        <h3><a href="#/project/${item.id}">${esc(item.name)}</a></h3>
        <div class="tp-score-inline">
          ${readerReviews.tpStars(score, 'sm')}
          <span class="tp-score-text"><strong>${score}</strong> ${stats.count ? `(${stats.count} ${stats.count === 1 ? 'review' : 'reviews'})` : '· Verified'}</span>
        </div>
        ${regionIcon(item.location)}
        <p>${esc(item.details)}</p>
        <div class="card-foot-row">
          <a class="card-foot-link" href="#/project/${item.id}">Read dossier &amp; reviews ${icon('arrow')}</a>
        </div>
      </div>
    </article>`;
  }

  function portfolioCard(item, showCompany = true) {
    const stats = readerReviews.getStatsFor('customer', item.id);
    const score = stats.avg || '4.7';
    return `<article class="portfolio-card">
      <div class="portfolio-visual">
        <a href="#/project/${item.id}" tabindex="-1" aria-hidden="true">
          <img src="${esc(item.image)}" data-fallback="${esc(item.imageFallback)}" alt="${esc(item.imageLabel || item.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=this.dataset.fallback;">
        </a>
        ${item.sector ? `<span class="image-tag">${esc(item.sector)}</span>` : ''}
        <div class="card-save-float">${saveButton('project', item.id, item.name)}</div>
        <a class="photo-source-badge" href="${esc(item.imageCredit)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
      </div>
      <div class="portfolio-body">
        <div class="portfolio-card-top">
          ${showCompany ? `<a class="portfolio-company-link" href="#/company/${item.companyId}">${item.flag ? esc(item.flag) + ' ' : ''}${esc(item.companyShort)}</a>` : `<span class="portfolio-region-tag">${esc(item.region)}</span>`}
          ${portfolioStatusBadge(item)}
        </div>
        <h3><a href="#/project/${item.id}">${esc(item.name)}</a></h3>
        <div class="tp-score-inline">
          ${readerReviews.tpStars(score, 'sm')}
          <span class="tp-score-text"><strong>${score}</strong> ${stats.count ? `(${stats.count})` : '· Verified'}</span>
        </div>
        ${regionIcon(item.location)}
        <p class="portfolio-details">${esc(item.details)}</p>
        <div class="card-foot-row">
          <a class="card-foot-link" href="#/project/${item.id}">View project &amp; reviews ${icon('arrow')}</a>
        </div>
      </div>
    </article>`;
  }

  function newsCard(s) {
    const c = companyById[s.company];
    return `<article class="news-card">
      <div class="news-card-copy">
        <div class="wire-meta">
          ${tag(s.tag)}
          <span style="font-size:12px;color:var(--tp-muted);">${dateTag(s.date)}</span>
        </div>
        <h3><a href="#/story/${s.id}">${esc(s.title)}</a></h3>
        <p>${esc(s.deck)}</p>
        <div class="news-company">${icon('building')}<span>${esc(c.name)} · ${esc(c.country)}</span></div>
      </div>
    </article>`;
  }

  function companyTile(c) {
    const count = c.portfolio ? ` · ${c.portfolio.length} projects` : '';
    return `<a href="#/company/${c.id}" class="company-tile">
      <span class="company-monogram">${esc(c.mark)}</span>
      <span class="company-tile-body">
        <b>${esc(c.name)}</b>
        <small>${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.country)}${count}</small>
      </span>
    </a>`;
  }

  // ---------------- Trustpilot Home View ----------------
  function homeCards() {
    const picked = ['vinci-1', 'built-1', 'kajima-2'];
    const match = homeSector === 'Spotlight Picks'
      ? picked.map(id => projectById[id]).filter(Boolean)
      : portfolioProjects.filter(p => p.sector === homeSector).slice(0, 3);
    return match.map(card).join('');
  }

  function homeBody() {
    const catDefs = [
      { sector: 'Rail', icon: '🚆', label: 'Rail & Metro' },
      { sector: 'Tunnels', icon: '🚇', label: 'Tunnels' },
      { sector: 'Highways', icon: '🛣️', label: 'Highways & Bridges' },
      { sector: 'Healthcare', icon: '🏥', label: 'Healthcare' },
      { sector: 'Commercial', icon: '🏢', label: 'Commercial' },
      { sector: 'Cultural', icon: '🎭', label: 'Cultural' },
      { sector: 'Hospitality', icon: '🏨', label: 'Hospitality' },
      { sector: 'Data centres', icon: '🖥️', label: 'Data Centres' }
    ].map(cat => ({
      ...cat,
      count: portfolioProjects.filter(p => p.sector === cat.sector).length
    }));

    const topCompanies = ['vinci', 'acciona', 'besix', 'built', 'alec', 'kajima'].map(id => companyById[id]).filter(Boolean);
    const recentReviews = readerReviews.getAll().slice(0, 4);

    return `
      <!-- Trustpilot Category Grid -->
      <section class="band" aria-label="Browse by infrastructure sector">
        <div class="wrap">
          ${sectionHead('What are you looking for?', '#/projects', `Browse all ${portfolioProjects.length} projects`, 'Explore Categories')}
          <div class="tp-cat-grid">
            ${catDefs.map(c => `
              <button type="button" class="tp-cat-card" data-jump-sector="${esc(c.sector)}">
                <span class="tp-cat-icon" aria-hidden="true">${c.icon}</span>
                <div>
                  <b>${esc(c.label)}</b>
                  <small>${c.count} verified projects</small>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Trustpilot "Best in Construction" Ranked Contractors -->
      <section class="band-cream" aria-label="Top rated international contractors">
        <div class="wrap">
          ${sectionHead('Best in Global Construction', '#/companies', `See all ${companies.length} companies`, 'Contractor TrustScores')}
          <div class="tp-best-grid">
            ${topCompanies.map(c => {
              const ts = readerReviews.getCompanyTrustScore(c.id);
              const ongoing = c.portfolio.filter(p => p.phase === 'ongoing').length;
              const completed = c.portfolio.length - ongoing;
              return `<article class="tp-best-card">
                <div class="tp-best-head">
                  <span class="company-monogram">${esc(c.mark)}</span>
                  <div class="tp-best-title">
                    <b><a href="#/company/${c.id}">${esc(c.name)}</a></b>
                    <small>${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.country)} · ${c.portfolio.length} projects</small>
                  </div>
                </div>
                <div class="tp-score-inline">
                  ${readerReviews.tpStars(ts.avg)}
                  <span class="tp-score-text"><strong>${ts.avg}</strong> · ${readerReviews.verdictLabel(ts.avg)} ${ts.count ? `(${ts.count})` : ''}</span>
                </div>
                <p class="tp-best-desc">${esc(c.focus)}.</p>
                <div class="tp-best-foot">
                  <span style="color:var(--tp-muted);">${ongoing} active · ${completed} completed</span>
                  <a href="#/company/${c.id}">View reviews →</a>
                </div>
              </article>`;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Trustpilot Editorial Mint Banner -->
      <section class="band">
        <div class="wrap">
          <div class="tp-promo-banner">
            <div>
              <p class="eyebrow" style="color:#005f3e;">Open Verification · 9 December 2026</p>
              <h2>We’re Brickscore — independent reviews built on primary records</h2>
              <p>Every company TrustScore and project dossier combines dated official disclosures with candid stakeholder and workforce reviews across Europe, Australia, the Gulf, and Asia.</p>
              <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
                <a class="btn-dark" href="#/about">Our verification standards →</a>
                <button type="button" class="btn-primary" data-action="quick-review">Write a review</button>
              </div>
            </div>
            <div class="tp-promo-stats">
              <div><b>${portfolioProjects.length}</b><small>Verified Projects</small></div>
              <div><b>${companies.length}</b><small>Global Contractors</small></div>
              <div><b>4</b><small>World Regions</small></div>
              <div><b>${readerReviews.getAll().length || 12}</b><small>Community Reviews</small></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Trustpilot "Recent Reviews" Wall -->
      ${recentReviews.length ? `<section class="band-cream" aria-label="Recent community reviews">
        <div class="wrap">
          ${sectionHead('Recent reviews', '#/reviews', 'Read all reviews', 'Community & Workforce')}
          <div class="reader-grid quad">${recentReviews.map(readerReviews.reviewCard).join('')}</div>
        </div>
      </section>` : ''}

      <!-- Featured Projects by Sector -->
      <section class="band">
        <div class="wrap">
          ${sectionHead('Explore landmark projects by sector', '#/projects', `View all ${portfolioProjects.length} projects`, 'Project Register')}
          <div id="home-filters">${chips(['Spotlight Picks', 'Rail', 'Tunnels', 'Highways', 'Healthcare', 'Commercial', 'Cultural', 'Sports & arenas', 'Hospitality', 'Data centres'], homeSector, 'Project sectors')}</div>
          <div class="project-grid" id="home-cards">${homeCards()}</div>
        </div>
      </section>

      <!-- News & Insights -->
      <section class="band-cream">
        <div class="wrap">
          ${sectionHead('News & Insights', '#/news', 'All dispatches', 'Editorial Wire')}
          <div class="news-list tri">${stories.slice(0, 3).map(newsCard).join('')}</div>
        </div>
      </section>
    `;
  }

  // ---------------- Register & Subpage Views ----------------
  function registerMatches() {
    const q = registerQuery.trim().toLowerCase();
    return portfolioProjects.filter(item => {
      if (registerRegion !== 'All regions' && item.region !== registerRegion) return false;
      if (registerCompany !== 'All companies' && item.companyId !== registerCompany) return false;
      if (registerSector !== 'All sectors' && item.sector !== registerSector) return false;
      if (registerPhase === 'Ongoing / Awarded' && item.phase !== 'ongoing') return false;
      if (registerPhase === 'Completed' && item.phase !== 'completed') return false;
      if (q && ![item.name, item.location, item.details, item.status, item.sector, item.companyName, item.country].join(' ').toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function registerResults() {
    const matches = registerMatches();
    const ongoingCount = matches.filter(i => i.phase === 'ongoing').length;
    const completedCount = matches.length - ongoingCount;
    return `<p class="result-count">${matches.length} project ${matches.length === 1 ? 'record' : 'records'} (${ongoingCount} ongoing / awarded · ${completedCount} completed)</p>`
      + (matches.length
        ? `<div class="portfolio-grid">${matches.map(item => portfolioCard(item, true)).join('')}</div>`
        : `<div class="empty-state">${icon('layers')}<h2>No matching project records</h2><p>Adjust your search term, region, company, sector, or status filter to view all ${portfolioProjects.length} records.</p><button type="button" class="btn-primary" data-action="reset-register">Reset filters</button></div>`);
  }

  function projectIndex() {
    const totalProjects = portfolioProjects.length;
    const totalOngoing = portfolioProjects.filter(i => i.phase === 'ongoing').length;
    const totalCompleted = totalProjects - totalOngoing;
    const sectors = ['All sectors', ...Array.from(new Set(portfolioProjects.map(i => i.sector))).sort()];
    return `<div class="section-head">
        <div>${lead('9 December 2026 Verification Register', `Projects (${totalProjects} Records)`, `Ongoing, awarded, and completed infrastructure projects across ${companies.length} international firms (4 Europe · 3 Australia · 3 Arab countries · 3 Asia).`)}</div>
        <div class="register-kpis">
          <span class="kpi-pill"><b>${companies.length}</b> Companies</span>
          <span class="kpi-pill"><b>${totalOngoing}</b> Ongoing / Awarded</span>
          <span class="kpi-pill"><b>${totalCompleted}</b> Completed</span>
        </div>
      </div>
      <div class="filterbar">
        <label class="select-label"><span>Search register</span><input type="search" id="register-search" value="${esc(registerQuery)}" placeholder="Project, city, value, sector, or company…" autocomplete="off"></label>
        ${select('Region', ['All regions', 'Europe', 'Australia', 'Arab countries', 'Asia'], registerRegion, 'register-region')}
        ${select('Company', ['All companies', ...companies.map(c => c.name)], registerCompany === 'All companies' ? 'All companies' : (companyById[registerCompany]?.name || 'All companies'), 'register-company')}
        ${select('Sector', sectors, registerSector, 'register-sector')}
        ${select('Status', ['All statuses', 'Ongoing / Awarded', 'Completed'], registerPhase, 'register-phase')}
      </div>
      <div id="register-results">${registerResults()}</div>
      <p class="verification-note"><strong>Verification note (9 December 2026):</strong> This register uses a mixed distribution of ongoing, awarded, and completed projects across 13 international contractors (83 total records). ASGC Construction and Shimizu Corporation entries represent completed projects. Contract awards and portfolio listings should not be treated as confirmation of current construction activity; some projects were delivered through subsidiaries or joint ventures rather than by the named company alone.</p>`;
  }

  function companyIndex() {
    const selected = companies.filter(c => companyRegion === 'All regions' || c.region === companyRegion);
    return lead('TrustScore Directory', 'International Contractors', `${companies.length} international construction leaders across Europe, Australia, Arab countries, and Asia.`)
      + chips(['All regions', 'Europe', 'Australia', 'Arab countries', 'Asia'], companyRegion, 'Company regions')
      + `<div class="company-grid">${selected.map(c => {
        const ongoing = c.portfolio.filter(p => p.phase === 'ongoing').length;
        const completed = c.portfolio.length - ongoing;
        const ts = readerReviews.getCompanyTrustScore(c.id);
        return `<article class="company-card">
          ${companyTile(c)}
          <div class="tp-score-inline">
            ${readerReviews.tpStars(ts.avg)}
            <span class="tp-score-text"><strong>${ts.avg}</strong> · ${readerReviews.verdictLabel(ts.avg)} ${ts.count ? `(${ts.count} ${ts.count === 1 ? 'review' : 'reviews'})` : ''}</span>
          </div>
          <div class="company-card-copy">
            <span class="category">${esc(c.focus)}</span>
            <p>${esc(c.bio)}</p>
            <div class="company-portfolio-summary">
              <span>${ongoing} ongoing / awarded</span><span>·</span><span>${completed} completed</span>
            </div>
            <div class="company-card-actions">
              <a class="inline-link" href="#/company/${c.id}">View profile &amp; reviews ${icon('arrow')}</a>
              ${c.website ? `<a class="website-link" href="${esc(c.website)}" target="_blank" rel="noopener noreferrer">Official site ${icon('external')}</a>` : ''}
            </div>
          </div>
        </article>`;
      }).join('')}</div>`;
  }

  function newsIndex() {
    const selected = stories.filter(s => newsType === 'All updates' || s.type === newsType);
    return lead('Editorial wire', 'News & Insights', 'Recent contract awards, tunnelling milestones, and forward commissioning schedules across our coverage list.')
      + chips(['All updates', 'News', 'Plans'], newsType, 'News types')
      + `<div class="news-list">${selected.map(newsCard).join('')}</div>`;
  }

  function breadcrumb(label, url, current) {
    return `<nav class="crumb" aria-label="Breadcrumb"><a href="#/">Home</a><i>/</i><a href="${url}">${esc(label)}</a><i>/</i><span>${esc(current)}</span></nav>`;
  }

  function refList(keys) {
    return `<section class="source-list"><h2>Primary source records</h2><ul>${keys.map(k => `<li><a href="${esc(sources[k][1])}" target="_blank" rel="noopener noreferrer">${esc(sources[k][0])} ↗</a></li>`).join('')}</ul></section>`;
  }

  function relatedNews(company) {
    const items = stories.filter(s => s.company === company);
    return items.length ? `<section class="related-block">${sectionHead('News & Insights', '#/news', 'All updates')}<div class="news-list compact">${items.map(newsCard).join('')}</div></section>` : '';
  }

  function projectPage(item) {
    const c = companyById[item.companyId];
    const siblings = portfolioProjects.filter(p => p.companyId === item.companyId && p.id !== item.id).slice(0, 3);
    const stats = readerReviews.getStatsFor('customer', item.id);
    const score = stats.avg || '4.7';
    const phaseText = item.phase === 'completed'
      ? `${item.name} is listed as a completed landmark project by ${c.name} in ${item.location}.`
      : `${item.name} is an active, awarded, or scheduled delivery record for ${c.name} as of the 9 December 2026 verification register.`;

    return breadcrumb('Projects', '#/projects', item.name)
      + `<div class="tp-profile-banner">
          <div>
            ${lead(`${c.short} · ${item.sector}`, item.name, item.details)}
            <div class="tp-score-inline">
              ${readerReviews.tpStars(score, 'lg')}
              <span class="tp-score-text" style="font-size:15px;"><strong>${score}</strong> · ${readerReviews.verdictLabel(score)} ${stats.count ? `(${stats.count} ${stats.count === 1 ? 'review' : 'reviews'})` : '· Verified Project'}</span>
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            ${saveButton('project', item.id, item.name, true)}
            <button type="button" class="btn-primary" data-open-review="customer:${esc(item.id)}">Write a review</button>
          </div>
        </div>
        <div class="byline">${regionIcon(item.location)}<span>·</span><a href="#/company/${c.id}">${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.name)}</a><span>·</span>${portfolioStatusBadge(item)}</div>
        <figure class="feature-image">
          <img src="${esc(item.image)}" data-fallback="${esc(item.imageFallback)}" alt="${esc(item.imageLabel || item.name)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=this.dataset.fallback;">
          <figcaption><span>${esc(item.imageLabel || item.name)}</span><a href="${esc(item.imageCredit)}" target="_blank" rel="noopener noreferrer">Official source &amp; attribution ↗</a></figcaption>
        </figure>
        <div class="reading-layout">
          <article class="prose">
            <p class="intro">${esc(phaseText)}</p>
            <section>
              <h2><span class="section-index">01</span>Published Scope &amp; Status</h2>
              <p>${esc(item.details)}. Location: ${esc(item.location)} (${esc(item.region)}). Reported status: ${esc(item.status)}.</p>
            </section>
            <section>
              <h2><span class="section-index">02</span>Contractor Profile &amp; Mandate</h2>
              <p>${esc(c.bio)} ${esc(c.role)}</p>
            </section>
            ${c.note ? `<p class="verification-note">${esc(c.note)}</p>` : ''}
            ${refList(c.sources)}
          </article>
          <aside class="facts">
            <h2>Project record</h2>
            <dl>
              <div><dt>Company</dt><dd><a href="#/company/${c.id}">${esc(c.name)}</a></dd></div>
              <div><dt>Country</dt><dd>${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.country)}</dd></div>
              <div><dt>Location</dt><dd>${esc(item.location)}</dd></div>
              <div><dt>Region</dt><dd>${esc(item.region)}</dd></div>
              <div><dt>Sector</dt><dd>${esc(item.sector)}</dd></div>
              <div><dt>Status</dt><dd>${esc(item.status)}</dd></div>
              <div><dt>Verification date</dt><dd>9 December 2026</dd></div>
            </dl>
          </aside>
        </div>
        ${readerReviews.strip('customer', item.id)}
        ${siblings.length ? `<section class="related-block">${sectionHead('More projects from ' + c.short, '#/company/' + c.id, `Full ${c.portfolio.length}-project portfolio`)}<div class="project-grid">${siblings.map(card).join('')}</div></section>` : ''}
        ${relatedNews(c.id)}`;
  }

  function companyPortfolioGrid(c) {
    const list = portfolioProjects.filter(item => item.companyId === c.id && (companyPortfolioPhase === 'all' || item.phase === companyPortfolioPhase));
    return `<div class="portfolio-grid">${list.map(item => portfolioCard(item, false)).join('')}</div>`;
  }

  function companyPage(c) {
    const hasPortfolio = Array.isArray(c.portfolio) && c.portfolio.length > 0;
    const ongoingCount = hasPortfolio ? c.portfolio.filter(p => p.phase === 'ongoing').length : 0;
    const completedCount = hasPortfolio ? c.portfolio.filter(p => p.phase === 'completed').length : 0;
    const ts = readerReviews.getCompanyTrustScore(c.id);
    return breadcrumb('Companies', '#/companies', c.short)
      + `<div class="tp-profile-banner">
          <div class="profile-head">
            <span class="company-monogram">${esc(c.mark)}</span>
            <div>
              <h1 style="font-size:clamp(26px,3vw,36px);font-weight:800;">${esc(c.name)}</h1>
              <div class="tp-score-inline" style="margin-top:8px;">
                ${readerReviews.tpStars(ts.avg, 'lg')}
                <span class="tp-score-text" style="font-size:15px;"><strong>TrustScore ${ts.avg}</strong> · ${readerReviews.verdictLabel(ts.avg)} ${ts.count ? `(${ts.count} ${ts.count === 1 ? 'review' : 'reviews'})` : ''}</span>
              </div>
              <div class="profile-meta-row">
                <span class="location">${icon('globe')}${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.country)} · ${esc(c.region)}</span>
                ${c.website ? `<a class="website-pill" href="${esc(c.website)}" target="_blank" rel="noopener noreferrer">Official website ${icon('external')}</a>` : ''}
              </div>
            </div>
          </div>
          <button type="button" class="btn-primary" data-open-review="employee:${esc(c.id)}">Write a review</button>
        </div>
        <div class="profile-intro">
          <div class="profile-box"><h2>Firm overview</h2><p>${esc(c.bio)}</p></div>
          <div class="profile-box"><h2>Package &amp; delivery mandate</h2><p>${esc(c.role)}</p></div>
        </div>
        ${hasPortfolio ? `<section class="related-block">
          ${sectionHead(`Published Project Portfolio (${c.portfolio.length})`, '#/projects', `Browse all ${portfolioProjects.length} records`, 'Verification date · 9 December 2026')}
          <div id="company-portfolio-filters">
            <div class="chips" role="group" aria-label="Portfolio status">
              <button type="button" class="chip" data-company-phase="all" aria-pressed="${companyPortfolioPhase === 'all'}">All (${c.portfolio.length})</button>
              <button type="button" class="chip" data-company-phase="ongoing" aria-pressed="${companyPortfolioPhase === 'ongoing'}">Ongoing / Awarded (${ongoingCount})</button>
              <button type="button" class="chip" data-company-phase="completed" aria-pressed="${companyPortfolioPhase === 'completed'}">Completed (${completedCount})</button>
            </div>
          </div>
          <div id="company-portfolio-grid">${companyPortfolioGrid(c)}</div>
          ${c.note ? `<p class="verification-note">${esc(c.note)}</p>` : ''}
        </section>` : ''}
        ${readerReviews.strip('employee', c.id)}
        ${relatedNews(c.id)}
        ${refList(c.sources)}`;
  }

  function storyPage(s) {
    const c = companyById[s.company], p = projectById[s.project];
    return breadcrumb('News & Insights', '#/news', s.tag)
      + `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;">
          ${lead(s.tag, s.title, '')}
          ${saveButton('story', s.id, s.title, true)}
        </div>
        <div class="byline">${dateTag(s.date)}<span>·</span><a href="#/company/${c.id}">${esc(c.name)}</a></div>
        <div class="reading-layout">
          <article class="prose">
            <p class="intro">${esc(s.deck)}</p>
            <p>${esc(s.body)}</p>
            <section><h2>${s.type === 'Plans' ? 'Forward delivery outlook' : 'What comes next'}</h2><p>${esc(s.outlook)}</p></section>
            ${refList(s.sources)}
          </article>
          <aside><div class="small-head">Linked engineering dossier</div>${card(p)}</aside>
        </div>`;
  }

  function readingList() {
    const items = saved.slice().reverse();
    const ps = items.filter(k => k.startsWith('project/')).map(k => projectById[k.slice(8)]).filter(Boolean);
    const ss = items.filter(k => k.startsWith('story/')).map(k => storyById[k.slice(6)]).filter(Boolean);
    return lead('Reading list', 'Saved projects & stories', 'Bookmarked engineering dossiers and project dispatches stored locally in this browser.')
      + (items.length
        ? ((ps.length ? `<section>${sectionHead('Saved projects')}<div class="project-grid">${ps.map(card).join('')}</div></section>` : '')
          + (ss.length ? `<section class="related-block">${sectionHead('Saved news & insights')}<div class="news-list">${ss.map(newsCard).join('')}</div></section>` : ''))
        : `<div class="empty-state">${icon('layers')}<h2>Your reading list is empty</h2><p>Bookmark any project record or news story to keep it handy for quick reference.</p><a class="btn-primary" href="#/projects">Explore projects</a></div>`);
  }

  function about() {
    return lead('About Brickscore', 'How TrustScores & project verification work', 'An open review platform combining verified 9 December 2026 infrastructure records with candid project and workforce reviews.')
      + `<div class="about-grid">
        <article class="about-card">
          <p class="eyebrow">01 · Open Reviews</p>
          <h2>Every 1-to-5 voice counts</h2>
          <p>Brickscore presents the full spectrum of project stakeholder and workforce ratings using transparent TrustScore averages and star distribution bars.</p>
        </article>
        <article class="about-card">
          <p class="eyebrow">02 · Attribution</p>
          <h2>Track contractor &amp; JV mandates</h2>
          <p>Each of the 13 international contractors is linked directly to its published project portfolio, distinguishing ongoing, awarded, and completed deliverables.</p>
        </article>
        <article class="about-card">
          <p class="eyebrow">03 · Verification</p>
          <h2>Dated 9 December 2026 records</h2>
          <p>Project statuses follow official company disclosures. Contract awards and portfolio listings are distinguished from confirmed active construction, and JV/subsidiary delivery is noted.</p>
        </article>
      </div>`;
  }

  // ---------------- Router & Render ----------------
  function render(move = true) {
    const hash = location.hash.replace(/^#\/?/, '');
    const [route, id, subject] = hash.split('/');
    const isHome = !route || route === 'main';
    document.body.classList.toggle('is-home', isHome);

    const heroEl = $('#hero-home');
    if (heroEl) heroEl.hidden = !isHome;

    let html, tab = 'overview', title = 'Home';
    if (isHome) {
      html = homeBody();
      title = 'Read Reviews & TrustScores Across Global Infrastructure';
    } else if (route === 'projects') { html = projectIndex(); tab = 'projects'; title = 'Projects'; }
    else if (route === 'companies') { html = companyIndex(); tab = 'companies'; title = 'Companies'; }
    else if (route === 'news') { html = newsIndex(); tab = 'news'; title = 'News & Insights'; }
    else if (route === 'reviews') { html = readerReviews.hub(id, subject); tab = 'reviews'; title = 'Reviews'; }
    else if (route === 'saved') { html = readingList(); tab = 'saved'; title = 'Saved'; }
    else if (route === 'about') { html = about(); tab = 'about'; title = 'About'; }
    else if (route === 'project' && projectById[id]) { html = projectPage(projectById[id]); tab = 'projects'; title = projectById[id].name; }
    else if (route === 'company' && companyById[id]) { companyPortfolioPhase = 'all'; html = companyPage(companyById[id]); tab = 'companies'; title = companyById[id].name; }
    else if (route === 'story' && storyById[id]) { html = storyPage(storyById[id]); tab = 'news'; title = storyById[id].title; }
    else {
      title = 'Page not found';
      tab = '';
      html = lead('Brickscore', 'Route not found', 'That address does not match an active project, company profile, or news story.') + '<a class="btn-primary" href="#/">Back to Home</a>';
    }

    main.innerHTML = isHome ? html : `<div class="page-shell"><div class="wrap">${html}</div></div>`;
    if (!isHome) readerReviews.load();
    document.title = isHome ? 'Brickscore — Read Reviews & TrustScores Across Global Infrastructure' : `${title} | Brickscore`;

    document.querySelectorAll('[data-nav]').forEach(a => {
      if (a.dataset.nav === tab) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.body.classList.remove('menu-open');
    const menuBtn = $('.menu-toggle');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = icon('menu');
    }
    updateSavedNav();
    if (move) {
      window.scrollTo(0, 0);
      if (!isHome) main.focus({ preventScroll: true });
    }
  }

  // ---------------- Quick Search Modal ----------------
  const searchEntries = [
    ...portfolioProjects.map(item => ({ kind: 'Project', title: item.name, sub: `${item.companyShort} · ${item.location}`, href: '#/project/' + item.id, terms: [item.details, item.status, item.sector, item.region, item.country, item.companyName] })),
    ...companies.map(c => ({ kind: 'Company', title: c.name, sub: c.country, href: '#/company/' + c.id, terms: [c.short, c.focus, c.region] })),
    ...stories.map(s => ({ kind: 'News & Insights', title: s.title, sub: formatDate(s.date), href: '#/story/' + s.id, terms: [s.tag, s.deck, companyById[s.company].name] }))
  ];

  function searchResults() {
    const q = $('#search-input').value.trim().toLowerCase();
    const hits = q
      ? searchEntries.filter(item => q.split(/\s+/).every(word => [item.title, item.sub, ...item.terms].join(' ').toLowerCase().includes(word))).slice(0, 14)
      : searchEntries.slice(0, 6);
    $('#search-results').innerHTML = `<p class="search-summary">${q ? `${hits.length} ${hits.length === 1 ? 'match' : 'matches'} shown` : 'Featured index'}</p>`
      + (hits.length
        ? hits.map(item => `<a class="search-hit" href="${item.href}"><span><small>${esc(item.kind)}</small><b>${esc(item.title)}</b></span><em>${esc(item.sub)}</em></a>`).join('')
        : '<p style="color:var(--tp-subtext);font-size:14px;padding:12px 0;">No matches found. Try searching a city, contractor, or sector.</p>');
  }

  function openSearch() {
    dialog.showModal();
    $('#search-input').value = '';
    searchResults();
    $('#search-input').focus();
  }

  const searchToggle = $('.search-toggle');
  if (searchToggle) searchToggle.innerHTML = `${icon('search')}<span>Search</span><kbd class="kbd-hint">/</kbd>`;
  if ($('.close-search')) $('.close-search').innerHTML = icon('close');
  if ($('.search-field-icon')) $('.search-field-icon').innerHTML = icon('search');
  if ($('#search-input')) $('#search-input').addEventListener('input', searchResults);

  [dialog, reviewDialog].forEach(dlg => {
    if (!dlg) return;
    dlg.addEventListener('click', e => {
      if (e.target === dlg) {
        const box = dlg.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dlg.close();
      }
    });
  });

  // ---------------- Event Listeners ----------------
  const heroSearchForm = $('#hero-search-form');
  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', e => {
      e.preventDefault();
      registerQuery = ($('#hero-query-input')?.value || '').trim();
      registerRegion = 'All regions';
      registerCompany = 'All companies';
      registerSector = 'All sectors';
      registerPhase = 'All statuses';
      location.hash = '#/projects';
    });
  }

  const revForm = $('#review-form');
  if (revForm) {
    revForm.addEventListener('submit', async e => {
      e.preventDefault();
      const kind = $('#rev-kind').value;
      const subject = $('#rev-subject').value;
      const displayName = $('#rev-author').value.trim();
      const body = $('#rev-body').value.trim();
      const activeRate = $('#rev-stars .star-btn[aria-pressed="true"]');
      const rating = activeRate ? Number(activeRate.dataset.rate) : 5;
      await readerReviews.submitReview({ kind, subject, displayName, rating, body });
      reviewDialog.close();
      announce('Review published! Thank you for contributing.');
      render(false);
    });
  }

  document.addEventListener('click', e => {
    const target = e.target.closest('a,button');
    if (!target) return;

    if (target.dataset.jumpSector) {
      registerSector = target.dataset.jumpSector;
      registerQuery = '';
      registerRegion = 'All regions';
      registerCompany = 'All companies';
      registerPhase = 'All statuses';
      location.hash = '#/projects';
      return;
    }

    if (dialog.open && target.matches('.search-hit')) dialog.close();
    if (target.dataset.save) { setSaved(target.dataset.save); return; }

    const action = target.dataset.action;
    if (action === 'search') openSearch();
    else if (action === 'close-search') dialog.close();
    else if (action === 'quick-review') readerReviews.openDialog('customer', 'vinci-4');
    else if (action === 'close-review-dialog') reviewDialog.close();
    else if (action === 'menu') {
      const open = document.body.classList.toggle('menu-open');
      target.setAttribute('aria-expanded', String(open));
      target.innerHTML = icon(open ? 'close' : 'menu');
    } else if (action === 'reset-register') {
      registerRegion = 'All regions';
      registerCompany = 'All companies';
      registerSector = 'All sectors';
      registerPhase = 'All statuses';
      registerQuery = '';
      render(false);
    }

    if (target.dataset.companyPhase) {
      companyPortfolioPhase = target.dataset.companyPhase;
      const cid = location.hash.replace(/^#\/company\//, '');
      const company = companyById[cid];
      if (company && $('#company-portfolio-grid')) {
        $('#company-portfolio-grid').innerHTML = companyPortfolioGrid(company);
        $('#company-portfolio-filters').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === target)));
      }
      return;
    }

    const name = target.dataset.filter, value = target.dataset.value;
    if (name === 'Project sectors') {
      homeSector = value;
      $('#home-cards').innerHTML = homeCards();
      $('#home-filters').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === target)));
    }
    if (name === 'Company regions' || name === 'News types') {
      if (name === 'Company regions') companyRegion = value;
      else newsType = value;
      render(false);
    }
  });

  document.addEventListener('change', e => {
    if (['register-region', 'register-company', 'register-sector', 'register-phase'].includes(e.target.id)) {
      registerRegion = $('#register-region').value;
      const selectedName = $('#register-company').value;
      const matchedCo = companies.find(c => c.name === selectedName);
      registerCompany = matchedCo ? matchedCo.id : 'All companies';
      registerSector = $('#register-sector').value;
      registerPhase = $('#register-phase').value;
      $('#register-results').innerHTML = registerResults();
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'register-search') {
      registerQuery = e.target.value;
      $('#register-results').innerHTML = registerResults();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === '/' && dialog && !document.querySelector('dialog[open]') && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  window.addEventListener('hashchange', () => {
    if (dialog.open) dialog.close();
    render();
  });

  (async function init() {
    await readerReviews.refreshCache();
    render(false);
  })();
})();
