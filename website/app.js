(() => {
  const PAGES = [
    { file: 'index.html', label: 'Overview' },
    { file: 'plain-language.html', label: 'Plain Language' },
    { file: 'start-here.html', label: 'Start Here' },
    { file: 'observer-research.html', label: 'Research I · Observer Mathematics' },
    { file: 'research-lineage.html', label: 'Research Lineage' },
    { file: 'research-map.html', label: 'Research II · Bridge Map' },
    { file: 'measurement-science.html', label: 'Research III · Measurement Science' },
    { file: 'research-iv.html', label: 'Research IV: Consciousness Robotics & Physical AI' },
    { file: 'physics-mathematics.html', label: 'Physics & Math' },
    { file: 'visual-atlas.html', label: 'Visual Atlas' },
    { file: 'sources.html', label: 'Sources' },
    { file: 'laboratory.html', label: 'Laboratory' },
    { file: 'neural-interfaces.html', label: 'Neural interfaces' },
    { file: 'publications.html', label: 'Publications' },
    { file: 'research-ii-paper.html', label: 'Research II-A' },
    { file: 'research-ii-c-paper.html', label: 'Research II-C' },
    { file: 'research-iv-frontier.html', label: 'Physical AI Frontier' },
    { file: 'research-iv-literature.html', label: 'Physical AI Literature' },
    { file: 'implementation.html', label: 'Implementation Guide' },
    { file: 'about.html', label: 'About the Researcher' },
  ];

  const NAV_GROUPS = [
    {
      label: 'Research',
      className: 'research-menu',
      items: [
        {
          file: 'observer-research.html',
          kicker: 'Research I',
          label: 'Observer mathematics',
          description: 'Spacetime, causal access, observer readouts, metrics, interventions, and robustness.',
        },
        {
          file: 'research-lineage.html',
          kicker: 'Scientific handoff',
          label: 'Research lineage',
          description: 'The handoff from physical observer mathematics to bridge testing and then to measurement science.',
        },
        {
          file: 'research-map.html',
          kicker: 'Research II',
          label: 'Bridge theorem map',
          description: 'The current physical-to-experiential test architecture through P100.',
        },
        {
          file: 'measurement-science.html',
          kicker: 'Research III',
          label: 'Consciousness measurement science',
          description: 'Multimodal inference, causal tests, phenomenal structure, calibration, and explicit uncertainty.',
        },
        {
          file: 'research-iv.html',
          kicker: 'Research IV',
          label: 'Consciousness Robotics & Physical AI',
          description: 'Embodied intelligence, causal self-modeling, metacognition and independent safety assurance.',
        },
        {
          file: 'research-v.html',
          kicker: 'Research V',
          label: 'TopoConscious AI',
          description: 'Proposed topology-aware decoding and embodied agency, with interactive mathematical models.',
        },
        {
          file: 'research-vi.html',
          kicker: 'Research VI',
          label: 'Beyond Spacetime',
          description: 'Higher-dimensional geometry, decoherence, conscious agency and observer accessibility.',
        },
        {
          file: 'physics-mathematics.html',
          kicker: 'Foundations',
          label: 'Physics & mathematics',
          description: 'The physical, information-theoretic, statistical, and quantum foundations used by Research II.',
        },
        {
          file: 'research-iv-frontier.html',
          kicker: 'Formal research',
          label: 'Physical AI frontier',
          description: 'Embodied dynamics, causal self-models, and independent assurance.',
        },
        {
          file: 'research-iv-literature.html',
          kicker: 'Literature',
          label: 'Physical AI literature',
          description: 'Robotics, control, and the evidence behind embodied intelligence.',
        },
      ],
    },
    {
      label: 'Explore',
      className: 'explore-menu',
      items: [
        {
          file: 'plain-language.html',
          kicker: 'Orientation',
          label: 'Plain language',
          description: 'An accessible introduction to the research questions.',
        },
        {
          file: 'neural-interfaces.html',
          kicker: 'Research agenda',
          label: 'Neuroscience and neural interfaces',
          description: 'Recording, decoding, perturbation, and a proposed comparison of self-models.',
        },
        {
          file: 'visual-atlas.html',
          kicker: 'Figures',
          label: 'Visual atlas',
          description: 'Browse the theorem figures and computational visual record.',
        },
        {
          file: 'sources.html',
          kicker: 'Provenance',
          label: 'Sources',
          description: 'Follow equations, references, provenance records, and citation boundaries.',
        },
        {
          file: 'research-ii-paper.html',
          kicker: 'Manuscript guide',
          label: 'Research II-A',
          description: 'Physical sufficiency, measurement robustness, and finite-data certification.',
        },
        {
          file: 'research-ii-c-paper.html',
          kicker: 'Manuscript guide',
          label: 'Research II-C',
          description: 'Adaptive evidence and sequential e-processes.',
        },
        {
          file: 'implementation.html',
          kicker: 'Reproducibility',
          label: 'Implementation guide',
          description: 'Follow the proofs, code, tests, and visual results.',
        },
        {
          file: 'about.html',
          kicker: 'Researcher',
          label: 'About the researcher',
          description: 'The questions and research experience behind the program.',
        },
      ],
    },
  ];

  const REPO = 'https://github.com/MahsaKeikha/mathematical-consciousness-bridge';
  const OBSERVER_REPO = 'https://github.com/MahsaKeikha/spatiotemporal-observer-math';
  const MEASUREMENT_REPO = 'https://github.com/MahsaKeikha/consciousness-measurement-science';

  const propositionLinks = {
    19: `${REPO}/blob/main/docs/proposition_19_fundamental_physical_sufficiency.md`,
    71: `${REPO}/blob/main/docs/proposition_71_target_provenance_noncircularity.md`,
    72: `${REPO}/blob/main/docs/proposition_72_target_measurement_channel_robustness.md`,
    73: `${REPO}/blob/main/docs/proposition_73_target_channel_identifiability.md`,
    74: `${REPO}/blob/main/docs/proposition_74_finite_sample_target_channel_recovery.md`,
    75: `${REPO}/blob/main/docs/proposition_75_target_model_adequacy_overidentification.md`,
    76: `${REPO}/blob/main/docs/proposition_76_finite_sample_target_model_adequacy.md`,
    77: `${REPO}/blob/main/docs/proposition_77_full_law_model_set_separation.md`,
    78: `${REPO}/blob/main/docs/proposition_78_certified_continuous_model_separation.md`,
    79: `${REPO}/blob/main/docs/proposition_79_certified_sampling_radius.md`,
    80: `${REPO}/blob/main/docs/proposition_80_simplex_coupled_model_separation.md`,
    81: `${REPO}/blob/main/docs/proposition_81_projection_event_model_separation.md`,
    82: `${REPO}/blob/main/docs/proposition_82_exact_nested_projection_contrast.md`,
    83: `${REPO}/blob/main/docs/proposition_83_exact_projection_parity.md`,
    84: `${REPO}/blob/main/docs/proposition_84_exact_projection_parity_contrast.md`,
  };

  function currentFile() {
    const file = window.location.pathname.split('/').pop();
    return file || 'index.html';
  }

  function createNavImage(file, lazy = false) {
    const image = document.createElement('img');
    image.className = 'nav-art';
    image.src = `assets/nav/${file.replace(/\.html$/, '')}.webp`;
    image.alt = '';
    image.width = 240;
    image.height = 136;
    image.decoding = 'async';
    if (lazy) image.loading = 'lazy';
    return image;
  }

  function createSimpleNavLink(file, label, current) {
    const link = document.createElement('a');
    link.href = file;
    link.append(createNavImage(file), label);
    link.className = 'top-level-link';
    if (file === current) link.setAttribute('aria-current', 'page');
    return link;
  }

  function createDropdown(group, current) {
    const details = document.createElement('details');
    details.className = `nav-dropdown ${group.className}`;
    if (group.items.some((item) => item.file === current)) {
      details.classList.add('contains-current');
    }

    const summary = document.createElement('summary');
    summary.className = 'nav-dropbtn';
    summary.append(createNavImage(group.items[0].file), group.label);
    summary.setAttribute('aria-label', `${group.label} navigation`);
    details.append(summary);

    const menu = document.createElement('div');
    menu.className = 'nav-dropdown-menu';
    group.items.forEach((item) => {
      const link = document.createElement('a');
      link.href = item.file;
      link.className = 'nav-dropdown-item';
      if (item.file === current) link.setAttribute('aria-current', 'page');
      link.innerHTML = `<div class="nav-card-copy"><span>${item.kicker}</span><strong>${item.label}</strong><small>${item.description}</small></div>`;
      link.prepend(createNavImage(item.file, true));
      menu.append(link);
    });
    details.append(menu);
    return details;
  }

  function ensureNavigation() {
    const topbar = document.querySelector('.topbar');
    if (!topbar) return;

    let nav = topbar.querySelector('nav');
    if (!nav) {
      nav = document.createElement('nav');
      topbar.append(nav);
    }

    nav.setAttribute('aria-label', 'Main navigation');
    nav.replaceChildren();
    const file = currentFile();
    nav.append(createSimpleNavLink('index.html', 'Overview', file));
    nav.append(createSimpleNavLink('start-here.html', 'Start Here', file));
    nav.append(createDropdown(NAV_GROUPS[0], file));
    nav.append(createSimpleNavLink('laboratory.html', 'Laboratory', file));
    nav.append(createSimpleNavLink('publications.html', 'Publications', file));
    nav.append(createDropdown(NAV_GROUPS[1], file));

    const repo = document.createElement('a');
    repo.href = REPO;
    repo.append(createNavImage('sources.html'), 'GitHub');
    repo.className = 'external-nav top-level-link';
    nav.append(repo);

    let button = topbar.querySelector('.nav-toggle');
    if (!button) {
      button = document.createElement('button');
      button.className = 'nav-toggle';
      button.type = 'button';
      button.textContent = 'Menu';
      topbar.insertBefore(button, nav);
    }
    nav.id = 'main-navigation';
    button.setAttribute('aria-label', 'Toggle navigation');
    button.setAttribute('aria-controls', nav.id);
    button.setAttribute('aria-expanded', 'false');
    topbar.classList.add('has-illustrated-nav');

    button.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
      }),
    );

    document.addEventListener('click', (event) => {
      nav.querySelectorAll('.nav-dropdown[open]').forEach((dropdown) => {
        if (!dropdown.contains(event.target)) dropdown.removeAttribute('open');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      nav.querySelectorAll('.nav-dropdown[open]').forEach((dropdown) => dropdown.removeAttribute('open'));
    });
  }

  function addBreadcrumbs() {
    const main = document.querySelector('main');
    if (!main || main.querySelector('.breadcrumbs')) return;
    const file = currentFile();
    const current = PAGES.find((page) => page.file === file) || PAGES[0];
    if (current.file === 'index.html') return;

    const trail = document.createElement('nav');
    trail.className = 'breadcrumbs';
    trail.setAttribute('aria-label', 'Breadcrumb');
    trail.innerHTML = `<a href="index.html">Overview</a><span aria-hidden="true">/</span><span>${current.label}</span>`;
    main.insertBefore(trail, main.firstChild);
  }

  function addLineageCallout() {
    const file = currentFile();
    if (!['index.html', 'start-here.html', 'research-map.html'].includes(file)) return;
    const main = document.querySelector('main');
    const hero = main?.querySelector('.hero');
    if (!main || !hero || main.querySelector('.lineage-callout, #research-programs')) return;

    const section = document.createElement('section');
    section.className = 'lineage-callout';
    section.innerHTML = `
      <div class="lineage-callout-copy">
        <p class="eyebrow">Four connected research stages</p>
        <h2>From physical observer identification to bridge tests to consciousness measurement</h2>
        <p><strong>Research I: Spatiotemporal Observer Mathematics</strong> identifies and tests the physical observer subsystem. <strong>Research II: Mathematical Consciousness Bridge</strong> asks what a physical-to-experiential claim must survive before it is scientifically defensible. <strong>Research III: Consciousness Measurement Science</strong> then asks what can actually be identified, bounded, predicted, or falsified about experiential targets from multimodal evidence under explicit assumptions. <strong>Research IV</strong> extends these foundations into embodied intelligence and safe physical autonomy.</p>
      </div>
      <div class="lineage-callout-actions">
        <a class="lineage-mini-card" href="observer-research.html"><span>Research I</span><strong>Spatiotemporal Observer Mathematics</strong><small>Physical observer architecture →</small></a>
        <a class="lineage-mini-card" href="research-map.html"><span>Research II</span><strong>Mathematical Consciousness Bridge</strong><small>Bridge-test program through P100 →</small></a>
        <a class="lineage-mini-card current" href="measurement-science.html"><span>Research III</span><strong>Consciousness Measurement Science</strong><small>Multimodal measurement program →</small></a>
        <a class="lineage-mini-card" href="research-lineage.html"><span>Research lineage</span><strong>See the full scientific handoff</strong><small>What carries forward and what remains open →</small></a>
      </div>`;
    hero.insertAdjacentElement('afterend', section);
  }

  function addReaderTrail() {
    const main = document.querySelector('main');
    if (!main || main.querySelector('.reader-trail')) return;
    const file = currentFile();
    const index = PAGES.findIndex((page) => page.file === file);
    if (index < 0) return;

    const trail = document.createElement('section');
    trail.className = 'reader-trail';
    const previous = PAGES[index - 1];
    const next = PAGES[index + 1];

    const card = (href, image, kicker, label) => `
      <a class="trail-card" href="${href}">
        <img src="assets/research-art/${image}.webp" alt="" width="830" height="465" loading="lazy" decoding="async">
        <div class="trail-card-copy"><span>${kicker}</span><strong>${label}</strong></div>
      </a>`;
    const previousHtml = previous
      ? card(previous.file, previous.file.replace(/\.html$/, ''), 'Previous', previous.label)
      : card(OBSERVER_REPO, 'worldtube-handoff', 'Research I', 'Observer Mathematics');
    const nextHtml = next
      ? card(next.file, next.file.replace(/\.html$/, ''), 'Next', next.label)
      : card(MEASUREMENT_REPO, 'measurement-science', 'Research III', 'Measurement Science Repository');

    const includesLineage = [file, previous?.file, next?.file].includes('research-lineage.html');
    const featured = includesLineage
      ? card('visual-atlas.html', 'visual-atlas', 'Visual atlas', 'Browse research figures')
      : card('research-lineage.html', 'scientific-handoff', 'Research lineage', 'How the four programs connect');

    trail.classList.add('reader-trail-illustrated');
    trail.innerHTML = `
      <div class="reader-trail-head">
        <h2>Continue exploring</h2>
      </div>
      <div class="reader-trail-grid">
        ${previousHtml}
        ${featured}
        ${nextHtml}
      </div>`;
    main.append(trail);
  }

  function addResearchTwoVisuals() {
    if (currentFile() !== 'index.html') return;

    const overview = document.querySelector('#research-ii-overview');
    const overviewHead = overview?.querySelector('.section-head');
    if (overview && overviewHead && !overview.querySelector('.research-ii-figure-card')) {
      const figure = document.createElement('div');
      figure.className = 'figure-card research-ii-figure-card';
      figure.innerHTML = `
        <a href="research-ii-sufficiency-falsification-overview.svg" aria-label="Open the full Research II sufficiency and falsification architecture figure">
          <img loading="lazy" decoding="async" src="research-ii-sufficiency-falsification-overview.svg" alt="Research II testing architecture showing a declared physical or computational descriptor, an independently defined target, descriptor-equivalent cases, and falsification when the target distinguishes cases the declared description treats as equivalent" />
        </a>
        <div>
          <p class="eyebrow">Research II testing architecture</p>
          <h3>Declare the description → define the target independently → compare equivalent cases → try to falsify sufficiency</h3>
          <p>Research II reformulates a broad bridge claim as a falsification problem. A theory must first declare the physical or computational description it claims is sufficient. The target is then defined through an independent measurement route, so the answer is not built into the test itself.</p>
          <p>The framework then compares cases that are equivalent under the declared description. If the independently defined target still distinguishes those cases in a way the model forbids, the sufficiency claim is rejected for that descriptor. If no such separation is found, the descriptor remains compatible with the current evidence, but it is not thereby confirmed as the true theory.</p>
          <p><a href="research-map.html">Open the complete Research II testing map →</a></p>
        </div>`;
      overviewHead.insertAdjacentElement('afterend', figure);
    }

    const frontier = document.querySelector('#p100-frontier');
    const frontierHead = frontier?.querySelector('.section-head');
    if (frontier && frontierHead && !frontier.querySelector('.p100-figure-card')) {
      const figure = document.createElement('div');
      figure.className = 'figure-card p100-figure-card';
      figure.innerHTML = `
        <a href="p100-anytime-valid-sequence-overview.svg" aria-label="Open the plain-language P100 anytime-valid sequence overview">
          <img loading="lazy" decoding="async" src="p100-anytime-valid-sequence-overview.svg" alt="P100 diagram showing past information, a frozen next-round plan, fresh certification data, a valid e-value, a predictable stake, multiplicative evidence accumulation, and anytime-valid threshold crossing" />
        </a>
        <div>
          <p class="eyebrow">P100 sequential evidence architecture</p>
          <h3>Past information → freeze the next-round plan → collect fresh certification data → accumulate valid evidence → stop at the first justified crossing</h3>
          <p>P100 extends the Research II testing program from a single protected certification round to a sequence of fresh rounds. The next plan may adapt to past results, but current certification data cannot be used to choose their own calibration, selection rule, or stake.</p>
          <p>Under those conditions, evidence can be accumulated across rounds and inspected after every update. A threshold crossing then remains anytime-valid rather than being invalidated by repeated looks.</p>
          <p><a href="visual-atlas.html">Open the full technical P100 figure in the Visual Atlas →</a></p>
        </div>`;
      frontierHead.insertAdjacentElement('afterend', figure);
    }
  }

  function propositionMentions(text) {
    return Array.from(String(text || '').matchAll(/\bP(\d{1,3})\b/gi), (match) => Number(match[1]));
  }

  function propositionNumber(text) {
    const mentions = propositionMentions(text);
    return mentions.length ? mentions[0] : null;
  }

  function hasAmbiguousPropositionText(text) {
    const value = String(text || '');
    if (/\bP\d{1,3}\s*-\s*P?\d{1,3}\b/i.test(value)) return true;
    return new Set(propositionMentions(value)).size > 1;
  }

  function inferredCardHref(card) {
    const direct = card.querySelector('a[href]');
    if (direct) return direct.href;

    const text = card.textContent || '';
    if (hasAmbiguousPropositionText(text)) return null;

    const number = propositionNumber(text);
    if (number && propositionLinks[number]) return propositionLinks[number];
    if (number) return `research-map.html#p${number}`;

    const image = card.querySelector('img[src]');
    if (image) return image.src;
    return null;
  }

  function activateCard(card) {
    if (card.dataset.clickableReady === 'true') return;
    const href = inferredCardHref(card);
    if (!href) return;

    card.dataset.clickableReady = 'true';
    card.classList.add('interactive-card');
    card.tabIndex = 0;
    card.setAttribute('role', 'link');

    const go = () => {
      window.location.href = href;
    };
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button, input, select, textarea, details')) return;
      go();
    });
    card.addEventListener('keydown', (event) => {
      if (event.target === card && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        go();
      }
    });
  }

  function activateCards() {
    document
      .querySelectorAll('.result, .flow-node, .figure-card, .card')
      .forEach(activateCard);
  }

  function addResearchAnchors() {
    if (currentFile() !== 'research-map.html') return;
    document.querySelectorAll('section').forEach((section) => {
      if (section.id) return;
      const text = section.textContent || '';
      if (hasAmbiguousPropositionText(text)) return;
      const number = propositionNumber(text);
      if (number) section.id = `p${number}`;
    });

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
  }

  function addBackToTop() {
    if (document.querySelector('.back-to-top')) return;
    const link = document.createElement('a');
    link.className = 'back-to-top';
    link.href = '#top';
    link.textContent = 'Top';
    link.setAttribute('aria-label', 'Back to top');
    document.body.append(link);

    const update = () => link.classList.toggle('visible', window.scrollY > 600);
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function enableResearchArtwork() {
    const artwork = document.querySelectorAll('[data-research-art]');
    if (!artwork.length || typeof HTMLDialogElement === 'undefined') return;
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.className = 'platform-art-dialog';
    dialog.setAttribute('aria-labelledby', 'platform-art-dialog-title');
    dialog.innerHTML = `
      <div class="platform-art-dialog-controls"><button type="button">Close</button></div>
      <img alt="">
      <div class="platform-art-dialog-caption">
        <strong class="platform-art-dialog-title" id="platform-art-dialog-title"></strong>
        <span class="platform-art-credit">Concept illustration</span>
        <a></a>
      </div>`;

    const image = dialog.querySelector('img');
    const title = dialog.querySelector('.platform-art-dialog-title');
    const related = dialog.querySelector('a');
    document.body.append(dialog);

    artwork.forEach((figure) => {
      const trigger = figure.querySelector('.platform-art-open');
      const source = trigger.querySelector('img');
      const originalLink = figure.querySelector('.platform-art-related');
      const caption = figure.querySelector('.platform-art-caption');
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        image.alt = source.alt;
        image.src = source.currentSrc || source.src;
        title.textContent = caption.textContent;
        related.href = originalLink.href;
        related.textContent = originalLink.textContent;
        dialog.showModal();
      });
    });
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    related.addEventListener('click', (event) => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dialog.close();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  }

  function markExternalLinks() {
    document.querySelectorAll('a[href^="http"]').forEach((link) => {
      if (!link.href.startsWith(window.location.origin)) {
        link.rel = 'noopener noreferrer';
      }
    });
  }

  function loadScientificOrientation() {
    if (!document.querySelector('link[data-scientific-orientation]')) {
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = 'research-orientation.css?v=compact-brief';
      stylesheet.dataset.scientificOrientation = 'style';
      document.head.append(stylesheet);
    }

    if (!document.querySelector('script[data-scientific-orientation]')) {
      const script = document.createElement('script');
      script.src = 'research-orientation.js?v=overview-hierarchy';
      script.dataset.scientificOrientation = 'script';
      document.head.append(script);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    ensureNavigation();
    const main = document.querySelector('main');
    if (main && !document.querySelector('.rv-skip, .platform-skip')) {
      main.id ||= 'main';
      const skip = document.createElement('a');
      skip.className = 'platform-skip';
      skip.href = '#' + main.id;
      skip.textContent = 'Skip to main content';
      document.body.prepend(skip);
    }
    loadScientificOrientation();
    addBreadcrumbs();
    addLineageCallout();
    addResearchAnchors();
    addResearchTwoVisuals();
    activateCards();
    addReaderTrail();
    addBackToTop();
    enableResearchArtwork();
    markExternalLinks();
  });
})();
