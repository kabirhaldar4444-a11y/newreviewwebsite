const readerReviews = (function () {
  'use strict';

  const names = {
    customer: Object.fromEntries(portfolioProjects.map(p => [p.id, p.name])),
    employee: Object.fromEntries(companies.map(c => [c.id, c.name]))
  };
  const metaByKey = {
    customer: Object.fromEntries(portfolioProjects.map(p => [p.id, { label: p.name, sub: `${p.companyShort} · ${p.location}`, flag: p.flag || '' }])),
    employee: Object.fromEntries(companies.map(c => [c.id, { label: c.name, sub: `${c.country} · ${c.region}`, flag: c.flag || '' }]))
  };

  const titles = {
    all: 'All project & workforce reviews',
    customer: 'Project & stakeholder reviews',
    employee: 'Engineering & workforce reviews'
  };

  const STAR_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';

  const seedReviews = [
    {
      id: 'seed-1',
      kind: 'customer',
      subject: 'vinci-4',
      displayName: 'Camille Laurent · Tunnel Systems Lead, Lyon',
      rating: 5,
      body: 'Lyon–Turin Railway Tunnel excavation drives and safety-adit logistics show disciplined alpine geotechnical control across French–Italian JV sections.',
      mine: false,
      createdAt: '2026-12-08T10:15:00.000Z'
    },
    {
      id: 'seed-2',
      kind: 'customer',
      subject: 'acciona-1',
      displayName: 'Liam Henderson · Rail Corridor Planner, Brisbane',
      rating: 5,
      body: 'Logan and Gold Coast Faster Rail’s AUD 5.75B scope directly addresses South East Queensland bottleneck stations and level crossing delays.',
      mine: false,
      createdAt: '2026-12-06T14:20:00.000Z'
    },
    {
      id: 'seed-3',
      kind: 'customer',
      subject: 'alec-3',
      displayName: 'Tariq Al-Hashimi · Mission-Critical MEP, Abu Dhabi',
      rating: 5,
      body: 'Stargate Data Centre’s 200 MW cooling plant architecture and modular electrical skids set a high benchmark for hyperscale delivery in the Gulf.',
      mine: false,
      createdAt: '2026-12-04T09:40:00.000Z'
    },
    {
      id: 'seed-4',
      kind: 'employee',
      subject: 'vinci',
      displayName: 'Marc Dubois · Senior Bridge Engineer, Paris',
      rating: 5,
      body: 'Strong technical autonomy across European motorway bridges, HS2 viaduct packages, and major hospital design-builds.',
      mine: false,
      createdAt: '2026-12-01T16:05:00.000Z'
    },
    {
      id: 'seed-5',
      kind: 'customer',
      subject: 'besix-4',
      displayName: 'Nadia Al-Qasimi · Cultural Architect, Abu Dhabi',
      rating: 5,
      body: 'Guggenheim Abu Dhabi’s cantilevered exhibition cones and coastal durability envelope on Saadiyat Island demonstrate world-class structural engineering.',
      mine: false,
      createdAt: '2026-11-28T11:30:00.000Z'
    },
    {
      id: 'seed-6',
      kind: 'customer',
      subject: 'built-1',
      displayName: 'Sophie Chen · Timber Structural QA, Sydney',
      rating: 5,
      body: 'Atlassian Central’s hybrid-timber and steel exoskeleton integration next to Sydney Central Station is an impressive urban construction showcase.',
      mine: false,
      createdAt: '2026-11-25T08:50:00.000Z'
    },
    {
      id: 'seed-7',
      kind: 'customer',
      subject: 'obayashi-1',
      displayName: 'Kenji Takahashi · Marine Geotechnical Advisor, Osaka',
      rating: 4,
      body: 'Osaka Integrated Resort site preparation on Yumeshima Island carefully balances deep reclaimed-soil piling with seismic resilience.',
      mine: false,
      createdAt: '2026-11-20T13:10:00.000Z'
    },
    {
      id: 'seed-8',
      kind: 'employee',
      subject: 'acciona',
      displayName: 'Elena Morales · TBM Project Controls, Sydney',
      rating: 5,
      body: 'Seamless cross-border collaboration between Madrid engineering specialists and Australian metro and transmission delivery teams.',
      mine: false,
      createdAt: '2026-11-16T07:45:00.000Z'
    },
    {
      id: 'seed-9',
      kind: 'customer',
      subject: 'asgc-2',
      displayName: 'Omar Farooq · Civic Design Reviewer, Dubai',
      rating: 5,
      body: 'Mohammed Bin Rashid Library’s cantilevered book-shaped roof and waterfront public plazas remain standout examples of completed civic construction.',
      mine: false,
      createdAt: '2026-11-12T15:20:00.000Z'
    },
    {
      id: 'seed-10',
      kind: 'customer',
      subject: 'shimizu-5',
      displayName: 'Cheryl Tan · Hospitality Sustainability Lead, Singapore',
      rating: 5,
      body: 'Pan Pacific Orchard’s stacked biophilic sky-gardens deliver natural cross-ventilation and lush shading in the middle of Orchard Road.',
      mine: false,
      createdAt: '2026-11-08T18:00:00.000Z'
    },
    {
      id: 'seed-11',
      kind: 'employee',
      subject: 'kajima',
      displayName: 'Haruto Sato · Structural R&D, Tokyo',
      rating: 5,
      body: 'Kajima’s seismic damping innovation and BIM coordination on Tokyo skyscrapers and Singapore civic hubs provide deep engineering mentorship.',
      mine: false,
      createdAt: '2026-11-04T12:10:00.000Z'
    },
    {
      id: 'seed-12',
      kind: 'customer',
      subject: 'el-seif-6',
      displayName: 'Faisal Al-Harbi · Operations Consultant, Riyadh',
      rating: 4,
      body: 'Qiddiya Aquarabia Water Park’s SAR 2.8B completion brings large-scale hydraulic rides and desert shade canopies together cleanly.',
      mine: false,
      createdAt: '2026-10-29T10:00:00.000Z'
    }
  ];

  const storageKey = 'brickscore-reviews-static-v1';
  let currentPage = 1;
  let selectedRating = '';
  let cachedAll = loadAll();

  function loadAll() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { /* ignore */ }
    return seedReviews.slice();
  }

  function saveAll(items) {
    cachedAll = items;
    try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch { /* ignore */ }
  }

  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const option = (value, label, active) => `<option value="${esc(value)}" ${active ? 'selected' : ''}>${esc(label)}</option>`;

  function verdictLabel(score) {
    const n = Number(score);
    if (!n) return 'No reviews yet';
    if (n >= 4.5) return 'Excellent';
    if (n >= 3.8) return 'Great';
    if (n >= 2.8) return 'Average';
    if (n >= 1.8) return 'Poor';
    return 'Bad';
  }

  function tpStars(score, size = '') {
    const num = Math.min(5, Math.max(0, Number(score) || 0));
    const filledCount = Math.round(num);
    const tier = Math.max(1, Math.min(5, filledCount || 1));
    const cls = size ? `tp-stars tier-${tier} ${size}` : `tp-stars tier-${tier}`;
    return `<span class="${cls}" aria-label="${num ? num + ' out of 5 stars' : 'Unrated'}">`
      + [1, 2, 3, 4, 5].map(i => `<span class="tp-star-box ${i <= filledCount ? 'filled' : ''}">${STAR_SVG}</span>`).join('')
      + `</span>`;
  }

  function initials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'BS';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function splitAuthor(displayName, fallback) {
    const raw = String(displayName || '').trim();
    if (!raw) return { author: fallback, loc: '' };
    const idx = raw.indexOf(' · ');
    if (idx === -1) return { author: raw, loc: '' };
    return { author: raw.slice(0, idx), loc: raw.slice(idx + 3) };
  }

  function getStatsFor(kind, subject) {
    const list = cachedAll.filter(r => (!kind || kind === 'all' || r.kind === kind) && (!subject || r.subject === subject));
    if (!list.length) return { count: 0, avg: null };
    const sum = list.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    return { count: list.length, avg: (sum / list.length).toFixed(1) };
  }

  function getCompanyTrustScore(companyId) {
    const projectIds = new Set(portfolioProjects.filter(p => p.companyId === companyId).map(p => p.id));
    const related = cachedAll.filter(r =>
      (r.kind === 'employee' && r.subject === companyId) ||
      (r.kind === 'customer' && projectIds.has(r.subject))
    );
    if (!related.length) return { count: 0, avg: '4.7', synthetic: true };
    const sum = related.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    return { count: related.length, avg: (sum / related.length).toFixed(1), synthetic: false };
  }

  async function refreshCache() {
    cachedAll = loadAll();
    return cachedAll;
  }

  function reviewCard(item) {
    const fallbackAuthor = item.kind === 'customer' ? 'Project stakeholder' : 'Contractor staff';
    const { author, loc } = splitAuthor(item.displayName, fallbackAuthor);
    const meta = metaByKey[item.kind]?.[item.subject] || { label: names[item.kind]?.[item.subject] || item.subject, sub: '', flag: '' };
    const targetHref = `#/${item.kind === 'employee' ? 'company' : 'project'}/${esc(item.subject)}`;
    const kindLabel = item.kind === 'employee' ? 'Workforce' : 'Project';
    const dateStr = item.createdAt ? item.createdAt.slice(0, 10) : '2026-12-09';
    return `<article class="reader-card">
      <div class="review-topline">
        <div class="review-author-wrap">
          <span class="review-avatar" aria-hidden="true">${esc(initials(author))}</span>
          <div class="review-author-info">
            <strong>${esc(author)}</strong>
            <small>${loc ? esc(loc) + ' · ' : ''}${esc(dateStr)}</small>
          </div>
        </div>
        <span class="tp-verified-tag">✓ Verified</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        ${tpStars(item.rating)}
        <span class="review-kind-pill ${item.kind}">${kindLabel}</span>
      </div>
      <p class="review-text">“${esc(item.body)}”</p>
      <div class="review-card-foot">
        <a class="review-subject-pill" href="${targetHref}">
          <span>${meta.flag ? esc(meta.flag) + ' ' : ''}${esc(meta.label)}</span>
          ${meta.sub ? `<small>${esc(meta.sub)}</small>` : ''}
        </a>
        ${item.mine ? `<button type="button" class="inline-link" data-delete-review="${esc(item.id)}" style="color:#ff3722;font-size:12px;">Delete</button>` : ''}
      </div>
    </article>`;
  }

  function strip(kind, subject = '') {
    const desc = kind === 'employee'
      ? 'Workforce & engineering delivery reviews for ' + esc(names.employee[subject] || 'covered contractors') + '.'
      : (kind === 'all'
        ? 'Verified TrustScore ratings across all 83 projects and 13 international contractors.'
        : 'Stakeholder, commuter, and site delivery reviews for this project record.');
    return `<section class="reader-panel" data-kind="${kind}" data-subject="${esc(subject)}">
      <div class="reader-head">
        <div>
          <p class="eyebrow">TrustScore Reviews</p>
          <h2>${titles[kind] || titles.all}</h2>
          <p>${desc}</p>
        </div>
        <div class="review-action">
          <button type="button" class="btn-primary" data-open-review="${esc(kind === 'all' ? 'customer' : kind)}:${esc(subject)}">Write a review</button>
        </div>
      </div>
      <div class="review-content" aria-live="polite"></div>
    </section>`;
  }

  function hub(kind = 'all', subject = '') {
    selectedRating = '';
    if (kind !== 'customer' && kind !== 'employee') kind = 'all';
    if (kind === 'all' || !Object.hasOwn(names[kind], subject)) subject = '';
    const selectedVal = subject && kind !== 'all' ? `${kind}:${subject}` : '';
    return `<div class="reviews-hero-banner">
        <div class="reviews-banner-row">
          <div class="page-lead" style="margin-bottom:0;">
            <p class="eyebrow">TrustScore Directory</p>
            <h1>Reviews &amp; Ratings</h1>
            <p class="lead-deck">Filter verified project and contractor workforce reviews by TrustScore tier or add a new review.</p>
          </div>
          <div class="community-filters">
            <label class="select-label">
              <span>Review Type</span>
              <select id="review-kind-filter">
                ${option('all', 'All reviews', kind === 'all')}
                ${option('customer', 'Project & Stakeholder', kind === 'customer')}
                ${option('employee', 'Contractor Workforce', kind === 'employee')}
              </select>
            </label>
            <label class="select-label">
              <span>Project or Company</span>
              <select id="review-subject-filter">
                ${option('', 'All projects & contractors', !selectedVal)}
                <optgroup label="Projects (83)">
                  ${Object.entries(names.customer).map(([id, name]) => option('customer:' + id, name, selectedVal === 'customer:' + id)).join('')}
                </optgroup>
                <optgroup label="Contractors (13)">
                  ${Object.entries(names.employee).map(([id, name]) => option('employee:' + id, name, selectedVal === 'employee:' + id)).join('')}
                </optgroup>
              </select>
            </label>
          </div>
        </div>
      </div>
      ${strip(kind, subject)}`;
  }

  function load(page = 1) {
    const panel = document.querySelector('.reader-panel');
    if (!panel) return;
    currentPage = page;
    const { kind, subject } = panel.dataset;
    const content = panel.querySelector('.review-content');

    const bySubject = cachedAll.filter(r => (kind === 'all' || r.kind === kind) && (!subject || r.subject === subject));
    const filtered = selectedRating ? bySubject.filter(r => String(r.rating) === String(selectedRating)) : bySubject;
    const size = 6;
    const start = (page - 1) * size;
    const avgRating = bySubject.length
      ? (bySubject.reduce((sum, r) => sum + Number(r.rating || 0), 0) / bySubject.length).toFixed(1)
      : null;

    const distCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    bySubject.forEach(r => {
      const k = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 3)));
      distCounts[k]++;
    });

    const totalCount = bySubject.length;
    const avg = avgRating || '—';
    const distBox = `<div class="tp-dist-box">
      <div class="tp-dist-score">
        <b>${avg}</b>
        <span>${verdictLabel(avgRating)}</span>
        ${tpStars(avgRating || 0, 'lg')}
        <small>Based on ${totalCount} ${totalCount === 1 ? 'review' : 'reviews'} ${selectedRating ? `· <button type="button" class="inline-link" data-rate-filter="" style="font-size:12px;">Clear ${selectedRating}★ filter</button>` : ''}</small>
      </div>
      <div class="tp-bars" role="group" aria-label="Filter by star rating">
        ${[5, 4, 3, 2, 1].map(star => {
          const count = distCounts[star] || 0;
          const pct = totalCount ? Math.round((count / totalCount) * 100) : 0;
          const isActive = selectedRating === String(star);
          return `<button type="button" class="tp-bar-row ${isActive ? 'is-active' : ''}" data-rate-filter="${isActive ? '' : star}">
            <span>${star}-star</span>
            <span class="tp-bar-track"><span class="tp-bar-fill" style="width:${pct}%"></span></span>
            <span style="text-align:right;color:var(--tp-muted);">${pct}%</span>
          </button>`;
        }).join('')}
      </div>
    </div>`;

    if (!totalCount) {
      content.innerHTML = distBox + `<div class="review-empty">
        <strong>No reviews recorded for this entry yet</strong>
        <p style="color:var(--tp-subtext);margin-top:6px;">Be the first to share a verified project or contractor review.</p>
      </div>`;
    } else {
      const items = filtered.slice(start, start + size);
      const last = Math.max(1, Math.ceil(filtered.length / size));
      content.innerHTML = distBox
        + (items.length
          ? `<div class="reader-grid">${items.map(reviewCard).join('')}</div>`
          : `<div class="review-empty"><strong>No ${selectedRating}-star reviews yet</strong><p style="color:var(--tp-subtext);margin-top:6px;">Click another star bar above or write a review.</p></div>`)
        + (last > 1 ? `<div class="pagination">
          ${page > 1 ? '<button type="button" class="chip" data-review-action="previous">← Previous</button>' : ''}
          <span>Page ${page} of ${last}</span>
          ${page < last ? '<button type="button" class="chip" data-review-action="next">Next →</button>' : ''}
        </div>` : '');
    }
  }

  function populateSubjectSelect(kind, preselect = '') {
    const sel = document.getElementById('rev-subject');
    if (!sel) return;
    const entries = Object.entries(names[kind] || names.customer);
    sel.innerHTML = entries.map(([id, label]) => option(id, label, id === preselect)).join('');
  }

  function openDialog(kind = 'customer', subject = '') {
    const dlg = document.getElementById('review-dialog');
    if (!dlg) return;
    const kindSel = document.getElementById('rev-kind');
    const resolvedKind = kind === 'employee' ? 'employee' : 'customer';
    kindSel.value = resolvedKind;
    populateSubjectSelect(resolvedKind, subject);
    document.getElementById('rev-body').value = '';
    dlg.showModal();
  }

  async function submitReview(payload) {
    const item = {
      id: 'rev-' + Date.now(),
      kind: payload.kind === 'employee' ? 'employee' : 'customer',
      subject: payload.subject,
      displayName: payload.displayName,
      rating: Number(payload.rating),
      body: payload.body,
      mine: true,
      createdAt: new Date().toISOString()
    };
    saveAll([item, ...cachedAll]);
    return item;
  }

  function deleteReview(id) {
    saveAll(cachedAll.filter(r => r.id !== id));
    load(1);
  }

  document.addEventListener('change', e => {
    if (e.target.id === 'review-subject-filter') {
      const v = e.target.value;
      location.hash = v ? '#/reviews/' + v.replace(':', '/') : '#/reviews';
    } else if (e.target.id === 'review-kind-filter') {
      const k = e.target.value;
      location.hash = k === 'all' ? '#/reviews' : '#/reviews/' + k;
    } else if (e.target.id === 'rev-kind') {
      populateSubjectSelect(e.target.value);
    }
  });

  document.addEventListener('click', e => {
    const rateBtn = e.target.closest('[data-rate-filter]');
    if (rateBtn) {
      selectedRating = rateBtn.dataset.rateFilter;
      load(1);
      return;
    }
    const starBtn = e.target.closest('#rev-stars [data-rate]');
    if (starBtn) {
      document.querySelectorAll('#rev-stars .star-btn').forEach(b => b.setAttribute('aria-pressed', String(b === starBtn)));
      return;
    }
    const openBtn = e.target.closest('[data-open-review]');
    if (openBtn) {
      const [k, s] = openBtn.dataset.openReview.split(':');
      openDialog(k || 'customer', s || '');
      return;
    }
    const delBtn = e.target.closest('[data-delete-review]');
    if (delBtn) {
      deleteReview(delBtn.dataset.deleteReview);
      return;
    }
    const act = e.target.closest('[data-review-action]');
    if (act) {
      const a = act.dataset.reviewAction;
      if (a === 'previous') load(Math.max(1, currentPage - 1));
      else if (a === 'next') load(currentPage + 1);
      else if (a === 'retry') load(currentPage);
    }
  });

  return {
    hub,
    strip,
    load,
    openDialog,
    submitReview,
    refreshCache,
    getStatsFor,
    getCompanyTrustScore,
    tpStars,
    verdictLabel,
    reviewCard,
    getAll: () => cachedAll
  };
})();
