"use strict";

const percent = (value) => `${(100 * value).toFixed(1)}%`;
const gridSize = 24;

function uniformSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function objectMask() {
  return Array.from({length: gridSize ** 2}, (_, index) => {
    const x = index % gridSize - 11.5;
    const y = Math.floor(index / gridSize) - 11.5;
    const radius = Math.hypot(x, y + 2.5);
    return (radius >= 4.2 && radius <= 7.2) || (Math.abs(x) < 1.6 && y >= 4 && y <= 9) ? 1 : 0;
  });
}

function paintCounts(canvas, counts) {
  const context = canvas.getContext("2d");
  const size = canvas.width / gridSize;
  const peak = Math.max(1, ...counts);
  counts.forEach((count, index) => {
    const value = count / peak;
    context.fillStyle = `rgb(${Math.round(9 + 98 * value)}, ${Math.round(14 + 220 * value)}, ${Math.round(34 + 203 * value)})`;
    context.fillRect(index % gridSize * size, Math.floor(index / gridSize) * size, size, size);
  });
}

function binomialTails(n, p) {
  const tails = new Float64Array(n + 2);
  let probability = p ** n;
  for (let k = n; k >= 0; k -= 1) {
    tails[k] = Math.min(1, tails[k + 1] + probability);
    probability *= k * (1 - p) / ((n - k + 1) * p);
  }
  return tails;
}

const quantumLabs = {
  ghost(lab, values) {
    const {pairs, efficiency, background, alignment} = values;
    const mask = objectMask();
    const singles = new Uint32Array(mask.length);
    const gated = new Uint32Array(mask.length);
    const random = uniformSource(82137);
    const positions = new Uint16Array(pairs);
    const acceptedEvents = [];
    for (let index = 0; index < pairs; index += 1) {
      const position = Math.floor(random() * mask.length);
      positions[index] = position;
      singles[position] += 1;
      if (random() < background + (1 - background) * efficiency * mask[position]) {
        acceptedEvents.push(index);
      }
    }
    acceptedEvents.forEach((index) => {
      gated[positions[(index + alignment) % pairs]] += 1;
    });
    lab.querySelectorAll("canvas").forEach((canvas, index) => paintCounts(canvas, [mask, singles, gated][index]));
    const inside = background + (1 - background) * efficiency;
    const contrast = inside + background > 0
      ? percent(alignment ? 0 : (inside - background) / (inside + background))
      : "undefined with zero click probability";
    return `${acceptedEvents.length.toLocaleString()} of ${pairs.toLocaleString()} events accepted. Expected bright-dark contrast ${contrast}.`;
  },

  bell(lab, {visibility, alice, bob}) {
    const correlation = (alice === 1 && bob === 1 ? -1 : 1) * visibility / Math.SQRT2;
    const values = [(1 + correlation) / 4, (1 - correlation) / 4, (1 - correlation) / 4, (1 + correlation) / 4];
    lab.querySelectorAll("[data-joint]").forEach((cell, index) => {
      cell.textContent = percent(values[index]);
      cell.style.backgroundColor = `rgba(134, 110, 235, ${values[index] * 1.3})`;
    });
    lab.querySelectorAll("[data-marginal]").forEach((cell, index) => {
      cell.textContent = percent(values[index] + values[index + 2]);
    });
    const chsh = 2 * Math.SQRT2 * visibility;
    const result = chsh > 2 ? "above the CHSH local bound" : "within the CHSH local bound for these settings";
    return `E(A${alice}, B${bob}) = ${correlation.toFixed(3)}. |S| = ${chsh.toFixed(3)}, ${result}. Bob’s local odds remain 50:50.`;
  },

  audit(lab, {trials, null: nullAccuracy, effect, tests}) {
    const alpha = .05 / tests;
    const nullTails = binomialTails(trials, nullAccuracy);
    const critical = nullTails.findIndex((tail) => tail <= alpha);
    const power = binomialTails(trials, effect)[critical];
    lab.querySelector("[data-threshold]").textContent = `${critical} / ${trials}`;
    lab.querySelector("[data-power]").textContent = percent(power);
    lab.querySelector(".quantum-meter span").style.width = `${Math.min(1, power) * 100}%`;
    return `Test error budget ${(100 * alpha).toFixed(2)}% · Exact null tail ${percent(nullTails[critical])}.`;
  },
};

document.querySelectorAll("[data-quantum-lab]").forEach((lab) => {
  const controls = [...lab.querySelectorAll("input, select")];
  const readout = lab.querySelector("[data-readout]");
  const presets = Array.from(lab.querySelectorAll("[data-quantum-preset]"), (button) => ({
    button, values: new URLSearchParams(button.dataset.quantumPreset),
  }));
  const draw = () => {
    const values = Object.fromEntries(controls.map((control) => [control.id.split("-")[1], Number(control.value)]));
    lab.querySelectorAll("output").forEach((output) => {
      const name = output.htmlFor.value.split("-")[1];
      const value = values[name];
      output.value = Number.isInteger(value)
        && ["pairs", "trials", "tests"].includes(name) ? value.toLocaleString() : percent(value);
    });
    readout.textContent = quantumLabs[lab.dataset.quantumLab](lab, values);
    presets.forEach(({button, values: settings}) => {
      const active = controls.every((control) => !settings.has(control.id)
        || Number(control.value) === Number(settings.get(control.id)));
      button.setAttribute("aria-pressed", active);
    });
  };
  controls.forEach((control) => control.addEventListener("input", draw));
  presets.forEach(({button, values}) => {
    button.addEventListener("click", () => {
      controls.forEach((control) => {
        if (values.has(control.id)) control.value = values.get(control.id);
      });
      draw();
    });
  });
  draw();
});

const artworkDialog = document.querySelector(".quantum-art-dialog");
document.querySelectorAll("[data-quantum-art]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const art = artworkDialog.querySelector("img");
    art.src = link.href;
    art.alt = link.querySelector("img").alt;
    artworkDialog.showModal();
  });
});
