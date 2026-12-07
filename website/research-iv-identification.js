(() => {
  const panel = document.getElementById('body-world-identification');
  if (!panel) return;
  const controls = panel.querySelector('.iv-probe-controls');
  const polarity = panel.querySelector('#probe-polarity');
  const noise = panel.querySelector('#probe-noise');
  const presets = [...panel.querySelectorAll('[data-probe]')];
  const status = panel.querySelector('.iv-probe-status');
  const validation = panel.querySelector('.iv-probe-validation');

  async function initialize() {
    const response = await fetch('research-iv-identification.json');
    if (!response.ok) throw new Error('Benchmark data unavailable');
    const record = await response.json();
    const scenarios = Object.entries(record.validation.scenarios);
    const rows = record.estimators.map(estimator => panel.querySelector(`[data-estimator="${estimator}"]`));
    const scale = Math.max(...record.risk.flat(2));

    function render() {
      const k = Number(polarity.value);
      const s = Number(noise.value);
      const values = record.risk[record.noise.indexOf(s)][record.polarity.indexOf(k)];
      polarity.previousElementSibling.querySelector('output').value = k > 0 ? `+${k.toFixed(1)}` : k.toFixed(1);
      noise.previousElementSibling.querySelector('output').value = s.toFixed(1);
      rows.forEach((row, index) => {
        row.querySelector('dd span').textContent = values[index].toFixed(4);
        row.querySelector('i').style.setProperty('--risk', `${100 * values[index] / scale}%`);
      });
      const matched = scenarios.find(([, data]) => data.polarity === k && data.noise === s);
      presets.forEach(button => button.setAttribute('aria-pressed', String(matched?.[0] === button.dataset.probe)));
      const [passive, calibrated, nominal] = values;
      if (k === 0) {
        status.textContent = 'The sham carries no contrast between the two causes. A calibrated estimator falls back to the passive estimate.';
      } else if (nominal > passive) {
        status.textContent = 'Using the original calibration now gives more error than ignoring the probe. Accounting for the actual polarity recovers useful information.';
      } else {
        status.textContent = 'With the actual polarity and noise taken into account, the probe reduces error below the passive estimate.';
      }
      validation.textContent = matched
        ? `In ${record.validation.episodes_per_scenario.toLocaleString('en-US')} synthetic episodes, the calibrated estimate had mean squared error ${matched[1].simulation.calibrated.mse.toFixed(4)} (standard error ${matched[1].simulation.calibrated.standard_error.toFixed(4)}).`
        : `The exact gain from calibration at this setting is ${(passive - calibrated).toFixed(4)} squared offset units.`;
    }

    for (const button of presets) {
      button.addEventListener('click', () => {
        const scenario = record.validation.scenarios[button.dataset.probe];
        polarity.value = scenario.polarity;
        noise.value = scenario.noise;
        render();
      });
    }
    polarity.addEventListener('input', render);
    noise.addEventListener('input', render);
    render();
    controls.hidden = false;
  }

  initialize().catch(() => {
    status.textContent += ' The interactive data could not be loaded.';
  });
})();
