(() => {
  const gapInput = document.querySelector('#model-gap');
  const flipInput = document.querySelector('#model-flip');
  const chart = document.querySelector('.model-chart');

  function setValue(id, value) {
    document.getElementById(id).textContent = value.toFixed(2);
  }

  function update() {
    const gap = gapInput.valueAsNumber;
    const flip = flipInput.valueAsNumber;
    const targetRates = [(1 - gap) / 2, (1 + gap) / 2];
    const observedRates = targetRates.map((rate) => flip + (1 - 2 * flip) * rate);

    setValue('model-gap-value', gap);
    setValue('model-flip-value', flip);
    setValue('model-true-gap', gap);
    setValue('model-observed-gap', (1 - 2 * flip) * gap);

    for (const [index, row] of [...chart.tBodies[0].rows].entries()) {
      [targetRates[index], observedRates[index]].forEach((rate, column) => {
        const cell = row.cells[column + 1];
        const percentage = (100 * rate).toFixed(1) + '%';
        cell.textContent = percentage;
        cell.style.setProperty('--probability', percentage);
      });
    }
  }

  gapInput.addEventListener('input', update);
  flipInput.addEventListener('input', update);
  document.querySelector('#model-reset').addEventListener('click', () => {
    gapInput.value = gapInput.defaultValue;
    flipInput.value = flipInput.defaultValue;
    update();
  });
  update();
})();
