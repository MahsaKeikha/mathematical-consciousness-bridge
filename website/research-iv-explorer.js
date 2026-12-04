(() => {
  const moduleImage = document.querySelector('.rv-module-image');
  document.querySelectorAll('[data-ivmodule]').forEach((button) => {
    button.addEventListener('click', () => {
      moduleImage.src = 'assets/research-iv/module-' + (Number(button.dataset.ivmodule) + 1) + '.webp';
    });
  });
  const canvas = document.getElementById('processor-plot');
  const context = canvas.getContext('2d');
  const stages = [
    ['Threshold encoding', 'Emit a signed event when the signal differs from its last encoded level by a threshold.', 'eₜ = sign(sₜ − rₜ₋₁) when |sₜ − rₜ₋₁| ≥ θ'],
    ['Event integration', 'An event moves the reconstruction by one threshold step. At a clock tick the model records the current signal instead.', 'rₜ = rₜ₋₁ + θ eₜ in event mode'],
    ['Readout and error', 'Compare the two encoders by their update counts and reconstruction errors on the fixed signal.', 'MSE = Σₜ(sₜ − rₜ)² / N'],
  ];
  const signal = Array.from({ length: 240 }, (_, i) =>
    0.53 * Math.sin(i / 22) + 0.17 * Math.sin(i / 5) + (i > 100 && i < 155 ? 0.38 : 0)
  );
  const get = (id) => document.getElementById(id);
  const sampling = get('processor-sampling');
  const threshold = get('processor-threshold');
  const period = get('processor-period');

  function selectStage(index) {
    const [title, description, equation] = stages[index];
    get('processor-title').textContent = title;
    get('processor-description').textContent = description;
    get('processor-equation').textContent = equation;
    document.querySelector('.rv-processor-image').src = 'assets/research-iv/processor-' + (index + 1) + '.webp';
    document.querySelectorAll('[data-processor]').forEach((button) => {
      button.setAttribute('aria-pressed', Number(button.dataset.processor) === index);
    });
  }

  function render() {
    const clocked = sampling.value === 'clock';
    const step = Number(threshold.value);
    const stride = Number(period.value);
    let level = signal[0];
    const events = [0];
    const reconstruction = signal.map((value, index) => {
      if (index === 0) return level;
      if (clocked && index % stride === 0) {
        level = value;
        events.push(index);
      }
      if (!clocked && Math.abs(value - level) >= step) {
        level += Math.sign(value - level) * step;
        events.push(index);
      }
      return level;
    });
    const mse = reconstruction.reduce((sum, value, index) =>
      sum + (value - signal[index]) ** 2, 0) / signal.length;
    get('processor-threshold-value').value = step.toFixed(2);
    get('processor-period-value').value = stride;
    get('processor-count').value = events.length;
    get('processor-error').value = mse.toFixed(4);

    const { width, height } = canvas;
    const x = (index) => 42 + index * (width - 58) / (signal.length - 1);
    const y = (value) => height / 2 - value * (height - 56) / 2.4;
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#0b1420';
    context.fillRect(0, 0, width, height);
    context.font = '13px monospace';
    context.lineWidth = 1;
    for (const value of [-1, -0.5, 0, 0.5, 1]) {
      context.strokeStyle = '#314153';
      context.beginPath();
      context.moveTo(x(0), y(value));
      context.lineTo(x(signal.length - 1), y(value));
      context.stroke();
      context.fillStyle = '#aab9c7';
      context.fillText(String(value), 5, y(value) + 4);
    }
    const plot = (points, color) => {
      context.strokeStyle = color;
      context.lineWidth = 2;
      context.beginPath();
      points.forEach((value, index) => context.lineTo(x(index), y(value)));
      context.stroke();
    };
    plot(signal, '#82cfff');
    plot(reconstruction, '#dafa7a');
    context.fillStyle = '#f2f6fa';
    events.forEach((index) => context.fillRect(x(index) - 1, height - 16, 2, 7));
  }

  document.querySelectorAll('[data-processor]').forEach((button) => {
    button.addEventListener('click', () => selectStage(Number(button.dataset.processor)));
  });
  [sampling, threshold, period].forEach((control) => control.addEventListener('input', render));
  selectStage(0);
  render();
})();
