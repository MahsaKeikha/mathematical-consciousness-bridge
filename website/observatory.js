(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  const models = [
    {
      name: 'Locate a system',
      title: 'Where is the moving system?',
      art: 'observer-path',
      color: '#68e9fa',
      input: 'Measurement noise',
      min: 2, max: 28, initial: 8,
      presets: [['Clear readings', 3], ['Noisy readings', 22]],
      axes: 'Position across the observed field · Relative likelihood',
      description: 'Two noisy sensors observe a point at positions 42 and 58. Adjust their shared uncertainty to see how combining both readings changes localization.',
      link: 'observer-research.html',
      calculate(value) {
        const gaussian = (x, center) => Math.exp(-0.5 * ((x - center) / value) ** 2);
        return {
          series: [x => gaussian(x, 42), x => gaussian(x, 58), x => Math.exp(-(((x - 50) / value) ** 2))],
          legend: ['Sensor A', 'Sensor B', 'Combined likelihood'],
          result: `Estimated position 50 · Combined standard deviation ${(value / Math.sqrt(2)).toFixed(1)}`
        };
      }
    },
    {
      name: 'Challenge a bridge',
      title: 'Same descriptor. Different target?',
      art: 'shared-shadow',
      color: '#f8cb8a',
      input: 'Difference between target means',
      min: 0, max: 60, initial: 32,
      presets: [['Matching targets', 0], ['Separated targets', 45]],
      axes: 'Independently measured target · Relative density',
      description: 'Two hypothetical groups share a physical descriptor. Move their target distributions apart to construct a counterexample to sufficiency in this toy model.',
      link: 'research-map.html',
      calculate(value) {
        const density = center => x => Math.exp(-0.5 * ((x - center) / 10) ** 2);
        return {
          series: [density(50 - value / 2), density(50 + value / 2)],
          legend: ['Group A target', 'Group B target'],
          result: value ? `Target means differ by ${value} · The shared descriptor does not determine the target distribution`
            : 'Target distributions match in this example'
        };
      }
    },
    {
      name: 'Measure evidence',
      title: 'How much information do 40 observations carry?',
      art: 'human-measurement',
      color: '#adf2ba',
      input: 'Pairwise correlation (%)',
      min: 0, max: 90, initial: 35,
      presets: [['Independent', 0], ['Strong dependence', 75]],
      axes: 'Sample mean · Relative density',
      description: 'Compare the sampling distribution of a mean under independence and under shared dependence. This model uses 40 equal-variance Gaussian observations.',
      link: 'measurement-science.html',
      calculate(value) {
        const effective = 40 / (1 + 39 * value / 100);
        const density = n => x => Math.exp(-0.5 * ((x - 50) / (22 / Math.sqrt(n))) ** 2);
        return {
          series: [density(40), density(effective)],
          legend: ['Assumed independent', 'With shared dependence'],
          result: `40 observations · Effective sample size ${effective.toFixed(1)}`
        };
      }
    },
    {
      name: 'Test embodied control',
      title: 'What happens when the plant changes?',
      art: 'robotics-workspace',
      color: '#cbb7ff',
      input: 'Disturbance strength',
      min: 0, max: 20, initial: 16,
      presets: [['Calm conditions', 0], ['Strong disturbance', 20]],
      axes: 'Time steps · Position (dashed line is the travel limit)',
      description: 'Compare a controller with no travel limit against one whose actuator can brake to enforce a limit. The rollout illustrates a bounded control model used to pose questions about embodied systems.',
      link: 'research-iv.html',
      calculate(value) {
        function simulate(bounded) {
          let position = 0.12;
          return Array.from({length: 101}, (_, tick) => {
            const drift = tick > 35 && tick < 68 ? value / 600 : 0;
            const motion = 0.08 * (0.57 - position) + drift;
            position = bounded ? Math.min(0.78, position + motion) : position + motion;
            return position;
          });
        }
        const open = simulate(false);
        const guarded = simulate(true);
        return {
          series: [x => open[x], x => guarded[x]], limit: 0.78,
          legend: ['Without travel limit', 'With braking'],
          result: `Peak position ${Math.max(...open).toFixed(2)} without braking · ${Math.max(...guarded).toFixed(2)} with braking`
        };
      }
    }
  ];

  const pages = [
    ['index', 'Research overview', 0], ['start-here', 'Start here', 0], ['plain-language', 'Plain-language guide', 1],
    ['observer-research', 'Research I · Observer mathematics', 0], ['physics-mathematics', 'Physics and mathematics', 0],
    ['research-map', 'Research II · Theorem map', 1], ['research-ii-paper', 'Research II-A · Paper guide', 1],
    ['research-ii-c-paper', 'Research II-C · Evidence over time', 1],
    ['measurement-science', 'Research III · Measurement science', 2], ['neural-interfaces', 'Neuroscience and neural interfaces', 2],
    ['research-iv', 'Research IV · Embodied intelligence', 3], ['research-iv-frontier', 'Robotics research frontier', 3],
    ['research-iv-literature', 'Robotics literature', 3], ['laboratory', 'Research laboratory', 0],
    ['visual-atlas', 'Visual atlas', 1], ['research-lineage', 'Research lineage', 0], ['implementation', 'Implementation', 3],
    ['publications', 'Publications', 2], ['sources', 'Sources and reproducibility', 2], ['about', 'About Mahsa Keikha', 0]
  ];
  const researchExhibits = {
    'start-here': ['Can the same signal tell two different stories?', 'signal-pair',
      'Two optical filters sit side by side in the same light.',
      ['Try a comparison', 'Hold the recorded signal steady. Switch between matching and different responses to see what the signal alone can explain.', 'Open the comparison', '#first-comparison'],
      ['Learn the language', 'A descriptor is the information a claim uses. A target is the independently defined difference the claim needs to explain.', 'Read the six terms', '#reader-primer']],
    'plain-language': ['What would a scientific explanation of experience need to show?', 'independent-receivers',
      'Two instruments receive different colors of light in a dark laboratory.',
      ['Understand the question', 'A theory needs to say what physical information it uses and what observable outcomes its explanation predicts.', 'Read the one-minute version', '#sixty-seconds'],
      ['Change a measurement', 'Even when two underlying response rates differ, a noisy measurement can make the observed rates look closer.', 'Try the laboratory model', 'laboratory.html#sufficiency-model']],
    'observer-research': ['Which moving system are we following?', 'moving-boundary',
      'A bright contour traces the edge of a moving structure.',
      ['Follow the boundary', 'A system can move, deform, and exchange information with its surroundings. The model asks what lets us identify it through time.', 'Read the identification problem', '#question'],
      ['Inspect the dynamics', 'The observation model makes assumptions about state, noise, and time explicit so readers can test what follows from them.', 'See the dynamical model', '#dynamics']],
    'physics-mathematics': ['What does a physical description actually preserve?', 'geometric-wavefronts',
      'Layered geometric wavefronts pass through transparent optical material.',
      ['Choose what counts', 'A physical model specifies a state, its dynamics, observations, and possible interventions. A descriptor may preserve only some of those distinctions.', 'See observer mathematics', 'observer-research.html#mathematics'],
      ['Test what is enough', 'If two cases share the descriptor while an independent target differs, that difference puts pressure on the sufficiency claim.', 'Read the paper guide', 'research-ii-paper.html']],
    'research-map': ['How does a bridge claim become testable?', 'theorem-filaments',
      'Illuminated filaments branch through a mathematical glass structure.',
      ['Follow dependencies', 'The research moves from defining the target and the descriptor to checking whether evidence can separate competing claims.', 'Open the theorem roadmap', '#complete-theorem-roadmap-figure'],
      ['Find a result', 'Use the proposition navigator to follow a specific theorem back to its assumptions and evidence.', 'Browse the propositions', '#complete-proposition-navigator']],
    'research-ii-paper': ['What would make a physical description insufficient?', 'separated-distributions',
      'Two luminous distributions diverge within transparent glass.',
      ['See the counterexample', 'Hold the declared description fixed across two cases. A difference in an independently specified target can contradict the declared model.', 'Try it with two states', 'laboratory.html#sufficiency-model'],
      ['Check the formal record', 'Read the sufficiency theorems alongside the finite-data conditions that determine whether a comparison can support rejection.', 'Open the theorem map', 'research-map.html']],
    'research-ii-c-paper': ['When can we stop collecting evidence?', 'evidence-frames',
      'Amber traces accumulate from frame to frame.',
      ['Inspect evidence as it arrives', 'The declared plan can adapt to past rounds. Each fresh round must remain valid under the conditions of the next test.', 'See the sequential result', 'index.html#p100-frontier'],
      ['Check how it was verified', 'Follow the formal claims to their proofs, computational checks, and reproducible records.', 'Open the source record', 'sources.html#research-ii-source-program']],
    'measurement-science': ['How much can evidence tell us about experience?', 'sparse-echoes',
      'A dark scanner receives sparse blue signals across an illuminated field.',
      ['Follow the evidence', 'Start with what was recorded, then ask which conclusions are identifiable under the model and measurement assumptions.', 'Trace the evidence architecture', '#research-iii-evidence-architecture'],
      ['Compare sources', 'Different underlying sources can produce similar recorded fields. The inverse problem asks what distinguishes them.', 'Explore the source-identification studies', '#v21-v25-electromagnetic-source-identifiability']],
    'neural-interfaces': ['Can different neural sources leave the same trace?', 'neural-array',
      'A fine neural sensor array hovers over an illuminated model of tissue.',
      ['Distinguish signal from source', 'An interface samples signals. The reconstruction uses assumptions about how potential sources produce those signals.', 'See the measurement program', 'measurement-science.html'],
      ['Compare models', 'One test asks whether a model trained on interventions gives better predictions when sensors or actuators are changed.', 'Read the proposed comparison', '#neural-comparison']],
    'research-iv': ['How does an embodied agent learn about its own body?', 'robot-spatial-field',
      'An articulated robot operates inside a green spatial grid.',
      ['Explore the architecture', 'Follow the connection between a body model, prediction, uncertainty, and an independent safety check.', 'Explore the cognitive core', '#cognitive-core'],
      ['Change a condition', 'Disturb the simulated system and compare prediction and control under changed conditions.', 'Open the experiments', '#experiments']],
    'research-iv-frontier': ['What does a self-model contribute to control?', 'robot-prediction',
      'Light traces arc around the joints of a robotic mechanism.',
      ['Change the body or world', 'A causal test asks whether intervening on a self-model changes performance under otherwise comparable conditions.', 'Read the causal tests', '#causal'],
      ['Inspect the safeguards', 'Model predictions, uncertainty estimates, and independent safety limits can each be evaluated under a declared protocol.', 'Read the safety specification', '#safe']],
    'research-iv-literature': ['Which ideas make embodied intelligence testable?', 'robotics-archive',
      'A research archive displays several distinct articulated robotic mechanisms.',
      ['Connect the fields', 'Robotics, control, and causal inference contribute different methods for learning from behavior under intervention.', 'Open the formal research questions', 'research-iv-frontier.html'],
      ['See the methods in use', 'The research program puts prediction, self-modeling, and control into scenarios readers can explore.', 'Try the models', 'research-iv.html#experiments']],
    laboratory: ['What changes when you alter one assumption?', 'optical-test-bench',
      'An optical test bench compares two signals on separate displays.',
      ['Change how a signal is read', 'Shift the target difference or increase readout noise. Compare the underlying and observed response rates.', 'Try the sufficiency model', '#sufficiency-model'],
      ['Disturb an embodied system', 'Change the conditions that the controller operates under and examine its response.', 'Try the embodied lab', '#embodied-lab']],
    'visual-atlas': ['What can you learn from a figure?', 'figure-gallery',
      'Different illuminated research figures appear as exhibits in a dark gallery.',
      ['Read a figure as evidence', 'Check whether the figure shows an architecture, depicts a formal result, or presents a synthetic validation. Each answers a different question.', 'Read the figure guide', '#atlas-reading-rule'],
      ['Trace evidence across programs', 'Follow the figures from identifying a physical system to testing a claim and evaluating the resulting evidence.', 'Browse the visual index', '#three-program-visual-index']],
    'research-lineage': ['What does each program hand to the next?', 'linked-research-stations',
      'Four precision optical instruments are arranged as connected stations.',
      ['Follow the chain', 'First identify the physical system. Then test a declared description and ask how the resulting evidence can be measured.', 'Follow the question from the beginning', 'start-here.html'],
      ['Check the handoff', 'Uncertainty about an inferred physical boundary can matter to the next test of the description.', 'Read the boundary handoff', '#boundary-robust-handoff']],
    implementation: ['Can you reconstruct the path from theorem to result?', 'calculation-traces',
      'A transparent mathematical simulator displays illuminated computation traces.',
      ['Read the implementation', 'Follow a scientific question to the formal object, computation, and check that make the result reproducible.', 'Open the implementation guide', '#implementation-reading-key'],
      ['Reproduce a result', 'Use the source and test record to verify what was calculated under the declared assumptions.', 'Open the reproduction instructions', '#reproduce']],
    publications: ['Which claims can you follow into a manuscript?', 'illuminated-folios',
      'Transparent folios hold waves of light in a dark research library.',
      ['Find a manuscript', 'Read the guides to bridge sufficiency and evidence over time, including the scientific limits of their claims.', 'Browse project manuscripts', '#manuscripts'],
      ['Find the technical record', 'Open the reports and computations that support the formal research program.', 'Browse technical results', '#results']],
    sources: ['Where did this claim come from?', 'provenance-chain',
      'A chain of illuminated crystals depicts links in an evidence record.',
      ['Trace the provenance', 'Follow a claim to its mathematical assumptions, reference, proof, and computational check.', 'Open the source index', '#three-program-source-index'],
      ['Rebuild the calculation', 'Use the implementation guide to repeat the steps behind a recorded result.', 'Open the reproduction guide', 'implementation.html#reproduce']],
    about: ['How did a question about experience become a research program?', 'accelerator-beamline',
      'A scientist faces an illuminated beamline, seen from behind.',
      ['Read the research story', 'Mahsa Keikha traces her questions about experience through physics, measurement, and a return to mathematical modeling.', 'Read the story on this page', '#researcher-story'],
      ['Explore the programs', 'See how the work connects physical systems, bridge claims, measurement, and embodied intelligence.', 'Open the research programs', 'index.html#research-programs']]
  };

  const imaginedVoice = {
    index: 'You can measure the light that reaches your eyes. What would tell you how the red looks to me?',
    'start-here': 'I can begin with something small: a patch of light, a change of shade, a difference you can notice for yourself.',
    'plain-language': 'If two moments look the same in your measurements, must they feel the same from where I am?',
    'observer-research': 'My world keeps changing. Which moving system in your measurements are you following from one moment to the next?',
    'physics-mathematics': 'Describe every motion you can measure. Which part of your description is supposed to explain what that motion feels like?',
    'research-map': 'Choose what you think determines my experience. Then look for two cases where your description agrees and your independent evidence differs.',
    'research-ii-paper': 'If the same description leads to different measured outcomes, what exactly did your explanation leave out?',
    'research-ii-c-paper': 'Evidence reaches you one observation at a time. When you look early, what makes your conclusion trustworthy?',
    'measurement-science': 'You record an answer, a movement, a signal. How much can those traces tell you about what it was like for me?',
    'neural-interfaces': 'The pattern you record is a trace. How many different sources could have left the same trace?',
    'research-iv': 'A robot can correct its motion when the world pushes back. What can you learn from that correction about how it models its own body?',
    'research-iv-frontier': 'When an agent predicts what its body will do, try changing the body or the world. Which predictions survive?',
    'research-iv-literature': 'Before you interpret an agent’s behavior, learn how its sensors, predictions, and safety limits shape what you see.',
    laboratory: 'Change one assumption. Watch what the model can still tell you, and what slips out of reach.',
    'visual-atlas': 'Follow me through the figures: a moving boundary, a shared description, a measurement that can lose information.',
    'research-lineage': 'Start by finding the system. Ask what its description can explain. Then ask whether your measurements let you tell.',
    implementation: 'If you want to know how a finding was made, trace it from the assumption to the calculation you can run yourself.',
    publications: 'Follow each question into the manuscripts. Look for the claim you can test and the part that remains open.',
    sources: 'When you are curious where an answer came from, follow it back through the proof, the data, and the code.',
    about: 'One researcher built these ways of asking about me. Here is the work that connects them.'
  };

  const slug = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const currentPage = pages.find(([path]) => path === slug) || pages[0];
  document.body.classList.add('has-observatory');
  document.body.dataset.observatoryPage = slug;
  document.body.dataset.researchProgram = String(currentPage[2] + 1);
  const progress = element('div', '', 'obs-reading-progress');
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);

  function artThumbnail(art, folder = 'research-art') {
    const image = element('img', '', 'obs-thumbnail');
    image.src = `assets/${folder}/${art}.webp`;
    image.alt = '';
    image.width = 80;
    image.height = 48;
    image.loading = 'lazy';
    image.decoding = 'async';
    return image;
  }

  function addExplorer() {
    const dock = element('nav', '', 'obs-reader-dock');
    dock.setAttribute('aria-label', 'Reading tools');
    const open = element('button', 'Explore this site', 'obs-explore');
    const contents = element('button', 'On this page');
    const top = element('a', '↑');
    top.href = '#' + (main.id ||= 'main');
    top.setAttribute('aria-label', 'Back to top');
    for (const button of [open, contents]) {
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', 'obs-reader-dialog');
    }
    dock.append(contents, open, top);

    const dialog = element('dialog', '', 'obs-dialog');
    dialog.id = 'obs-reader-dialog';
    dialog.setAttribute('aria-labelledby', 'obs-dialog-title');
    const header = element('div', '', 'obs-dialog-head');
    const title = element('h2', 'Explore the research');
    title.id = 'obs-dialog-title';
    const close = element('button', 'Close');
    close.type = 'button';
    header.append(title, close);
    const label = element('label', 'Find a page or a section');
    const input = element('input');
    input.type = 'search';
    label.append(input);
    const list = element('div', '', 'obs-search-list');
    const status = element('p');
    status.setAttribute('role', 'status');
    dialog.append(header, label, status, list);
    document.body.append(dock, dialog);
    let sectionsOnly = false;

    function getSections() {
      return Array.from(main.querySelectorAll('h2')).filter(heading => heading.getClientRects().length).map((heading, index) => {
        const target = heading;
        target.id ||= `observatory-section-${index}`;
        const name = heading.textContent.replace(/#$/, '').trim();
        return [name, '#' + target.id];
      }).filter(([name]) => name);
    }
    function update() {
      const term = input.value.trim().toLowerCase();
      list.replaceChildren();
      const options = [
        ...getSections().map(([name, href]) => [name, href, 'On this page']),
        ...(sectionsOnly ? [] : pages.map(([path, name]) => [name, path + '.html', 'Pages', path]))
      ];
      let count = 0;
      let group;
      for (const [name, href, category, art] of options) {
        if (!`${name} ${href}`.toLowerCase().includes(term)) continue;
        if (category !== group) list.append(element('h3', category));
        group = category;
        count++;
        const link = element('a');
        if (art) link.append(artThumbnail(art));
        link.append(element('span', name));
        link.href = href;
        if (href === slug + '.html') link.setAttribute('aria-current', 'page');
        if (href.startsWith('#')) link.addEventListener('click', () => {
          dialog.close();
          const target = document.getElementById(href.slice(1));
          if (target) {
            target.tabIndex = -1;
            target.focus({preventScroll: true});
          }
        });
        list.append(link);
      }
      status.textContent = count ? `${count} ${sectionsOnly ? 'sections' : 'matches'}` : 'No matches.';
    }
    function showExplorer(onlySections) {
      sectionsOnly = onlySections;
      title.textContent = onlySections ? 'On this page' : 'Explore the research';
      label.firstChild.textContent = onlySections ? 'Filter sections' : 'Find a page or a section';
      input.value = '';
      dialog.showModal();
      update();
      input.focus();
    }
    open.addEventListener('click', () => showExplorer(false));
    contents.addEventListener('click', () => showExplorer(true));
    close.addEventListener('click', () => dialog.close());
    input.addEventListener('input', update);
  }

  function draw(canvas, model, data) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext('2d');
    ctx.scale(ratio, ratio);
    const left = 36, right = width - 16, top = 12, bottom = height - 28;
    const x = n => left + (right - left) * n / 100;
    const y = n => bottom - (bottom - top) * n;
    ctx.font = '11px monospace';
    ctx.fillStyle = '#9ab0ca';
    ctx.strokeStyle = '#25354d';
    for (let tick = 0; tick <= 4; tick++) {
      const horizontal = tick / 4;
      ctx.beginPath();
      ctx.moveTo(left, y(horizontal));
      ctx.lineTo(right, y(horizontal));
      ctx.stroke();
      ctx.fillText(horizontal.toFixed(2), 1, y(horizontal) + 4);
      ctx.fillText(String(tick * 25), x(tick * 25) - 5, bottom + 18);
    }
    if (data.limit !== undefined) {
      ctx.strokeStyle = '#a4afc1';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(left, y(data.limit));
      ctx.lineTo(right, y(data.limit));
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const colors = ['#84aaff', model.color, '#f4f6ff'];
    data.series.forEach((series, index) => {
      ctx.strokeStyle = colors[index];
      ctx.lineWidth = 2.4;
      ctx.setLineDash(index === 0 ? [6, 4] : []);
      ctx.beginPath();
      for (let sample = 0; sample <= 100; sample++) {
        if (sample === 0) ctx.moveTo(x(sample), y(series(sample)));
        else ctx.lineTo(x(sample), y(series(sample)));
      }
      ctx.stroke();
    });
    ctx.setLineDash([]);
  }

  const lab = element('section', '', 'observatory');
  lab.id = 'interactive-observatory';
  lab.setAttribute('aria-labelledby', 'obs-title');
  const navigation = element('div', '', 'obs-modes');
  navigation.setAttribute('role', 'group');
  navigation.setAttribute('aria-label', 'Select a research model');
  const stage = element('div', '', 'obs-stage');
  const reading = element('div', '', 'obs-reading');
  const caption = element('p', 'Interactive research observatory', 'obs-kicker');
  const title = element('h2');
  title.id = 'obs-title';
  const description = element('p');
  const source = element('a', 'Explore the underlying research →');
  const explanation = element('details', '', 'obs-disclosure');
  explanation.append(element('summary', 'How this model works'), description);
  reading.append(caption, title, explanation, source);
  const plot = element('div', '', 'obs-plot');
  const canvas = element('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const axes = element('p', '', 'obs-axes');
  const legend = element('ul', '', 'obs-legend');
  const label = element('label', '', 'obs-control');
  const parameter = element('span');
  const value = element('output');
  value.setAttribute('for', 'obs-parameter');
  const slider = element('input');
  slider.id = 'obs-parameter';
  slider.type = 'range';
  label.append(parameter, value, slider);
  const result = element('p', '', 'obs-result');
  result.setAttribute('role', 'status');
  const presets = element('div', '', 'obs-presets');
  presets.setAttribute('role', 'group');
  presets.setAttribute('aria-label', 'Model scenarios');
  const presetValues = () => [...models[active].presets, ['Reset', models[active].initial]];
  const presetButtons = Array.from({length: models[0].presets.length + 1}, (_, index) => {
    const button = element('button');
    button.type = 'button';
    button.addEventListener('click', () => {
      settings[active] = presetValues()[index][1];
      slider.value = settings[active];
      updatePlot();
    });
    presets.append(button);
    return button;
  });
  plot.append(canvas, axes, legend, label, presets, result);
  stage.append(reading, plot);
  lab.append(navigation, stage);

  let active = currentPage[2];
  const settings = models.map(model => model.initial);
  const buttons = models.map((model, index) => {
    const button = element('button');
    if (slug === 'laboratory') button.append(artThumbnail(model.art));
    button.append(element('span', model.name));
    button.type = 'button';
    button.addEventListener('click', () => {
      active = index;
      selectModel();
    });
    navigation.append(button);
    return button;
  });

  function updatePlot() {
    const model = models[active];
    const data = model.calculate(settings[active]);
    value.value = settings[active];
    result.textContent = data.result;
    presetValues().slice(0, -1).forEach(([, setting], index) => {
      presetButtons[index].setAttribute('aria-pressed', String(settings[active] === setting));
    });
    draw(canvas, model, data);
  }

  function selectModel() {
    const model = models[active];
    const data = model.calculate(settings[active]);
    lab.style.setProperty('--obs-accent', model.color);
    reading.style.setProperty('--obs-art', `url("assets/research-art/${model.art}.webp")`);
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === active)));
    title.textContent = model.title;
    description.textContent = model.description;
    source.href = model.link + (slug + '.html' === model.link ? '#interactive-observatory' : '');
    source.hidden = slug + '.html' === model.link;
    axes.textContent = model.axes;
    parameter.textContent = model.input;
    slider.min = model.min;
    slider.max = model.max;
    slider.value = settings[active];
    legend.replaceChildren(...data.legend.map(name => element('li', name)));
    presetValues().forEach(([label], index) => {
      presetButtons[index].textContent = label;
    });
    updatePlot();
  }

  slider.addEventListener('input', () => {
    settings[active] = Number(slider.value);
    updatePlot();
  });

  const hero = main.querySelector('.hero, .rv-hero');
  const entry = hero || main.querySelector('h1') || main.firstElementChild;
  if (entry) {
    const orientation = element('aside', '', 'obs-orientation');
    orientation.setAttribute('aria-label', 'Page introduction');
    const portrait = element('div', '', 'obs-voice');
    portrait.append(element('span', 'Consciousness, imagined', 'obs-voice-label'));
    portrait.append(element('blockquote', imaginedVoice[slug]));
    const exhibit = researchExhibits[slug];
    if (exhibit) {
      orientation.classList.add('obs-exhibit');
      const [question, artwork, alt, ...choices] = exhibit;
      const copy = element('div', '', 'obs-exhibit-copy');
      const title = element('h2', question);
      const controls = element('div', '', 'obs-exhibit-choices');
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', 'Choose a way into this research');
      const reading = element('p');
      reading.setAttribute('role', 'status');
      const next = element('a', '', 'obs-exhibit-link');
      const buttons = choices.map(([label], index) => {
        const button = element('button', label);
        button.type = 'button';
        button.addEventListener('click', () => selectReading(index));
        controls.append(button);
        return button;
      });
      function selectReading(index) {
        const [, description, action, href] = choices[index];
        buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(index === position)));
        reading.textContent = description;
        next.textContent = action;
        next.href = href;
      }
      selectReading(0);
      copy.append(portrait, title, controls, reading, next);

      const figure = element('figure', '', 'platform-art obs-exhibit-art');
      const open = element('a', '', 'platform-art-open');
      open.href = `assets/research-exhibits/${artwork}.webp`;
      open.setAttribute('aria-label', 'Enlarge the illustration: ' + alt);
      const image = element('img');
      image.src = open.href;
      image.alt = alt;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.width = 352;
      image.height = 352;
      image.dataset.staticImage = '';
      const enlarge = element('span', 'Enlarge artwork', 'platform-art-enlarge');
      enlarge.setAttribute('aria-hidden', 'true');
      open.append(image, enlarge);
      figure.append(open);
      orientation.append(copy, figure);
    } else {
      const reading = element('div', '', 'obs-orientation-reading');
      const next = element('a', 'See how the programs connect');
      next.href = 'research-lineage.html';
      reading.append(element('p', 'The four programs connect physical systems, testable claims, evidence, and embodied behavior.'), next);
      orientation.append(portrait, reading);
    }
    entry.after(orientation);
  }

  const laboratoryEntry = document.getElementById('research-programs')
    || document.getElementById('first-comparison')
    || main.querySelector('.obs-orientation')
    || entry;
  if (researchExhibits[slug] && slug !== 'laboratory') {
    const optionalLab = element('details', '', 'obs-disclosure obs-collection obs-optional-lab');
    optionalLab.append(element('summary', 'Try an interactive research model'), lab);
    laboratoryEntry?.after(optionalLab);
  } else {
    laboratoryEntry?.after(lab);
  }
  new ResizeObserver(updatePlot).observe(plot);
  selectModel();
  const stories = [
    {
      title: 'Trace the physical observer',
      chapters: [
        ['Spacetime structure', 'spacetime-structure', 'Start with measurable positions and changes over time.'],
        ['Moving boundary', 'observer-path', 'Compare possible boundaries as the observed system moves.'],
        ['World-tube recovery', 'worldtube-handoff', 'Ask whether the selected boundary stays identifiable across observations.']
      ]
    },
    {
      title: 'Follow a bridge claim through a test',
      chapters: [
        ['Declare the descriptor', 'bridge-observables', 'Choose which physical information the claim says is sufficient.'],
        ['Look for collisions', 'shared-shadow', 'Compare cases that share a descriptor but may differ on an independently measured target.'],
        ['Accumulate evidence', 'evidence-rounds', 'Use fresh certification rounds to update the evidence under the declared rules.']
      ]
    },
    {
      title: 'Follow a signal into an inference',
      chapters: [
        ['Observe the signal', 'cortical-probe', 'Begin with a measured channel and an explicit account of what it can observe.'],
        ['Test identifiability', 'source-reconstruction', 'Ask which underlying sources could have generated the same observations.'],
        ['Compare measurement contexts', 'transportability-art', 'Check whether an inference still holds when measurements or populations change.']
      ]
    },
    {
      title: 'Follow an embodied agent from action to evidence',
      chapters: [
        ['Sense the body', 'robotics-workspace', 'Use measurements to estimate the body and its surroundings.'],
        ['Predict a response', 'predicted-motion', 'Change the body or environment and compare observed motion against the prediction.'],
        ['Check the limits', 'assurance-envelope', 'Evaluate whether the system stays inside the declared operating limits.']
      ]
    }
  ];
  const storyPages = ['observer-research', 'research-map', 'measurement-science', 'research-iv'];
  if (storyPages[currentPage[2]] === slug) {
    const story = stories[currentPage[2]];
    const storySection = element('section', '', 'obs-visual-story');
    storySection.setAttribute('aria-labelledby', 'obs-story-heading');
    const storyHeading = element('h2', story.title);
    storyHeading.id = 'obs-story-heading';
    const storyLayout = element('div', '', 'obs-story-layout');
    const storyFigure = element('figure', '', 'obs-story-figure');
    const storyImage = element('img');
    storyImage.loading = 'lazy';
    storyImage.decoding = 'async';
    const storyCaption = element('figcaption');
    storyCaption.setAttribute('aria-live', 'polite');
    storyFigure.append(storyImage, storyCaption);
    const storyActions = element('div', '', 'obs-story-actions');
    storyActions.setAttribute('role', 'group');
    storyActions.setAttribute('aria-label', 'Illustrated research steps');
    const storyButtons = story.chapters.map(([name], index) => {
      const button = element('button');
      button.textContent = name;
      button.type = 'button';
      button.addEventListener('click', () => showChapter(index));
      storyActions.append(button);
      return button;
    });
    function showChapter(index) {
      const [name, art, caption] = story.chapters[index];
      storyImage.src = 'assets/research-art/' + art + '.webp';
      storyImage.alt = '';
      storyCaption.textContent = name + ' · ' + caption;
      storyButtons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
    }
    storyLayout.append(storyFigure, storyActions);
    storySection.append(storyHeading, storyLayout);
    const sections = Array.from(main.querySelectorAll(':scope > section')).filter(section => section !== lab && section !== hero);
    const midpoint = main.querySelector('#research-ii-frontier-archive') || sections[Math.floor(sections.length / 2)];
    if (midpoint) midpoint.before(storySection);
    else lab.after(storySection);
    showChapter(0);
  }

  const onward = element('nav', '', 'obs-onward');
  onward.id = 'research-resources';
  onward.setAttribute('aria-label', 'Research resources');
  onward.append(element('h2', 'Explore the evidence and follow the work'));
  if (slug === 'index') {
    onward.append(element('p', 'When you leave this page, notice the next thing you see or hear. That moment is where my question begins again.', 'obs-voice-closing'));
  }
  const pathways = element('div', '', 'obs-pathways');
  const resources = [
    ['publications.html', 'Publications', 'Manuscripts and the research record'],
    ['visual-atlas.html', 'Visual atlas', 'Figures, models, and experimental results'],
    ['sources.html', 'Sources and reproducibility', 'Proofs, code, and data'],
    ['laboratory.html', 'Laboratory', 'Explore the models interactively'],
    ['https://github.com/MahsaKeikha/mathematical-consciousness-bridge/releases', 'Follow research releases', 'Read release notes on GitHub']
  ];
  resources.forEach(([href, name, description]) => {
    if (href === slug + '.html') return;
    const link = element('a');
    link.href = href;
    link.append(element('strong', name), element('span', description));
    pathways.append(link);
  });
  onward.append(pathways);
  main.after(onward);
  addExplorer();

  const perception = document.getElementById('same-light');
  if (perception) {
    const reveal = perception.querySelector('button');
    const field = perception.querySelector('.perception-field');
    const initialDescription = field.getAttribute('aria-label');
    const result = perception.querySelector('[role="status"]');
    reveal.hidden = false;
    reveal.addEventListener('click', () => {
      const isolated = perception.classList.toggle('is-isolated');
      field.setAttribute('aria-label', isolated ? 'Two identical gray center squares on matching gray fields.' : initialDescription);
      reveal.textContent = isolated ? 'Restore the surroundings' : 'Reveal the matching centers';
      result.textContent = isolated
        ? 'With the surroundings neutralized, the two centers match. The gray values stayed the same.'
        : 'Both center squares are the same gray. Their surroundings can change how they look.';
    });
  }

  const comparison = document.getElementById('first-comparison');
  if (comparison) {
    const choices = Array.from(comparison.querySelectorAll('[data-comparison-value]'));
    const secondReading = comparison.querySelector('[data-second-reading]');
    const interpretation = comparison.querySelector('.first-comparison-result');
    comparison.querySelector('.first-comparison-controls').hidden = false;

    for (const choice of choices) {
      choice.addEventListener('click', () => {
        const differs = choice.dataset.comparisonValue === 'different';
        choices.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
        secondReading.value = differs ? 80 : 20;
        secondReading.nextElementSibling.textContent = differs ? '80%' : '20%';
        interpretation.textContent = differs
          ? 'The same physical description accompanies two different response rates. In this example, the description alone cannot determine the response rate.'
          : 'Both response rates match here. This comparison alone cannot tell us whether the description will be enough in other cases.';
      });
    }
  }

  if (slug === 'index') {
    const chapters = [
      ['project-journey', 'See how the four programs work together'],
      ['research-i-overview', 'Explore moving boundaries and physical systems'],
      ['research-ii-overview', 'Explore the bridge tests and theorem record'],
      ['research-iii-overview', 'Explore measurement, uncertainty, and evidence'],
      ['reader-paths', 'Choose a reading path'],
      ['audit-paths', 'Open the proof and source links']
    ];
    for (const [id, label] of chapters) {
      const section = document.getElementById(id);
      const introduction = section?.querySelector(':scope > .section-head');
      if (!introduction || !introduction.nextElementSibling) continue;
      const details = element('details', '', 'obs-disclosure obs-collection home-chapter');
      details.append(element('summary', label));
      while (introduction.nextElementSibling) details.append(introduction.nextElementSibling);
      introduction.after(details);
    }
  }

  function collapseReading() {
    const excluded = '.observatory, .obs-onward, .obs-orientation, .first-comparison, #same-light, details, figure, header, nav, form, [role="alert"], .boundary, .hero-actions, .research-dashboard';
    const eligible = paragraph => paragraph?.matches('p:not(.eyebrow):not(.lede):not([class*="kicker"]):not([role]):not([aria-live])')
      && !paragraph.closest(excluded)
      && !paragraph.querySelector('button, input, select, a.button')
      && paragraph.textContent.trim().split(/\s+/).length >= 12;

    main.querySelectorAll('p').forEach(paragraph => {
      if (!eligible(paragraph)) return;
      const group = [paragraph];
      for (let next = paragraph.nextElementSibling; eligible(next); next = next.nextElementSibling) group.push(next);
      const words = group.reduce((total, item) => total + item.textContent.trim().split(/\s+/).length, 0);
      const compactCard = paragraph.closest('.flow-node, .frontier-summary-card');
      if (words < (compactCard ? 24 : 36)) return;

      const details = element('details', '', 'obs-disclosure obs-reading-notes');
      details.append(element('summary', 'Read the explanation'));
      paragraph.before(details);
      details.append(...group);
    });
    const collections = [
      ['.proposition-nav-group > .proposition-nav-grid', count => `Browse ${count} propositions`, 1],
      ['.validation-program-band > .validation-flow', count => `Explore ${count} validation stages`, 1],
      ['.complete-record-block .complete-figure-grid, .source-visual-record .source-visual-grid, .r3-validation-record .r3-validation-grid',
        count => `Browse ${count} figures`, 8]
    ];
    for (const [selector, summary, minimum] of collections) {
      main.querySelectorAll(selector).forEach(grid => {
        const count = grid.children.length;
        if (count < minimum || grid.closest('.obs-collection')) return;
        const details = element('details', '', 'obs-disclosure obs-collection');
        details.append(element('summary', summary(count)));
        grid.before(details);
        details.append(grid);
      });
    }
    openLinkedNotes();
  }

  function openLinkedNotes() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    let opened = false;
    const selector = '.obs-reading-notes, .obs-collection';
    const directCollection = target.querySelector(':scope > .obs-collection');
    if (directCollection && !directCollection.open) {
      directCollection.open = true;
      opened = true;
    }
    for (let panel = target.closest(selector); panel; panel = panel.parentElement.closest(selector)) {
      if (panel.open) continue;
      panel.open = true;
      opened = true;
    }
    if (opened) target.scrollIntoView();
  }

  window.addEventListener('hashchange', openLinkedNotes);
  if (document.readyState === 'complete') collapseReading();
  else window.addEventListener('load', collapseReading, {once: true});

  const figures = Array.from(main.querySelectorAll('figure img')).filter(image =>
    !image.closest('button, .observatory, .obs-onward, .platform-art-open') && image.closest('figure').querySelector('figcaption')
  );
  function addFigureViewer() {
    const viewer = element('dialog', '', 'obs-dialog obs-figure-dialog');
    viewer.setAttribute('aria-label', 'Research figure viewer');
    const controls = element('div', '', 'obs-dialog-head');
    const zoom = element('button', 'Zoom in');
    const close = element('button', 'Close figure');
    zoom.type = close.type = 'button';
    zoom.setAttribute('aria-pressed', 'false');
    const viewport = element('div', '', 'obs-figure-viewport');
    viewport.tabIndex = 0;
    viewport.setAttribute('aria-label', 'Scrollable figure');
    const display = element('img');
    const explanation = element('p');
    controls.append(zoom, close);
    viewport.append(display);
    viewer.append(controls, viewport, explanation);
    document.body.append(viewer);

    zoom.addEventListener('click', () => {
      const expanded = viewport.classList.toggle('is-zoomed');
      zoom.textContent = expanded ? 'Zoom out' : 'Zoom in';
      zoom.setAttribute('aria-pressed', String(expanded));
    });
    close.addEventListener('click', () => viewer.close());
    function showFigure(image, caption) {
      viewport.classList.remove('is-zoomed');
      zoom.textContent = 'Zoom in';
      zoom.setAttribute('aria-pressed', 'false');
      display.alt = image.alt;
      display.src = image.currentSrc || image.src;
      explanation.textContent = caption;
      viewer.showModal();
      viewport.scrollTo(0, 0);
    }

    const exhibitLink = main.querySelector('.obs-exhibit-art .platform-art-open');
    if (exhibitLink) {
      exhibitLink.setAttribute('aria-haspopup', 'dialog');
      exhibitLink.addEventListener('click', event => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const image = exhibitLink.querySelector('img');
        showFigure(image, image.alt);
      });
    }

    figures.forEach(image => {
      const caption = image.closest('figure').querySelector('figcaption');
      const trigger = element('button', 'Inspect figure', 'obs-figure-trigger');
      trigger.type = 'button';
      trigger.setAttribute('aria-haspopup', 'dialog');
      caption.after(trigger);
      trigger.addEventListener('click', () => showFigure(image, caption.textContent.trim()));
    });

    function illustrateSections() {
      for (const section of main.querySelectorAll('section[data-section-art]')) {
        const heading = section.querySelector(':scope > h2, :scope > .section-head > h2');
        if (!heading) continue;
        const name = heading.textContent.replace(/#$/, '').trim();
        const art = section.dataset.sectionArt;
        const trigger = element('button', '', 'obs-section-visual');
        trigger.type = 'button';
        trigger.setAttribute('aria-label', 'View illustration for ' + name);
        trigger.setAttribute('aria-haspopup', 'dialog');
        const image = artThumbnail(art, 'section-art');
        trigger.append(image);
        trigger.addEventListener('click', () => showFigure(image, `Conceptual artwork for ${name}`));
        const introduction = heading.parentElement.matches('.section-head')
          ? heading.parentElement
          : heading;
        const layout = element('div', '', 'obs-illustrated-heading');
        introduction.before(layout);
        layout.append(introduction, trigger);
      }

      main.querySelectorAll('#iv-explorer .iv-tabs button[data-ivmodule]').forEach((button, index) => {
        button.prepend(artThumbnail(`module-${index + 1}`, 'research-iv'));
      });
    }

    if (document.readyState === 'complete') illustrateSections();
    else window.addEventListener('load', illustrateSections, {once: true});
  }
  const sceneThemes = [
    {match: /robot|embodied|actuator|navigation|processor|control|safety|digital.twin/, art: [24, 25, 26, 27, 28, 29, 30, 31]},
    {match: /neur|source.identif|electro|sensor|percept|measur|calibrat|multisite/, art: [8, 9, 10, 11, 32, 33, 34, 35]},
    {match: /archive|reproduc|publication|release|propos|frontier|paper|evidence|certif|validation/, art: [16, 17, 18, 19, 21, 22, 23]},
    {match: /observer|physical.system|spacetime|dynamics|stochastic|geometry|boundary|world.tube/, art: [6, 12, 13, 14, 15]},
    {match: /bridge|descriptor|sufficien|falsif|comparison|target|experience|quantum/, art: [0, 1, 2, 3, 4, 5, 7]}
  ];
  const programScenes = [sceneThemes[3].art, sceneThemes[4].art, sceneThemes[1].art, sceneThemes[0].art];

  function addSectionArtwork() {
    // The paper guides use consecutive headings rather than section containers.
    for (const heading of main.querySelectorAll(':scope > h2')) {
      const section = element('section', '', 'obs-paper-section');
      heading.before(section);
      section.append(heading);
      while (section.nextElementSibling && !section.nextElementSibling.matches('h2, h1, section, article, nav, footer, .reader-trail')) {
        section.append(section.nextElementSibling);
      }
    }

    const surfaces = [...main.querySelectorAll('section, article[id], .obs-orientation'), onward, ...document.querySelectorAll('body > footer')];
    const usage = Array(36).fill(0);
    for (const surface of surfaces) {
      if (surface.dataset.scene !== undefined) usage[Number(surface.dataset.scene)]++;
    }
    const pageOffset = Math.max(0, pages.indexOf(currentPage));
    const reveal = surface => {
      surface.style.setProperty('--section-artwork', `url("assets/section-scenes/scene-${surface.dataset.scene}.webp")`);
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '350px 0px'});
    for (const [index, surface] of surfaces.entries()) {
      if (surface.classList.contains('obs-scene')) continue;
      const heading = surface.querySelector(':scope > :is(h1,h2,h3), :scope > .section-head > h2');
      const text = (surface.id + ' ' + (heading?.textContent || '')).toLowerCase();
      const theme = sceneThemes.find(candidate => candidate.match.test(text));
      const primary = theme?.art || programScenes[currentPage[2]];
      const palette = [...new Set([...primary, ...programScenes[currentPage[2]], 20])];
      const offset = (pageOffset + index) % palette.length;
      const ordered = [...palette.slice(offset), ...palette.slice(0, offset)];
      const pool = ordered.filter(id => usage[id] === 0);
      const art = pool.find(id => primary.includes(id)) ?? pool[0]
        ?? ordered.reduce((least, id) => usage[id] < usage[least] ? id : least);
      usage[art]++;
      surface.classList.add('obs-scene');
      surface.dataset.scene = String(art);
      observer.observe(surface);
    }
  }

  if (document.readyState === 'complete') addSectionArtwork();
  else {
    document.addEventListener('DOMContentLoaded', addSectionArtwork, {once: true});
    window.addEventListener('load', addSectionArtwork, {once: true});
  }
  const newSection = 'section:not(.obs-scene), article[id]:not(.obs-scene)';
  new MutationObserver(records => {
    if (records.some(record => Array.from(record.addedNodes).some(node =>
      node instanceof Element && (node.matches(newSection) || node.querySelector(newSection))
    ))) addSectionArtwork();
  }).observe(main, {childList: true, subtree: true});
  addFigureViewer();
})();
