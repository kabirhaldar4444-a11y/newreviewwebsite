(function () {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const main = $('#main');
  const projectById = Object.fromEntries(portfolioProjects.map(p => [p.id, p]));
  const companyById = Object.fromEntries(companies.map(c => [c.id, c]));
  const storyById = Object.fromEntries(stories.map(s => [s.id, s]));

  const icons = {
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

  let homeSector = 'Spotlight Picks';
  let companyRegion = 'All regions';
  let registerRegion = 'All regions';
  let registerCompany = 'All companies';
  let registerSector = 'All sectors';
  let registerPhase = 'All statuses';
  let registerQuery = '';
  let companyPortfolioPhase = 'all';
  let awardYear = 'All Years';
  let awardCategory = 'All Categories';
  let awardRegion = 'All Regions';
  let awardDistinction = 'All Distinctions';
  let awardQuery = '';
  let awardSlideIndex = 0;
  let awardCarouselTimer = null;
  const AWARD_SUBMISSIONS_KEY = 'viewstar-award-submissions-v1';

  function loadAwardSubmissions() {
    try {
      const saved = JSON.parse(localStorage.getItem(AWARD_SUBMISSIONS_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch { return []; }
  }

  function saveAwardSubmission(entry) {
    const list = [entry, ...loadAwardSubmissions()];
    try { localStorage.setItem(AWARD_SUBMISSIONS_KEY, JSON.stringify(list)); } catch { /* ignore */ }
    return list;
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

  function storyMedia(s) {
    const p = s.project ? projectById[s.project] : null;
    const src = s.img || p?.image || '';
    if (!src) return null;
    return {
      src,
      fallback: s.imgFallback || p?.imageFallback || src,
      alt: s.imgLabel || p?.imageLabel || p?.name || s.title,
      credit: s.imgCredit || p?.imageCredit || '',
      position: s.imgPosition || ''
    };
  }

  function mediaImg(m, lazy = true) {
    const pos = m.position ? ` style="object-position:${esc(m.position)}"` : '';
    const loading = lazy ? ' loading="lazy"' : '';
    return `<img src="${esc(m.src)}" data-fallback="${esc(m.fallback)}" alt="${esc(m.alt)}"${pos}${loading} referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=this.dataset.fallback;">`;
  }

  function storyCompanyText(s) {
    const c = companyById[s.company];
    return c ? `${c.name} · ${c.country}` : (s.companyLabel || s.company || 'Infrastructure Partner');
  }

  function readTime(s) {
    const text = [s.deck, s.body, s.outlook].filter(Boolean).join(' ').trim();
    const words = text ? text.split(/\s+/).length : 120;
    return `${Math.max(1, Math.round(words / 160))} min read`;
  }

  function newsLeadFeature(s) {
    const m = storyMedia(s);
    const companyText = storyCompanyText(s);
    return `<article class="news-lead-card">
      ${m ? `<div class="news-lead-visual">
        <a href="#/story/${s.id}" tabindex="-1" aria-hidden="true">${mediaImg(m, false)}</a>
        <span class="news-kicker-badge">${esc(s.type || 'Dispatch')}</span>
        ${m.credit ? `<a class="photo-source-badge" href="${esc(m.credit)}" target="_blank" rel="noopener noreferrer">Source ↗</a>` : ''}
      </div>` : ''}
      <div class="news-lead-body">
        <div class="news-lead-meta">
          <span class="news-desk-tag">${esc(s.tag)}</span>
          <span class="news-meta-sep">·</span>
          ${s.date ? dateTag(s.date) : ''}
          <span class="news-meta-sep">·</span>
          <span>${readTime(s)}</span>
        </div>
        <h3><a href="#/story/${s.id}">${esc(s.title)}</a></h3>
        <p class="news-lead-deck">${esc(s.deck)}</p>
        <div class="news-lead-foot">
          <span class="news-byline-org">${icon('building')}<span>${esc(companyText)}</span></span>
          <a class="inline-link" href="#/story/${s.id}">Read full dispatch ${icon('arrow')}</a>
        </div>
      </div>
    </article>`;
  }

  function newsWireRow(s) {
    const m = storyMedia(s);
    const companyText = storyCompanyText(s);
    return `<article class="news-wire-item">
      <div class="news-wire-copy">
        <div class="news-wire-kicker">
          <span>${esc(s.tag)}</span>
          ${s.date ? `<em>${formatDate(s.date)}</em>` : ''}
        </div>
        <h4><a href="#/story/${s.id}">${esc(s.title)}</a></h4>
        <p class="news-wire-org">${esc(companyText)} · ${readTime(s)}</p>
      </div>
      ${m ? `<a class="news-wire-thumb" href="#/story/${s.id}" tabindex="-1" aria-hidden="true">${mediaImg(m, true)}</a>` : ''}
    </article>`;
  }

  function newsFrontPage(list, wireCount = 2, showWireLink = true) {
    if (!list.length) return '';
    const [leadStory, ...rest] = list;
    const wireStories = rest.slice(0, wireCount);
    return `<div class="news-front-grid${wireStories.length ? '' : ' solo'}">
      ${newsLeadFeature(leadStory)}
      ${wireStories.length ? `<aside class="news-wire-panel" aria-label="Latest headlines">
        <div class="news-wire-head">
          <span class="news-live-dot" aria-hidden="true"></span>
          <h3>Latest Wire</h3>
          ${showWireLink ? '<a href="#/news">All dispatches →</a>' : '<span>9 Dec 2026</span>'}
        </div>
        <div class="news-wire-stack">${wireStories.map(newsWireRow).join('')}</div>
      </aside>` : ''}
    </div>`;
  }

  function newsCard(s) {
    const m = storyMedia(s);
    const companyText = storyCompanyText(s);
    return `<article class="news-card">
      ${m ? `<div class="news-visual">
        <a href="#/story/${s.id}" tabindex="-1" aria-hidden="true">${mediaImg(m, true)}</a>
        ${s.type ? `<span class="image-tag">${esc(s.type)}</span>` : ''}
        ${m.credit ? `<a class="photo-source-badge" href="${esc(m.credit)}" target="_blank" rel="noopener noreferrer">Source ↗</a>` : ''}
      </div>` : ''}
      <div class="news-card-copy">
        <div class="wire-meta">
          <span class="news-desk-tag">${esc(s.tag)}</span>
          ${s.date ? `<span class="news-date">${dateTag(s.date)}</span>` : ''}
        </div>
        <h3><a href="#/story/${s.id}">${esc(s.title)}</a></h3>
        <p>${esc(s.deck)}</p>
        <div class="news-company">${icon('building')}<span>${esc(companyText)}</span><em class="news-readtime">${readTime(s)}</em></div>
      </div>
    </article>`;
  }

  function companyTile(c) {
    return `<a href="#/company/${c.id}" class="company-tile">
      <span class="company-monogram">${esc(c.mark)}</span>
      <span class="company-tile-body">
        <b>${esc(c.name)}</b>
        <small>${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.country)}</small>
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
    ];

    const topCompanies = ['vinci', 'acciona', 'besix', 'built', 'alec', 'kajima'].map(id => companyById[id]).filter(Boolean);
    const recentReviews = readerReviews.getAll().slice(0, 4);

    return `
      <!-- Front-Page News & Insights -->
      <section class="band" aria-label="Latest infrastructure news and insights">
        <div class="wrap">
          ${sectionHead('News & Insights', '#/news', 'Full Newsroom', 'Global Infrastructure Desk')}
          ${newsFrontPage(stories.slice(0, 6), 5)}
        </div>
      </section>

      <!-- Trustpilot Category Grid -->
      <section class="band-cream" aria-label="Browse by infrastructure sector">
        <div class="wrap">
          ${sectionHead('What are you looking for?', '#/projects', 'Browse all projects', 'Explore Categories')}
          <div class="tp-cat-grid">
            ${catDefs.map(c => `
              <button type="button" class="tp-cat-card" data-jump-sector="${esc(c.sector)}">
                <span class="tp-cat-icon" aria-hidden="true">${c.icon}</span>
                <div>
                  <b>${esc(c.label)}</b>
                  <small>Verified projects</small>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Trustpilot "Best in Construction" Ranked Contractors -->
      <section class="band" aria-label="Top rated international contractors">
        <div class="wrap">
          ${sectionHead('Best in Global Construction', '#/companies', 'See all companies', 'Contractor TrustScores')}
          <div class="tp-best-grid">
            ${topCompanies.map(c => {
              const ts = readerReviews.getCompanyTrustScore(c.id);
              return `<article class="tp-best-card">
                <div class="tp-best-head">
                  <span class="company-monogram">${esc(c.mark)}</span>
                  <div class="tp-best-title">
                    <b><a href="#/company/${c.id}">${esc(c.name)}</a></b>
                    <small>${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.country)}</small>
                  </div>
                </div>
                <div class="tp-score-inline">
                  ${readerReviews.tpStars(ts.avg)}
                  <span class="tp-score-text"><strong>${ts.avg}</strong> · ${readerReviews.verdictLabel(ts.avg)}</span>
                </div>
                <p class="tp-best-desc">${esc(c.focus)}.</p>
                <div class="tp-best-foot">
                  <span style="color:var(--tp-muted);">Active &amp; completed projects</span>
                  <a href="#/company/${c.id}">View reviews →</a>
                </div>
              </article>`;
            }).join('')}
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
          ${sectionHead('Explore landmark projects by sector', '#/projects', 'View all projects', 'Project Register')}
          <div id="home-filters">${chips(['Spotlight Picks', 'Rail', 'Tunnels', 'Highways', 'Healthcare', 'Commercial', 'Cultural', 'Sports & arenas', 'Hospitality', 'Data centres'], homeSector, 'Project sectors')}</div>
          <div class="project-grid" id="home-cards">${homeCards()}</div>
        </div>
      </section>

      <!-- Trustpilot Editorial Mint Banner -->
      <section class="band-cream">
        <div class="wrap">
          <div class="tp-promo-banner">
            <div>
              <p class="eyebrow" style="color:#005f3e;">Open Verification</p>
              <h2>We’re Viewstar — independent reviews built on primary records</h2>
              <p>Every company TrustScore and project dossier combines dated official disclosures with candid stakeholder and workforce reviews across Europe, Australia, the Gulf, and Asia.</p>
              <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
                <a class="btn-dark" href="#/about">Our verification standards →</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ---------------- Register & Subpage Views ----------------
  function registerMatches() {
    const words = registerQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return portfolioProjects.filter(item => {
      if (registerRegion !== 'All regions' && item.region !== registerRegion) return false;
      if (registerCompany !== 'All companies' && item.companyId !== registerCompany) return false;
      if (registerSector !== 'All sectors' && item.sector !== registerSector) return false;
      if (registerPhase === 'Ongoing / Awarded' && item.phase !== 'ongoing') return false;
      if (registerPhase === 'Completed' && item.phase !== 'completed') return false;
      if (words.length) {
        const hay = [item.name, item.companyName, item.companyShort].join(' ').toLowerCase();
        if (!words.every(w => hay.includes(w))) return false;
      }
      return true;
    });
  }

  function registerResults() {
    const matches = registerMatches();
    return matches.length
      ? `<div class="portfolio-grid">${matches.map(item => portfolioCard(item, true)).join('')}</div>`
      : `<div class="empty-state">${icon('layers')}<h2>No matching company or project records</h2><p>Adjust your search or filters to view all records.</p><button type="button" class="btn-primary" data-action="reset-register">Reset filters</button></div>`;
  }

  function projectIndex() {
    const sectors = ['All sectors', ...Array.from(new Set(portfolioProjects.map(i => i.sector))).sort()];
    return `<div class="section-head">
        <div>${lead('Infrastructure Verification Register', 'Projects', 'Ongoing, awarded, and completed infrastructure projects across international firms in Europe, Australia, Arab countries, and Asia.')}</div>
      </div>
      <div class="filterbar">
        ${select('Region', ['All regions', 'Europe', 'Australia', 'Arab countries', 'Asia'], registerRegion, 'register-region')}
        ${select('Company', ['All companies', ...companies.filter(c => c.portfolio && c.portfolio.length).map(c => c.name)], registerCompany === 'All companies' ? 'All companies' : (companyById[registerCompany]?.name || 'All companies'), 'register-company')}
        ${select('Sector', sectors, registerSector, 'register-sector')}
        ${select('Status', ['All statuses', 'Ongoing / Awarded', 'Completed'], registerPhase, 'register-phase')}
      </div>
      <div id="register-results">${registerResults()}</div>`;
  }

  function companyIndex() {
    const selected = companies.filter(c => companyRegion === 'All regions' || c.region === companyRegion);
    return lead('TrustScore Directory', 'International Contractors', 'International construction leaders across Europe, Australia, Arab countries, and Asia.')
      + chips(['All regions', 'Europe', 'Australia', 'Arab countries', 'Asia'], companyRegion, 'Company regions')
      + `<div class="company-grid">${selected.map(c => {
        const ts = readerReviews.getCompanyTrustScore(c.id);
        return `<article class="company-card">
          ${companyTile(c)}
          <div class="tp-score-inline">
            ${readerReviews.tpStars(ts.avg)}
            <span class="tp-score-text"><strong>${ts.avg}</strong> · ${readerReviews.verdictLabel(ts.avg)}</span>
          </div>
          <div class="company-card-copy">
            <span class="category">${esc(c.focus)}</span>
            <p>${esc(c.bio)}</p>
            <div class="company-portfolio-summary">
              <span>${c.portfolio && c.portfolio.length ? 'Ongoing / awarded &amp; completed portfolio' : esc(c.summaryLabel || 'Regional water-security & BIM partner')}</span>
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
    const rest = stories.slice(6);
    return `<header class="news-masthead">
        <div class="news-masthead-bar">
          <span>Viewstar Global Infrastructure Desk</span>
          <span>Edition · 9 December 2026</span>
        </div>
        <div class="news-masthead-main">
          <div>
            <h1>News &amp; Insights</h1>
            <p class="lead-deck">Verified contract awards, tunnelling milestones, urban water partnerships, and commissioning outlooks across global construction.</p>
          </div>
        </div>
      </header>`
      + newsFrontPage(stories, 5, false)
      + (rest.length ? `<section class="news-archive-section">
          <div class="news-section-rule"><h2>More Dispatches &amp; Analysis</h2><span>Editorial Archive</span></div>
          <div class="news-editorial-grid">${rest.map(newsCard).join('')}</div>
        </section>` : '');
  }

  function breadcrumb(label, url, current) {
    return `<nav class="crumb" aria-label="Breadcrumb"><a href="#/">Home</a><i>/</i><a href="${url}">${esc(label)}</a><i>/</i><span>${esc(current)}</span></nav>`;
  }

  function refList(keys) {
    const valid = Array.isArray(keys) ? keys.filter(k => sources[k]) : [];
    return valid.length ? `<section class="source-list"><h2>Primary source records</h2><ul>${valid.map(k => `<li><a href="${esc(sources[k][1])}" target="_blank" rel="noopener noreferrer">${esc(sources[k][0])} ↗</a></li>`).join('')}</ul></section>` : '';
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
      : `${item.name} is an active, awarded, or scheduled delivery record for ${c.name}.`;

    return breadcrumb('Projects', '#/projects', item.name)
      + `<div class="tp-profile-banner">
          <div>
            ${lead(`${c.short} · ${item.sector}`, item.name, item.details)}
            <div class="tp-score-inline">
              ${readerReviews.tpStars(score, 'lg')}
              <span class="tp-score-text" style="font-size:15px;"><strong>${score}</strong> · ${readerReviews.verdictLabel(score)} ${stats.count ? `(${stats.count} ${stats.count === 1 ? 'review' : 'reviews'})` : '· Verified Project'}</span>
            </div>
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
              <h2>Published Scope &amp; Status</h2>
              <p>${esc(item.details)}. Location: ${esc(item.location)} (${esc(item.region)}). Reported status: ${esc(item.status)}.</p>
            </section>
            <section>
              <h2>Contractor Profile &amp; Mandate</h2>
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
            </dl>
          </aside>
        </div>
        ${readerReviews.strip('customer', item.id)}
        ${siblings.length ? `<section class="related-block">${sectionHead('More projects from ' + c.short, '#/company/' + c.id, 'Full project portfolio')}<div class="project-grid">${siblings.map(card).join('')}</div></section>` : ''}
        ${relatedNews(c.id)}`;
  }

  function companyPortfolioGrid(c) {
    const list = portfolioProjects.filter(item => item.companyId === c.id && (companyPortfolioPhase === 'all' || item.phase === companyPortfolioPhase));
    return `<div class="portfolio-grid">${list.map(item => portfolioCard(item, false)).join('')}</div>`;
  }

  function companyPage(c) {
    const hasPortfolio = Array.isArray(c.portfolio) && c.portfolio.length > 0;
    const ts = readerReviews.getCompanyTrustScore(c.id);
    return breadcrumb('Companies', '#/companies', c.short)
      + `<div class="tp-profile-banner">
          <div class="profile-head">
            <span class="company-monogram">${esc(c.mark)}</span>
            <div>
              <h1 style="font-size:clamp(26px,3vw,36px);font-weight:800;">${esc(c.name)}</h1>
              <div class="tp-score-inline" style="margin-top:8px;">
                ${readerReviews.tpStars(ts.avg, 'lg')}
                <span class="tp-score-text" style="font-size:15px;"><strong>TrustScore ${ts.avg}</strong> · ${readerReviews.verdictLabel(ts.avg)}</span>
              </div>
              <div class="profile-meta-row">
                <span class="location">${icon('globe')}${c.flag ? esc(c.flag) + ' ' : ''}${esc(c.country)} · ${esc(c.region)}</span>
                ${c.website ? `<a class="website-pill" href="${esc(c.website)}" target="_blank" rel="noopener noreferrer">Official website ${icon('external')}</a>` : ''}
              </div>
            </div>
          </div>
        </div>
        <div class="profile-intro">
          <div class="profile-box"><h2>Firm overview</h2><p>${esc(c.bio)}</p></div>
          <div class="profile-box"><h2>Package &amp; delivery mandate</h2><p>${esc(c.role)}</p></div>
        </div>
        ${hasPortfolio ? `<section class="related-block">
          ${sectionHead('Published Project Portfolio', '#/projects', 'Browse all records', 'Verified Portfolio')}
          <div id="company-portfolio-filters">
            <div class="chips" role="group" aria-label="Portfolio status">
              <button type="button" class="chip" data-company-phase="all" aria-pressed="${companyPortfolioPhase === 'all'}">All</button>
              <button type="button" class="chip" data-company-phase="ongoing" aria-pressed="${companyPortfolioPhase === 'ongoing'}">Ongoing / Awarded</button>
              <button type="button" class="chip" data-company-phase="completed" aria-pressed="${companyPortfolioPhase === 'completed'}">Completed</button>
            </div>
          </div>
          <div id="company-portfolio-grid">${companyPortfolioGrid(c)}</div>
          ${c.note ? `<p class="verification-note">${esc(c.note)}</p>` : ''}
        </section>` : (c.note ? `<p class="verification-note">${esc(c.note)}</p>` : '')}
        ${readerReviews.strip('company', c.id)}
        ${relatedNews(c.id)}
        ${refList(c.sources)}`;
  }

  function storyPage(s) {
    const c = companyById[s.company], p = s.project ? projectById[s.project] : null;
    const m = storyMedia(s);
    const bylineOrg = c
      ? `<a href="#/company/${c.id}">${esc(c.name)}</a>`
      : `<span>${esc(s.companyLabel || s.company || 'Infrastructure Partner')}</span>`;
    const featureHtml = m
      ? `<figure class="feature-image">
          ${mediaImg(m, false)}
          <figcaption><span>${esc(m.alt)}</span>${m.credit ? `<a href="${esc(m.credit)}" target="_blank" rel="noopener noreferrer">Official source &amp; attribution ↗</a>` : ''}</figcaption>
        </figure>`
      : '';
    const moreStories = stories.filter(item => item.id !== s.id).slice(0, 4);
    const asidePrimary = p
      ? `<div><div class="small-head">Linked engineering dossier</div>${card(p)}</div>`
      : `<div class="facts">
          <h2>Dispatch overview</h2>
          <dl>
            <div><dt>Partner</dt><dd>${esc(s.companyLabel || 'Clark Construction')}</dd></div>
            <div><dt>Programme</dt><dd>${esc(s.programme || 'AMRUT 2.0 · MoHUA')}</dd></div>
            <div><dt>Focus</dt><dd>${esc(s.focus || 'BIM, Digital Twin & Water Security')}</dd></div>
            <div><dt>Category</dt><dd>${esc(s.tag)}</dd></div>
          </dl>
        </div>`;
    const asideMore = `<section class="news-wire-panel news-aside-wire">
        <div class="news-wire-head">
          <span class="news-live-dot" aria-hidden="true"></span>
          <h3>More from the Wire</h3>
          <a href="#/news">All →</a>
        </div>
        <div class="news-wire-stack">${moreStories.map(newsWireRow).join('')}</div>
      </section>`;
    return breadcrumb('News & Insights', '#/news', s.tag)
      + `<header class="article-header">
          <div class="article-kicker-row">
            <span class="news-desk-tag">${esc(s.tag)}</span>
            <span class="article-type-label">${esc(s.type || 'News')}</span>
          </div>
          <h1 class="article-headline">${esc(s.title)}</h1>
          <p class="article-standfirst">${esc(s.deck)}</p>
          <div class="byline article-byline">${bylineOrg}<span>·</span>${s.date ? dateTag(s.date) : ''}<span>·</span><span>${readTime(s)}</span><span>·</span><span>Global Infrastructure Desk</span></div>
        </header>
        ${featureHtml}
        <div class="reading-layout">
          <article class="prose editorial-prose">
            <p class="article-lead-p">${esc(s.body)}</p>
            <section><h2>${s.type === 'Plans' ? 'Forward delivery outlook' : 'What comes next'}</h2><p>${esc(s.outlook)}</p></section>
            ${refList(s.sources)}
          </article>
          <aside class="article-aside-stack">
            ${asidePrimary}
            ${asideMore}
          </aside>
        </div>`;
  }

  function about() {
    return lead('About Viewstar', 'How TrustScores & project verification work', 'An open review platform combining verified infrastructure records with candid project and workforce reviews.')
      + `<div class="about-grid">
        <article class="about-card">
          <p class="eyebrow">Open Reviews</p>
          <h2>Every voice counts</h2>
          <p>Viewstar presents the full spectrum of project stakeholder and workforce ratings using transparent TrustScore averages and star distribution bars.</p>
        </article>
        <article class="about-card">
          <p class="eyebrow">Attribution</p>
          <h2>Track contractor &amp; JV mandates</h2>
          <p>Each international contractor is linked directly to its published project portfolio, distinguishing ongoing, awarded, and completed deliverables.</p>
        </article>
        <article class="about-card">
          <p class="eyebrow">Verification</p>
          <h2>Verified project records</h2>
          <p>Project statuses follow official company disclosures. Contract awards and portfolio listings are distinguished from confirmed active construction, and JV/subsidiary delivery is noted.</p>
        </article>
      </div>`;
  }

  const heroSlideIds = ['award-st-louis-symphony', 'award-mbr-library', 'award-seine-musicale', 'award-etihad-museum', 'award-binh-khanh', 'award-citymark-tower', 'award-wa-germany'];

  function awardCatIcon(name) {
    const map = {
      plane: '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>',
      bridge: '<path d="M2 17h20M4 17V9m16 8V9M4 11c4 0 5 4 8 4s4-4 8-4M8 17v-4m8 4v-4"/>',
      civic: '<path d="M3 21h18M5 21V9l7-4 7 4v12M9 21v-6h6v6M9 11h6"/>',
      building: '<path d="M4 21h16M6 21V5l6-2v18M12 9h6v12M9 8h1m-1 4h1m-1 4h1m5-4h1m-1 4h1"/>',
      corporate: '<path d="M3 21h18M5 21V4l9-1v18M14 8h5v13M8 8h2m-2 4h2m-2 4h2"/>',
      cultural: '<path d="M2 20h20M4 20v-7l8-6 8 6v7M8 20v-5h8v5M12 3v4"/>',
      energy: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
      hospital: '<path d="M4 21h16M6 21V5h12v16M12 9v6M9 12h6"/>',
      hotel: '<path d="M3 21h18M5 21V4h14v17M9 8h2m2 0h2M9 12h2m2 0h2M10 21v-5h4v5"/>',
      industrial: '<path d="M2 21h20M4 21V10l6 4V10l6 4V6h4v15"/>',
      mixed: '<path d="M3 21h18M4 21V8l7-4v17M11 11h9v10M7 10h1m-1 4h1m6-1h2m-2 4h2"/>',
      library: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5V6.5A2.5 2.5 0 0 1 6.5 4H20v16H6.5A2.5 2.5 0 0 1 4 19.5z"/>',
      housing: '<path d="M3 21h18M5 21V8l7-5 7 5v13M9 13h2m2 0h2m-6 4h2m2 0h2"/>',
      museum: '<path d="M3 21h18M4 10h16M6 10v11m4-11v11m4-11v11m4-11v11M2 10l10-6 10 6"/>',
      heritage: '<path d="M3 21h18M6 21V10m12 11V10M4 10h16l-8-6-8 6zm6 11v-6h4v6"/>',
      school: '<path d="M22 10v6M2 10l10-5 10 5-10 5-10-5zm4 2v5c0 2 3 3 6 3s6-1 6-3v-5"/>',
      public: '<path d="M12 22v-8m0 0c-3 0-5-2.2-5-5a5 5 0 0 1 10 0c0 2.8-2 5-5 5zM4 22h16"/>',
      skyscraper: '<path d="M4 21h16M7 21V7l5-4 5 4v14M10 9h1m2 0h1m-4 4h1m2 0h1m-4 4h1m2 0h1"/>',
      sports: '<path d="M3 12c0-4 4-7 9-7s9 3 9 7-4 7-9 7-9-3-9-7zm0 0v5c0 2 4 4 9 4s9-2 9-4v-5"/>',
      marine: '<path d="M2 18c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1M4 14l2-7h12l2 7M12 7V3"/>'
    };
    return `<svg aria-hidden="true" class="awards-bento-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${map[name] || map.building}</svg>`;
  }

  function awardsHeroSlides() {
    return heroSlideIds.map(id => architecturalAwards.find(a => a.id === id)).filter(Boolean);
  }

  function goAwardSlide(idx) {
    const slides = awardsHeroSlides();
    if (!slides.length) return;
    awardSlideIndex = ((idx % slides.length) + slides.length) % slides.length;
    const track = $('#awards-carousel-track');
    if (track) track.style.transform = `translate3d(-${awardSlideIndex * 100}%, 0, 0)`;
    document.querySelectorAll('.awards-dash-btn').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === awardSlideIndex));
    });
  }

  function stopAwardCarousel() {
    if (awardCarouselTimer) {
      clearInterval(awardCarouselTimer);
      awardCarouselTimer = null;
    }
  }

  function startAwardCarousel() {
    stopAwardCarousel();
    if (!$('#awards-carousel-track')) return;
    awardCarouselTimer = setInterval(() => {
      if ($('#awards-carousel-track')) goAwardSlide(awardSlideIndex + 1);
      else stopAwardCarousel();
    }, 4200);
  }

  function awardMedia(a) {
    const p = a.projectId ? projectById[a.projectId] : null;
    return {
      src: a.img || p?.image || '',
      fallback: p?.imageFallback || a.img || '',
      alt: a.imgLabel || p?.imageLabel || a.title,
      project: p
    };
  }

  function awardCard(a) {
    const m = awardMedia(a);
    const p = m.project;
    const titleLink = p
      ? `<a href="#/project/${p.id}">${esc(a.title)}</a>`
      : `<button type="button" class="award-title-btn" data-award-modal="${esc(a.id)}">${esc(a.title)}</button>`;
    const visualLink = p
      ? `<a href="#/project/${p.id}" tabindex="-1" aria-hidden="true">${mediaImg(m, true)}</a>`
      : `<button type="button" class="award-visual-btn" data-award-modal="${esc(a.id)}" tabindex="-1" aria-hidden="true">${mediaImg(m, true)}</button>`;
    const footActions = p
      ? `<a class="inline-link" href="#/project/${p.id}">Inspect dossier ${icon('arrow')}</a>
         <a class="website-link" href="#/company/${p.companyId}">${esc(p.companyShort)}</a>`
      : `<button type="button" class="inline-link" data-award-modal="${esc(a.id)}">View award citation ${icon('arrow')}</button>
         <span class="award-year-tag">${esc(a.year)}</span>`;
    return `<article class="award-card">
      <div class="award-visual">
        ${visualLink}
        <span class="award-pill">${esc(a.distinction)}</span>
        <span class="award-cat-badge">${esc(a.category)}</span>
      </div>
      <div class="award-card-body">
        <div class="award-meta-line">
          <span>${a.flag ? esc(a.flag) + ' ' : ''}${esc(a.location)}</span>
          <em>${esc(a.architectCredit)}</em>
        </div>
        <h3>${titleLink}</h3>
        <p>${esc(a.citation)}</p>
        <div class="award-card-foot">${footActions}</div>
      </div>
    </article>`;
  }

  function filteredAwards() {
    const words = awardQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return architecturalAwards.filter(a => {
      if (awardYear !== 'All Years' && a.year !== awardYear) return false;
      if (awardCategory !== 'All Categories' && a.category !== awardCategory) return false;
      if (awardRegion !== 'All Regions' && a.region !== awardRegion) return false;
      if (awardDistinction !== 'All Distinctions' && a.distinctionType !== awardDistinction) return false;
      if (words.length) {
        const hay = [a.title, a.location, a.architectCredit, a.category, a.citation, a.region].join(' ').toLowerCase();
        if (!words.every(w => hay.includes(w))) return false;
      }
      return true;
    });
  }

  function awardsGallery() {
    const filtered = filteredAwards();
    if (!filtered.length) {
      return `<div class="empty-state">${icon('layers')}<h2>No matching award citations</h2><p>Adjust your search, year, category, or region dropdowns to browse all awarded projects.</p><button type="button" class="btn-primary" data-award-reset="1">Reset all filters</button></div>`;
    }
    const [leadAward, ...restAwards] = filtered;
    const lm = awardMedia(leadAward);
    const lp = lm.project;
    const spotlightTitle = lp
      ? `<a href="#/project/${lp.id}">${esc(leadAward.title)}</a>`
      : `<button type="button" class="award-title-btn" data-award-modal="${esc(leadAward.id)}">${esc(leadAward.title)}</button>`;
    const spotlightVisual = lp
      ? `<a href="#/project/${lp.id}" tabindex="-1" aria-hidden="true">${mediaImg(lm, false)}</a>`
      : `<button type="button" class="award-visual-btn" data-award-modal="${esc(leadAward.id)}" tabindex="-1" aria-hidden="true">${mediaImg(lm, false)}</button>`;
    const spotlightActions = lp
      ? `<a class="btn-dark" href="#/project/${lp.id}">View project &amp; reviews →</a>
         <a class="inline-link" href="#/company/${lp.companyId}">${esc(lp.companyName)}</a>`
      : `<button type="button" class="btn-dark" data-award-modal="${esc(leadAward.id)}">View award citation →</button>
         <span class="award-year-tag">${esc(leadAward.region)}</span>`;

    const spotlight = `<article class="award-spotlight">
      <div class="award-spotlight-visual">
        ${spotlightVisual}
        <span class="award-pill">${esc(leadAward.distinction)}</span>
      </div>
      <div class="award-spotlight-copy">
        <span class="award-kicker">${esc(leadAward.category)} · ${esc(leadAward.edition)}</span>
        <h2>${spotlightTitle}</h2>
        <div class="award-spotlight-meta">
          <span>${leadAward.flag ? esc(leadAward.flag) + ' ' : ''}${esc(leadAward.location)}</span>
          <span>·</span>
          <span>${esc(leadAward.architectCredit)}</span>
        </div>
        <p>${esc(leadAward.citation)}</p>
        <div class="award-card-foot">${spotlightActions}</div>
      </div>
    </article>`;

    return spotlight + (restAwards.length ? `<div class="awards-grid">${restAwards.map(awardCard).join('')}</div>` : '');
  }

  function updateAwardsResults() {
    const gallery = $('#awards-gallery');
    if (gallery) gallery.innerHTML = awardsGallery();
    const countEl = $('#award-result-count');
    if (countEl) {
      const total = filteredAwards().length;
      countEl.textContent = `Showing ${total} ${total === 1 ? 'awarded project' : 'awarded projects'}`;
    }
    document.querySelectorAll('[data-award-category]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.awardCategory === awardCategory)));
    document.querySelectorAll('[data-jump-award-cat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.jumpAwardCat === awardCategory)));
  }

  function openAwardModal(id) {
    const a = architecturalAwards.find(x => x.id === id);
    const dlg = $('#award-detail-dialog');
    if (!a || !dlg) return;
    const m = awardMedia(a);
    dlg.innerHTML = `<div class="award-modal-card">
      <div class="award-modal-visual">
        ${mediaImg(m, false)}
        <span class="award-pill">${esc(a.distinction)}</span>
        <button type="button" class="award-modal-close" data-close-award-modal="1" aria-label="Close award details">×</button>
      </div>
      <div class="award-modal-body">
        <span class="award-kicker">${esc(a.category)} · ${esc(a.edition)}</span>
        <h2>${esc(a.title)}</h2>
        <div class="award-spotlight-meta">
          <span>${a.flag ? esc(a.flag) + ' ' : ''}${esc(a.location)}</span>
          <span>·</span>
          <span>${esc(a.region)}</span>
          <span>·</span>
          <span>${esc(a.architectCredit)}</span>
        </div>
        <p class="award-modal-citation">${esc(a.citation)}</p>
        <div class="award-modal-specs">
          <div><small>Year</small><b>${esc(a.year)}</b></div>
          <div><small>Distinction</small><b>${esc(a.distinctionType)}</b></div>
          <div><small>Typology</small><b>${esc(a.category)}</b></div>
        </div>
      </div>
    </div>`;
    dlg.showModal();
  }

  function awardsSubmittedListHtml() {
    const entries = loadAwardSubmissions();
    if (!entries.length) return '';
    return `<div class="awards-submitted-wrap">
      <h4>Submitted Project Entries (${entries.length})</h4>
      <div class="awards-submitted-list">
        ${entries.map(item => `<div class="awards-submitted-row">
          <div>
            <b>${esc(item.project)}</b>
            <small>${esc(item.firm)} · ${esc(item.location)} · ${esc(item.category)}</small>
          </div>
          <span class="award-pill dark">${esc(item.status || '2027 Candidate')}</span>
        </div>`).join('')}
      </div>
    </div>`;
  }

  function awardsPage() {
    const years = ['All Years', '2026', '2025', 'Milestone'];
    const categories = ['All Categories', ...Array.from(new Set(architecturalAwards.map(a => a.category))).sort()];
    const regions = ['All Regions', 'Europe', 'Australia', 'Arab countries', 'Asia', 'North America', 'South America', 'Africa'];
    const distinctions = ['All Distinctions', 'Laureate Winner', 'Special Citation', 'Global Citation'];
    const slides = awardsHeroSlides();
    const activeSlide = awardSlideIndex % slides.length;
    const initialCount = filteredAwards().length;
    const dirty = awardYear !== 'All Years' || awardCategory !== 'All Categories' || awardRegion !== 'All Regions' || awardDistinction !== 'All Distinctions' || awardQuery.trim() !== '';

    const pillars = [
      ['01 · Design Excellence', 'Form, proportion & material craft', 'Projects are evaluated anonymously on architectural clarity, spatial innovation, and enduring civic presence across public, cultural, and commercial typologies.'],
      ['02 · Structural & Climate Craft', 'Low-carbon & resilient engineering', 'Citations recognise timber-steel hybrids, biophilic vertical shading, seismic damping, and coastal climate-resilient envelopes.'],
      ['03 · Urban Integration', 'Public realm & city fabric', 'Laureates demonstrate thoughtful integration with transit corridors, waterfront promenades, healthcare campuses, and neighbourhood streetscapes.'],
      ['04 · Exhibition & Monograph', '“The City and the World” archive', 'Winning works are showcased in international touring exhibitions and published in the annual Viewstar Architecture & Infrastructure Monograph.']
    ];
    const timeline = [
      ['15 Jan 2027', 'Early Registration Opens', 'Initial project dossier, credits, and category selection.'],
      ['31 Mar 2027', 'Standard Submission Deadline', 'High-resolution photography, architectural statement, and plans PDF.'],
      ['Jun 2027', 'Blind Jury Convening', 'International panel reviews anonymised entries across all categories.'],
      ['Sep 2027', 'Laureates & Exhibition Gala', 'Winners announced alongside the touring architectural exhibition.']
    ];

    return `<section class="awards-carousel-hero" id="awards-carousel-hero" aria-label="Featured architectural award winners">
        <div class="awards-carousel-viewport">
          <div class="awards-carousel-track" id="awards-carousel-track" style="transform:translate3d(-${activeSlide * 100}%,0,0);">
            ${slides.map(slide => {
              const m = awardMedia(slide);
              if (slide.id === 'award-seine-musicale') m.position = '50% 24%';
              const p = m.project;
              const captionText = `${slide.title} | ${slide.location} | ${slide.year} | By ${slide.architectCredit}`;
              return `<div class="awards-carousel-slide">
                ${mediaImg(m, false)}
                <div class="awards-carousel-vignette"></div>
                <div class="awards-carousel-caption">
                  ${p ? `<a href="#/project/${p.id}">${esc(captionText)}</a>` : `<button type="button" data-award-modal="${esc(slide.id)}">${esc(captionText)}</button>`}
                </div>
              </div>`;
            }).join('')}
          </div>
          <button type="button" class="awards-carousel-arrow prev" data-award-slide="prev" aria-label="Previous slide">‹</button>
          <button type="button" class="awards-carousel-arrow next" data-award-slide="next" aria-label="Next slide">›</button>
        </div>
        <div class="awards-carousel-dashes" role="group" aria-label="Hero showcase slides">
          ${slides.map((s, i) => `<button type="button" class="awards-dash-btn" data-award-slide="${i}" aria-pressed="${i === activeSlide}" aria-label="Show ${esc(s.title)}"></button>`).join('')}
        </div>
      </section>

      <section class="awards-intro-head">
        <p class="awards-closing-note">Closing date for applications: December 15th, 2026</p>
        <h1>Awarded Categories for Viewstar Architecture Awards 2026</h1>
        <p class="awards-intro-sub">The World’s Foremost International Distinguished Building, Landscape Architecture, and Urban Infrastructure Awards Program</p>
        <div class="awards-intro-actions">
          <button type="button" class="btn-apply-gold" data-scroll-target="awards-submit-section">Apply Online · Submit Project</button>
          <button type="button" class="btn-outline" data-scroll-target="awards-jury-section">International Jury</button>
          <button type="button" class="btn-outline" data-scroll-target="awards-exhibitions-section">Exhibitions</button>
        </div>

        <div class="awards-floating-filter" id="awards-filter-panel" aria-label="Filter architectural awards">
          ${select('Award', distinctions, awardDistinction, 'award-filter-distinction')}
          ${select('Year', years, awardYear, 'award-filter-year')}
          ${select('Category', categories, awardCategory, 'award-filter-category')}
          ${select('Region', regions, awardRegion, 'award-filter-region')}
          <label class="select-label">
            <span>Search</span>
            <input type="search" id="award-filter-query" value="${esc(awardQuery)}" placeholder="Search Here">
          </label>
          <div class="awards-filter-btns">
            <button type="button" class="btn-gold-filter" data-scroll-target="awards-winners-section">Filter</button>
            <button type="button" class="btn-clear-filter" id="award-reset-inline" data-award-reset="1">Clear</button>
          </div>
        </div>
      </section>

      <section class="awards-categories-section" id="awards-categories-section" aria-label="Awarded architectural categories">
        <div class="awards-bento-grid">
          ${awardCategoriesDirectory.map(cat => `<button type="button" class="awards-bento-card${cat.span === 2 ? ' wide' : ''}" data-jump-award-cat="${esc(cat.filter)}" aria-pressed="${awardCategory === cat.filter}">
            <img src="${esc(cat.img)}" alt="${esc(cat.name)}" loading="lazy">
            <div class="awards-bento-scrim"></div>
            <span class="awards-bento-title">${esc(cat.name)}</span>
            <span class="awards-bento-icon-wrap">${awardCatIcon(cat.icon)}</span>
          </button>`).join('')}
        </div>
      </section>

      <section id="awards-winners-section" class="awards-winners-section">
        <div class="awards-results-head">
          <div>
            <p class="eyebrow" style="color:#9b7320;">Curated Architectural Gallery</p>
            <h2 style="font-family:var(--font-editorial);font-size:clamp(24px,2.8vw,34px);">Winners &amp; Laureates Archive</h2>
          </div>
          <div class="awards-results-meta">
            <span id="award-result-count">Showing ${initialCount} ${initialCount === 1 ? 'awarded project' : 'awarded projects'}</span>
          </div>
        </div>
        <div class="chips" role="group" aria-label="Quick category filter">
          ${categories.map(cat => `<button type="button" class="chip" data-award-category="${esc(cat)}" aria-pressed="${awardCategory === cat}">${esc(cat)}</button>`).join('')}
        </div>
        <div id="awards-gallery" aria-label="Award laureates gallery">
          ${awardsGallery()}
        </div>
      </section>

      <section class="awards-pillars-section" id="awards-jury-section">
        <div class="news-section-rule">
          <h2>International Jury &amp; Evaluation Standards</h2>
          <span>Anonymous Peer Selection</span>
        </div>
        <div class="awards-pillars-grid">
          ${pillars.map(([kicker, heading, copy]) => `<article class="awards-pillar-card">
            <span class="awards-kicker">${esc(kicker)}</span>
            <h3>${esc(heading)}</h3>
            <p>${esc(copy)}</p>
          </article>`).join('')}
        </div>
        <div class="awards-jury-grid">
          ${awardJuryMembers.map(j => `<article class="awards-jury-card">
            <span class="awards-jury-monogram" aria-hidden="true">${esc(j.name.split(' ').filter(w => !w.endsWith('.')).slice(0, 2).map(w => w[0]).join(''))}</span>
            <div>
              <b>${esc(j.name)}</b>
              <small>${esc(j.role)}</small>
              <em>${esc(j.city)}</em>
            </div>
          </article>`).join('')}
        </div>
      </section>

      <section class="awards-exhibitions-section" id="awards-exhibitions-section">
        <div class="news-section-rule">
          <h2>“The City and the World” Touring Exhibitions</h2>
          <span>International Showcase &amp; Monograph</span>
        </div>
        <div class="awards-exhibition-grid">
          ${awardExhibitions.map(ex => `<article class="awards-exhibition-card">
            <div class="awards-ex-top">
              <b>${esc(ex.city)}</b>
              <span>${esc(ex.window)}</span>
            </div>
            <h3>${esc(ex.venue)}</h3>
            <p>${esc(ex.note)}</p>
          </article>`).join('')}
        </div>
      </section>

      <section class="awards-submit-section" id="awards-submit-section">
        <div class="awards-submit-grid">
          <div class="awards-submit-info">
            <p class="awards-kicker">Call for Entries · 2027 Programme</p>
            <h2>Submit a Project for Architectural Recognition</h2>
            <p class="awards-submit-copy">Architects, structural engineers, urban planners, and international construction teams may nominate completed or substantially topped-out buildings and infrastructure projects for jury review.</p>
            <div class="awards-timeline">
              ${timeline.map(([date, title, desc]) => `<div class="awards-tl-row">
                <span class="awards-tl-date">${esc(date)}</span>
                <div><b>${esc(title)}</b><small>${esc(desc)}</small></div>
              </div>`).join('')}
            </div>
          </div>
          <div class="awards-submit-panel">
            <h3>Project Nomination Form</h3>
            <form id="award-entry-form" class="awards-entry-form">
              <label>
                <span>Project Title</span>
                <input type="text" id="award-entry-project" required placeholder="e.g., Central Station Civic Pavilion">
              </label>
              <label>
                <span>Lead Architect / Contractor</span>
                <input type="text" id="award-entry-firm" required placeholder="e.g., Studio &amp; Engineering Partners">
              </label>
              <div class="awards-form-row">
                <label>
                  <span>Category</span>
                  <select id="award-entry-category">
                    ${categories.filter(c => c !== 'All Categories').map(c => `<option>${esc(c)}</option>`).join('')}
                  </select>
                </label>
                <label>
                  <span>City &amp; Country</span>
                  <input type="text" id="award-entry-location" required placeholder="e.g., Zurich, Switzerland">
                </label>
              </div>
              <label>
                <span>Architectural &amp; Engineering Statement</span>
                <textarea id="award-entry-notes" required placeholder="Describe spatial concept, structural innovation, and urban context..."></textarea>
              </label>
              <button type="submit" class="btn-primary" style="width:100%;">Register Project Nomination →</button>
              <p id="award-entry-feedback" class="awards-entry-feedback" hidden></p>
            </form>
            <div id="award-submitted-list">${awardsSubmittedListHtml()}</div>
          </div>
        </div>
      </section>
      <dialog id="award-detail-dialog" class="award-dialog" aria-label="Architectural award citation"></dialog>`;
  }

  // ---------------- Router & Render ----------------
  function render(move = true) {
    const hash = location.hash.replace(/^#\/?/, '');
    const [route, id, subject] = hash.split('/');
    const isHome = !route || route === 'main';
    document.body.classList.toggle('is-home', isHome);
    document.body.classList.toggle('is-awards', route === 'awards');
    document.body.classList.toggle('is-scrolled', window.scrollY > 40);

    const heroEl = $('#hero-home');
    if (heroEl) heroEl.hidden = !isHome;

    let html, tab = 'overview', title = 'Home';
    if (isHome) {
      html = homeBody();
      title = 'Read Reviews & TrustScores Across Global Infrastructure';
    } else if (route === 'projects') { html = projectIndex(); tab = 'projects'; title = 'Projects'; }
    else if (route === 'companies') { html = companyIndex(); tab = 'companies'; title = 'Companies'; }
    else if (route === 'news') { html = newsIndex(); tab = 'news'; title = 'News & Insights'; }
    else if (route === 'awards') { html = awardsPage(); tab = 'awards'; title = 'Architecture Awards'; }
    else if (route === 'reviews') { html = readerReviews.hub(id, subject); tab = 'reviews'; title = 'Reviews'; }
    else if (route === 'about') { html = about(); tab = 'about'; title = 'About'; }
    else if (route === 'project' && projectById[id]) { html = projectPage(projectById[id]); tab = 'projects'; title = projectById[id].name; }
    else if (route === 'company' && companyById[id]) { companyPortfolioPhase = 'all'; html = companyPage(companyById[id]); tab = 'companies'; title = companyById[id].name; }
    else if (route === 'story' && storyById[id]) { html = storyPage(storyById[id]); tab = 'news'; title = storyById[id].title; }
    else {
      title = 'Page not found';
      tab = '';
      html = lead('Viewstar', 'Route not found', 'That address does not match an active project, company profile, or news story.') + '<a class="btn-primary" href="#/">Back to Home</a>';
    }

    main.innerHTML = isHome ? html : `<div class="page-shell${route === 'awards' ? ' is-awards-shell' : ''}"><div class="wrap">${html}</div></div>`;
    if (!isHome) readerReviews.load();
    if (route === 'awards') {
      startAwardCarousel();
      const hero = $('#awards-carousel-hero');
      if (hero) {
        hero.addEventListener('mouseenter', stopAwardCarousel);
        hero.addEventListener('mouseleave', startAwardCarousel);
      }
    } else stopAwardCarousel();
    document.title = isHome ? 'Viewstar — Read Reviews & TrustScores Across Global Infrastructure' : `${title} | Viewstar`;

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
    if (move) {
      window.scrollTo(0, 0);
      if (!isHome) main.focus({ preventScroll: true });
    }
  }

  // ---------------- Event Listeners ----------------
  const heroSearchForm = $('#hero-search-form');
  const heroQueryInput = $('#hero-query-input');
  const heroSearchDropdown = $('#hero-search-results');
  const heroSearchWrap = $('#hero-search-wrap');

  function findCompanyAndProjectMatches(raw) {
    const words = raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return { matchedCompanies: [], matchedProjects: [] };
    const matchedCompanies = companies.filter(c => {
      const hay = [c.name, c.short].join(' ').toLowerCase();
      return words.every(w => hay.includes(w));
    });
    const matchedProjects = portfolioProjects.filter(p => {
      const hay = [p.name, p.companyName, p.companyShort].join(' ').toLowerCase();
      return words.every(w => hay.includes(w));
    });
    return { matchedCompanies, matchedProjects };
  }

  function renderHeroDropdown() {
    if (!heroSearchDropdown || !heroQueryInput) return;
    const raw = heroQueryInput.value.trim();
    if (!raw) {
      heroSearchDropdown.hidden = true;
      heroSearchDropdown.innerHTML = '';
      return;
    }
    const { matchedCompanies, matchedProjects } = findCompanyAndProjectMatches(raw);
    const cos = matchedCompanies.slice(0, 5);
    const projs = matchedProjects.slice(0, 8);
    if (!cos.length && !projs.length) {
      heroSearchDropdown.innerHTML = '<div class="tp-search-empty">No matching company or project found.</div>';
      heroSearchDropdown.hidden = false;
      return;
    }
    heroSearchDropdown.innerHTML =
      (cos.length ? `<div class="tp-search-group-label">Companies</div>` + cos.map(c => `<a class="tp-search-option" role="option" href="#/company/${c.id}"><b>${esc(c.name)}</b><small>Company</small></a>`).join('') : '')
      + (projs.length ? `<div class="tp-search-group-label">Projects</div>` + projs.map(p => `<a class="tp-search-option" role="option" href="#/project/${p.id}"><b>${esc(p.name)}</b><small>${esc(p.companyShort)}</small></a>`).join('') : '');
    heroSearchDropdown.hidden = false;
  }

  if (heroQueryInput) {
    heroQueryInput.addEventListener('input', renderHeroDropdown);
    heroQueryInput.addEventListener('focus', renderHeroDropdown);
    heroQueryInput.addEventListener('keydown', e => {
      if (e.key === 'Escape' && heroSearchDropdown) heroSearchDropdown.hidden = true;
    });
  }

  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', e => {
      e.preventDefault();
      const raw = (heroQueryInput?.value || '').trim();
      if (heroSearchDropdown) heroSearchDropdown.hidden = true;
      registerQuery = raw;
      registerRegion = 'All regions';
      registerCompany = 'All companies';
      registerSector = 'All sectors';
      registerPhase = 'All statuses';
      if (!raw) {
        location.hash = '#/projects';
        return;
      }
      const { matchedCompanies, matchedProjects } = findCompanyAndProjectMatches(raw);
      const norm = raw.toLowerCase();
      const exactCompany = matchedCompanies.find(c => c.name.toLowerCase() === norm || c.short.toLowerCase() === norm);
      if (exactCompany) {
        location.hash = '#/company/' + exactCompany.id;
        return;
      }
      if (matchedProjects.length === 1 && !matchedCompanies.length) {
        location.hash = '#/project/' + matchedProjects[0].id;
        return;
      }
      location.hash = '#/projects';
    });
  }

  document.addEventListener('click', e => {
    if (e.target.id === 'award-detail-dialog') {
      e.target.close();
      return;
    }
    if (heroSearchWrap && !heroSearchWrap.contains(e.target) && heroSearchDropdown) {
      heroSearchDropdown.hidden = true;
    }
    const target = e.target.closest('a,button');
    if (!target) return;

    if (target.matches('.tp-search-option') && heroSearchDropdown) {
      heroSearchDropdown.hidden = true;
    }

    if (target.matches('a[href="#/projects"]')) {
      registerQuery = '';
    }

    if (target.dataset.jumpSector) {
      registerSector = target.dataset.jumpSector;
      registerQuery = '';
      registerRegion = 'All regions';
      registerCompany = 'All companies';
      registerPhase = 'All statuses';
      location.hash = '#/projects';
      return;
    }

    const action = target.dataset.action;
    if (action === 'menu') {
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

    if (target.dataset.scrollTarget) {
      const el = document.getElementById(target.dataset.scrollTarget);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (target.dataset.awardSlide !== undefined) {
      const val = target.dataset.awardSlide;
      if (val === 'prev') goAwardSlide(awardSlideIndex - 1);
      else if (val === 'next') goAwardSlide(awardSlideIndex + 1);
      else goAwardSlide(Number(val) || 0);
      startAwardCarousel();
      return;
    }

    if (target.dataset.awardModal) {
      openAwardModal(target.dataset.awardModal);
      return;
    }

    if (target.dataset.closeAwardModal) {
      const dlg = $('#award-detail-dialog');
      if (dlg) dlg.close();
      return;
    }

    if (target.dataset.awardCategory) {
      awardCategory = target.dataset.awardCategory;
      if ($('#award-filter-category')) $('#award-filter-category').value = awardCategory;
      updateAwardsResults();
      return;
    }

    if (target.dataset.jumpAwardCat) {
      awardYear = 'All Years';
      awardRegion = 'All Regions';
      awardDistinction = 'All Distinctions';
      awardQuery = '';
      awardCategory = target.dataset.jumpAwardCat;
      if ($('#award-filter-year')) $('#award-filter-year').value = awardYear;
      if ($('#award-filter-region')) $('#award-filter-region').value = awardRegion;
      if ($('#award-filter-distinction')) $('#award-filter-distinction').value = awardDistinction;
      if ($('#award-filter-query')) $('#award-filter-query').value = '';
      if ($('#award-filter-category')) $('#award-filter-category').value = awardCategory;
      updateAwardsResults();
      const sec = document.getElementById('awards-winners-section');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (target.dataset.awardReset) {
      awardYear = 'All Years';
      awardCategory = 'All Categories';
      awardRegion = 'All Regions';
      awardDistinction = 'All Distinctions';
      awardQuery = '';
      if ($('#award-filter-year')) $('#award-filter-year').value = awardYear;
      if ($('#award-filter-category')) $('#award-filter-category').value = awardCategory;
      if ($('#award-filter-region')) $('#award-filter-region').value = awardRegion;
      if ($('#award-filter-distinction')) $('#award-filter-distinction').value = awardDistinction;
      if ($('#award-filter-query')) $('#award-filter-query').value = '';
      updateAwardsResults();
      return;
    }

    const name = target.dataset.filter, value = target.dataset.value;
    if (name === 'Project sectors') {
      homeSector = value;
      $('#home-cards').innerHTML = homeCards();
      $('#home-filters').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === target)));
    }
    if (name === 'Company regions') {
      companyRegion = value;
      render(false);
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id === 'award-entry-form') {
      e.preventDefault();
      const project = ($('#award-entry-project')?.value || '').trim();
      const firm = ($('#award-entry-firm')?.value || '').trim();
      const category = ($('#award-entry-category')?.value || '').trim();
      const location = ($('#award-entry-location')?.value || '').trim();
      const notes = ($('#award-entry-notes')?.value || '').trim();
      if (!project || !firm || !location || !notes) return;
      saveAwardSubmission({ project, firm, category, location, notes, status: '2027 Entry Registered', createdAt: new Date().toISOString() });
      e.target.reset();
      const fb = $('#award-entry-feedback');
      if (fb) {
        fb.textContent = `Nomination registered for "${project}".`;
        fb.hidden = false;
      }
      if ($('#award-submitted-list')) $('#award-submitted-list').innerHTML = awardsSubmittedListHtml();
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'award-filter-query') {
      awardQuery = e.target.value;
      updateAwardsResults();
    }
  });

  document.addEventListener('change', e => {
    if (['award-filter-year', 'award-filter-category', 'award-filter-region', 'award-filter-distinction'].includes(e.target.id)) {
      awardYear = $('#award-filter-year').value;
      awardCategory = $('#award-filter-category').value;
      awardRegion = $('#award-filter-region').value;
      awardDistinction = $('#award-filter-distinction').value;
      updateAwardsResults();
      return;
    }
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

  window.addEventListener('scroll', () => {
    document.body.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    render();
  });

  (async function init() {
    await readerReviews.refreshCache();
    render(false);
  })();
})();
