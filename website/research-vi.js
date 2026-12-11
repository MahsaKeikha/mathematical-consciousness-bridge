"use strict";

const cyan = "#95f1f1";
const violet = "#c6acff";
const gray = "#8b9db8";
const format = (number) => number.toFixed(2);
const sampled = (min, max, fn, count = 100) => Array.from({ length: count + 1 }, (_, index) => {
  const x = min + (max - min) * index / count;
  return [x, fn(x, index)];
});

function chart(context, xRange, yRange, xLabel, yLabel, square = false) {
  const { width, height } = context.canvas;
  const top = 38;
  const bottom = height - 52;
  const left = square ? (width - (bottom - top)) / 2 : 58;
  const right = square ? width - left : width - 26;
  const x = (value) => left + (value - xRange[0]) / (xRange[1] - xRange[0]) * (right - left);
  const y = (value) => bottom - (value - yRange[0]) / (yRange[1] - yRange[0]) * (bottom - top);
  context.fillStyle = "#0b1527";
  context.fillRect(0, 0, width, height);
  context.font = "15px system-ui, sans-serif";
  context.fillStyle = "#b6c5d9";
  context.textAlign = "left";
  context.fillText(yLabel, left, 23);
  context.strokeStyle = "#283a52";
  context.lineWidth = 1;
  context.beginPath();
  for (let index = 0; index <= 4; index += 1) {
    const xValue = xRange[0] + index * (xRange[1] - xRange[0]) / 4;
    const yValue = yRange[0] + index * (yRange[1] - yRange[0]) / 4;
    context.moveTo(x(xValue), top);
    context.lineTo(x(xValue), bottom);
    context.moveTo(left, y(yValue));
    context.lineTo(right, y(yValue));
    context.textAlign = "right";
    context.fillText(Number(yValue.toFixed(2)), left - 8, y(yValue) + 5);
    context.textAlign = "center";
    context.fillText(Number(xValue.toFixed(2)), x(xValue), bottom + 19);
  }
  context.stroke();
  context.fillText(xLabel, (left + right) / 2, height - 9);

  return {
    line(points, color, weight = 2.5, dash = []) {
      context.strokeStyle = color;
      context.lineWidth = weight;
      context.setLineDash(dash);
      context.beginPath();
      points.forEach(([a, b], index) => {
        if (index === 0) context.moveTo(x(a), y(b));
        else context.lineTo(x(a), y(b));
      });
      context.stroke();
      context.setLineDash([]);
    },
    dot(a, b, color) {
      context.fillStyle = color;
      context.beginPath();
      context.arc(x(a), y(b), 5, 0, 2 * Math.PI);
      context.fill();
    },
  };
}

function normalDraws(count, seed) {
  const uniform = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return (seed + 1) / 4294967297;
  };
  return Array.from({ length: count }, () => Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform()));
}

function normalCdf(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) *
    t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - tail : tail;
}

const models = {
  portrait(context, values) {
    const angle = values["portrait-angle"] * Math.PI / 180;
    const r = values["portrait-radius"];
    const hidden = Math.sqrt(1 - r * r);
    const {width, height} = context.canvas;
    const scale = height * 0.41;
    const project = (x, y, z, w) => [
      width / 2 + scale * (x + .28 * z),
      height / 2 - scale * (y * Math.cos(angle) + w * Math.sin(angle) - .24 * z),
    ];
    const trace = (points) => {
      context.beginPath();
      context.moveTo(...points[0]);
      points.slice(1).forEach((point) => context.lineTo(...point));
      context.stroke();
    };

    const background = context.createRadialGradient(width / 2, height / 2, 16, width / 2, height / 2, width * .57);
    background.addColorStop(0, "#172448");
    background.addColorStop(1, "#060b17");
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    for (let band = 1; band <= 7; band += 1) {
      const latitude = band * Math.PI / 16;
      const a = Math.cos(latitude);
      const b = Math.sin(latitude);
      for (let phase = 0; phase < 13; phase += 1) {
        const offset = (phase + band / 7) * 2 * Math.PI / 13;
        const points = Array.from({length: 85}, (_, index) => {
          const t = index * 2 * Math.PI / 84;
          return project(a * Math.cos(t), a * Math.sin(t), b * Math.cos(t + offset), b * Math.sin(t + offset));
        });
        context.lineWidth = 1;
        context.strokeStyle = `hsla(${180 + 13 * band}, 94%, 72%, .30)`;
        trace(points);
      }
    }

    const upper = project(r, 0, 0, hidden);
    const lower = project(r, 0, 0, -hidden);
    context.strokeStyle = "#e7f6ff";
    context.lineWidth = 1.3;
    context.setLineDash([5, 5]);
    trace([upper, lower]);
    context.setLineDash([]);
    [upper, lower].forEach(([x, y], index) => {
      context.strokeStyle = index === 0 ? cyan : violet;
      context.lineWidth = 2.5;
      context.beginPath();
      context.arc(x, y, index === 0 ? 5 : 9, 0, 2 * Math.PI);
      context.stroke();
    });

    const separation = 2 * hidden * Math.abs(Math.sin(angle));
    if (r === 1) return "The two states meet at the boundary of the projected ball. Their separation is 0.00 for every angle.";
    if (separation < 1e-10) return `Two distinct states (hidden coordinates ±${format(hidden)}) · one identical readout · separation 0.00.`;
    return `Two distinct states (hidden coordinates ±${format(hidden)}) · two readouts · projected separation ${format(separation)} coordinate units.`;
  },

  atlas(context, values, lab) {
    const mode = values["atlas-mode"];
    const caption = lab.querySelector("#atlas-caption");
    lab.querySelectorAll("[data-atlas-controls]").forEach((group) => {
      group.hidden = Number(group.dataset.atlasControls) !== mode;
    });

    if (mode === 0) {
      const radius = values["atlas-radius"];
      const twist = values["atlas-twist"];
      const mass = (n, alpha) => Math.hypot(0.4, (n + alpha) / radius);
      const plot = chart(context, [0, 1], [0, 1.05 * mass(2, 1)], "Boundary twist α (turns)", "Effective mass");
      [-2, -1, 0, 1, 2].forEach((n) => {
        plot.line(sampled(0, 1, (alpha) => mass(n, alpha)), cyan);
        plot.dot(twist, mass(n, twist), violet);
      });
      const lightest = Math.min(mass(-1, twist), mass(0, twist));
      caption.textContent = "Spectral flow of five labeled momentum modes. Violet dots mark the selected twist. The full mode spectrum is periodic, although this displayed subset has edges.";
      return `Lightest mass ${format(lightest)} · n = 0 and n = −1 mass difference ${format(Math.abs(mass(0, twist) - mass(-1, twist)))}.`;
    }

    if (mode === 1) {
      const coupling = values["atlas-link"];
      const delta = values["atlas-gap"];
      const frequency = Math.hypot(2 * coupling, delta);
      const amplitude = coupling === 0 ? 0 : (2 * coupling / frequency) ** 2;
      const transfer = (time) => amplitude * Math.sin(frequency * time / 2) ** 2;
      const plot = chart(context, [0, 12], [0, 1], "Time (model units)", "Probability");
      plot.line(sampled(0, 12, (time) => 1 - transfer(time)), cyan);
      plot.line(sampled(0, 12, transfer), violet);
      plot.line([[0, 1], [12, 1]], gray, 1.5, [5, 5]);
      caption.textContent = "Cyan is survival in the visible sector, violet is transfer to the other sector, and the dashed reference shows an isolated visible sector.";
      return `Peak possible transfer ${format(amplitude)} · visible-sector survival at time 12 is ${format(1 - transfer(12))}. An ordinary pair of coupled levels yields the same probabilities.`;
    }

    const overlap = values["atlas-overlap"];
    const accessible = values["atlas-fragments"];
    const guess = (k) => (1 + Math.sqrt(1 - overlap ** (2 * k))) / 2;
    const visibility = (k) => overlap ** (12 - k);
    const plot = chart(context, [0, 12], [0, 1], "Accessible environmental fragments", "Probability or visibility");
    plot.line(sampled(0, 12, guess, 12), cyan);
    plot.line(sampled(0, 12, visibility, 12), violet);
    plot.dot(accessible, guess(accessible), cyan);
    plot.dot(accessible, visibility(accessible), violet);
    caption.textContent = "Cyan shows optimum record discrimination using the accessible fragments. Violet shows visibility in a distinct experiment that coherently measures the system and those fragments together.";
    return `Using ${accessible} fragments · optimal record guessing ${(100 * guess(accessible)).toFixed(1)}% · joint interference visibility ${format(visibility(accessible))}.`;
  },

  frontier(context, values) {
    const degree = values["frontier-degree"];
    const count = 2 * degree * values["frontier-blocks"];
    const optimal = values["frontier-design"] === 0;
    const target = values["frontier-effect"];
    const bias = values["frontier-error"];
    const residual = (probe) => Math.cos(degree * Math.acos(probe));
    const plot = chart(context, [-1, 1], [-1.15, 1.15], "Probe setting p", "Normalized residual Tₘ(p)");
    plot.line(sampled(-1, 1, residual, 280), cyan);
    const settings = optimal
      ? Array.from({ length: degree + 1 }, (_, j) => Math.cos(j * Math.PI / degree))
      : [-1, 1];
    settings.forEach((probe) => plot.dot(probe, residual(probe), violet));

    if (!optimal) {
      return `${count} readings · zero information about the target. Every proposed target response at these two settings can be reproduced by adjusting the offset and gain.`;
    }

    const scale = 2 ** (degree - 1);
    const standardError = scale / Math.sqrt(count);
    const maxBias = scale * bias;
    const threshold = 1.64485362695147;
    const nominalPower = normalCdf(target / standardError - threshold);
    const robustPower = normalCdf((target - 2 * maxBias) / standardError - threshold);
    const percent = (probability) => `${(100 * probability).toFixed(1)}%`;
    return `${count} readings at ${settings.length} settings · coefficient SE ${format(standardError)} noise SD · worst bias ±${format(maxBias)} noise SD · nominal power ${percent(nominalPower)} · guaranteed power ${percent(robustPower)}.`;
  },

  dimensions(context, { n, angle }) {
    const radians = angle * Math.PI / 180;
    const vertices = 2 ** n;
    const point = (vertex) => {
      const axis = (index) => (vertex & (1 << index)) ? 1 : -1;
      const horizontal = n === 1 ? axis(0) : axis(0) * Math.cos(radians) + axis(n - 1) * Math.sin(radians);
      const vertical = n === 1 ? 0 : n === 2
        ? -axis(0) * Math.sin(radians) + axis(1) * Math.cos(radians) : axis(1);
      return [horizontal, vertical];
    };
    const plot = chart(context, [-2, 2], [-2, 2], "Projected coordinate 1", "Projected coordinate 2", true);
    const edges = new Map();
    for (let vertex = 0; vertex < vertices; vertex += 1) {
      for (let axis = 0; axis < n; axis += 1) {
        if (vertex & (1 << axis)) continue;
        const edge = [point(vertex), point(vertex | (1 << axis))];
        const key = edge.map((pair) => pair.map((value) => value.toFixed(6)).join(",")).sort().join("|");
        edges.set(key, edge);
      }
    }
    edges.forEach((edge) => plot.line(edge, "#477f9b", 1.5));
    const tracked = [point(0), point(1 << (n - 1))];
    plot.line(tracked, violet, 3);
    tracked.forEach(([x, y]) => plot.dot(x, y, cyan));
    const separation = Math.hypot(tracked[0][0] - tracked[1][0], tracked[0][1] - tracked[1][1]);
    return `${vertices} original vertices · ${n * vertices / 2} original edges · tracked projected separation ${format(separation)} of 2.00 coordinate units.`;
  },

  geometry(context, { radius, threshold }) {
    const masses = sampled(0, 8, (n) => Math.hypot(0.4, n / radius), 8);
    const plot = chart(context, [0, 8], [0, 28], "Mode number n", "Effective mass");
    plot.line([[0, threshold], [8, threshold]], violet, 2, [4, 4]);
    masses.forEach(([n, mass]) => {
      const color = mass <= threshold ? cyan : gray;
      plot.line([[n, 0], [n, mass]], color);
      plot.dot(n, mass, color);
    });
    const visible = masses.filter(([, mass]) => mass <= threshold).length;
    return `${visible} of the 9 plotted mass levels lie below or at the ceiling. First excited mass ${format(masses[1][1])}.`;
  },

  architectures(context, { architecture, setting }) {
    if (architecture === 0) {
      const attenuation = 0.25 + 2.75 * setting;
      const curve = (distance) => Math.exp(-attenuation * distance);
      const plot = chart(context, [0, 4], [0, 1], "Separation d", "Illustrative transfer");
      plot.line(sampled(0, 4, curve), cyan);
      plot.dot(2, curve(2), violet);
      return `Attenuation κ = ${format(attenuation)}. Assumed shared-field transfer at d = 2 is ${format(curve(2))}.`;
    }
    if (architecture === 1) {
      const curve = (phase) => (1 + setting * Math.cos(phase * Math.PI / 180)) / 2;
      chart(context, [0, 360], [0, 1], "Phase (degrees)", "Outcome probability").line(sampled(0, 360, curve), cyan);
      return `Environmental overlap and fringe visibility are both ${format(setting)} in this model.`;
    }
    const tilt = 1.6 * (setting - 0.5);
    const potential = (q) => (q * q - 1) ** 2 + tilt * q;
    chart(context, [-1.6, 1.6], [-1.5, 4.5], "Configuration q", "Potential V(q)").line(sampled(-1.6, 1.6, potential), cyan);
    return `Tilt b = ${format(tilt)}. Potential at q = −1 is ${format(potential(-1))} and at q = +1 is ${format(potential(1))}.`;
  },

  decoherence(context, { overlap, phase }) {
    const probability = (degrees) => (1 + overlap * Math.cos(degrees * Math.PI / 180)) / 2;
    const plot = chart(context, [0, 360], [0, 1], "Phase (degrees)", "P(+) in interference basis");
    plot.line(sampled(0, 360, probability), cyan);
    plot.dot(phase, probability(phase), violet);
    return `P(+) = ${format(probability(phase))} · fringe visibility = ${format(overlap)} · populations in the original basis = 0.50 each.`;
  },

  agency(context, { noise, memory }) {
    const truth = Array.from({ length: 61 }, (_, t) => Math.sin(t / 7) + 0.6 * Math.sin(t / 3));
    const reads = normalDraws(truth.length, 17).map((error, t) => truth[t] + noise * error);
    const estimate = reads.map((_, t) => {
      const window = reads.slice(Math.max(0, t - memory + 1), t + 1);
      return window.reduce((sum, value) => sum + value, 0) / window.length;
    });
    const limit = Math.max(2, ...reads.map(Math.abs)) + 0.2;
    const plot = chart(context, [0, 60], [-limit, limit], "Time step", "State");
    [reads, truth, estimate].forEach((series, index) => plot.line(series.map((value, t) => [t, value]), [gray, cyan, violet][index]));
    const rmse = (values) => Math.sqrt(values.reduce((sum, value, t) => sum + (value - truth[t]) ** 2, 0) / truth.length);
    return `Tracking RMSE · single reading ${format(rmse(reads))} · rolling estimate ${format(rmse(estimate))}.`;
  },

  trajectories(context, { horizon, effort, disturbance }) {
    const goal = 8;
    const simulate = (feedback, draws) => {
      let state = 0;
      let energy = 0;
      const path = [[0, state]];
      draws.forEach((noise, t) => {
        const action = feedback ? (goal - state) / (effort + horizon - t) : goal / (effort + horizon);
        state += action + disturbance * noise;
        energy += action ** 2;
        path.push([t + 1, state]);
      });
      return { path, cost: (state - goal) ** 2 + effort * energy };
    };
    const draws = normalDraws(horizon, 91);
    const fixed = simulate(false, draws);
    const feedback = simulate(true, draws);
    const states = [...fixed.path, ...feedback.path].map(([, value]) => value);
    const plot = chart(context, [0, horizon], [Math.min(-1, ...states), Math.max(goal + 1, ...states)], "Time step", "Position");
    plot.line([[0, goal], [horizon, goal]], gray, 1.5, [6, 4]);
    plot.line(fixed.path, violet);
    plot.line(feedback.path, cyan);
    const averageCost = [false, true].map((policy) => {
      let sum = 0;
      for (let trial = 0; trial < 64; trial += 1) {
        sum += simulate(policy, normalDraws(horizon, 91 + trial * 739)).cost;
      }
      return sum / 64;
    });
    return `Mean cost across 64 paired trials · fixed plan ${format(averageCost[0])} · feedback ${format(averageCost[1])}. The plot shows the first trial.`;
  },

  hypotheses(context, { coupling, trials }) {
    const power = (mean) => normalCdf(Math.sqrt(trials) * mean - 1.64485362695147);
    const plot = chart(context, [0, 1], [0, 1], "Standardized mean shift", "Detection probability");
    plot.line(sampled(0, 1, power), cyan);
    plot.dot(coupling, power(coupling), violet);
    return `${(100 * power(coupling)).toFixed(1)}% detection power under either equal-shift explanation. At zero shift it is 5.0%.`;
  },

  accessibility(context, { probe, sensitivity, sensor }) {
    const gap = sensitivity * probe;
    const density = (value, mean) => Math.exp(-0.5 * ((value - mean) / sensor) ** 2) / (sensor * Math.sqrt(2 * Math.PI));
    const limits = [-4 * sensor, gap + 4 * sensor];
    const plot = chart(context, limits, [0, 1.1 * density(0, 0)], "Readout", "Probability density");
    plot.line(sampled(...limits, (x) => density(x, 0)), cyan, 4);
    plot.line(sampled(...limits, (x) => density(x, gap)), violet, 2, [6, 4]);
    return `Predicted mean separation ${format(gap)} · KL divergence ${format(gap ** 2 / (2 * sensor ** 2))} nats per reading.`;
  },
};

document.querySelectorAll("[data-model]").forEach((lab) => {
  const context = lab.querySelector("canvas").getContext("2d");
  const controls = [...lab.querySelectorAll("input, select")];
  const readout = lab.querySelector(".beyond-readout");
  const draw = () => {
    const values = Object.fromEntries(controls.map((control) => [control.id, Number(control.value)]));
    lab.querySelectorAll("output").forEach((output) => {
      output.value = values[output.htmlFor.value];
    });
    readout.textContent = models[lab.dataset.model](context, values, lab);
  };
  if (lab.dataset.model === "dimensions") {
    const dimension = lab.querySelector("#n");
    const angle = lab.querySelector("#angle");
    const updateRotation = () => { angle.disabled = Number(dimension.value) === 1; };
    dimension.addEventListener("input", updateRotation);
    updateRotation();
  }
  controls.forEach((control) => control.addEventListener("input", draw));
  draw();
});

document.querySelectorAll("[data-portrait-angle]").forEach((button) => {
  button.addEventListener("click", () => {
    const angle = document.getElementById("portrait-angle");
    angle.value = button.dataset.portraitAngle;
    angle.dispatchEvent(new Event("input"));
  });
});

const dimensionTour = document.getElementById("dimension-tour-controls");
if (dimensionTour) {
  const context = document.getElementById("dimension-tour-plot").getContext("2d");
  const slider = document.getElementById("dimension-tour-parameter");
  const label = document.getElementById("dimension-tour-label");
  const output = dimensionTour.querySelector("output");
  const caption = document.getElementById("dimension-tour-caption");
  const readout = document.getElementById("dimension-tour-readout");
  const buttons = [...dimensionTour.querySelectorAll("[data-tour-stop]")];
  const panels = [...document.querySelectorAll("[data-tour-panel]")];
  const radius = (height) => Math.sqrt(Math.max(0, 1 - height ** 2));
  const circle = (plot, size, color) => plot.line(sampled(0, 2 * Math.PI, Math.sin, 120)
    .map(([t, sin]) => [size * Math.cos(t), size * sin]), color);
  const plane = () => chart(context, [-1.2, 1.2], [-1.2, 1.2], "Horizontal coordinate", "Vertical coordinate", true);
  const stages = [
    (u) => {
      const x = 2 * u - 1;
      plane().dot(x, 0, cyan);
      return [x, "The surrounding map locates the singleton.", "The point itself has zero independent directions."];
    },
    (u) => {
      const x = 2 * u - 1;
      const plot = plane();
      plot.line([[-1.2, 0], [1.2, 0]], cyan);
      plot.dot(-1, 0, violet);
      plot.dot(x, 0, cyan);
      return [x, "Cyan is the moving point. Violet marks position −1 on the line.", `Distance from the reference point ${format(x + 1)}.`];
    },
    (u) => {
      const z = 2 * u - 1;
      const plot = plane();
      circle(plot, radius(z), cyan);
      plot.dot(0, 0, violet);
      return [z, "The circle bounds the plane’s intersection with the unit solid sphere.", `Slice radius ${format(radius(z))}. The section is a single point at either endpoint.`];
    },
    (u) => {
      const z = 2.6 * u - 1.3;
      const plot = plane();
      circle(plot, 1, gray);
      if (Math.abs(z) <= 1) {
        circle(plot, radius(z), cyan);
        plot.dot(radius(z), 0, cyan);
      }
      return [z, "Gray is the unchanged orthogonal shadow. Cyan shows the plane section, when present.",
        Math.abs(z) <= 1 ? `Slice radius ${format(radius(z))} · shadow radius 1.00.` : "The section is empty · shadow radius 1.00."];
    },
    (u) => {
      const speed = 0.99 * u;
      const plot = chart(context, [-.65, .65], [0, 1], "Position (light-time units)", "Home-frame time");
      plot.line([[0, 0], [0, 1]], gray, 4);
      plot.line([[0, 0], [speed / 2, .5], [0, 1]], cyan);
      plot.dot(0, 1, violet);
      return [100 * speed, "Both worldlines leave and reunite at the same events. Time is vertical.", `Per hour on the home clock, the traveler ages ${format(60 * radius(speed))} minutes.`];
    },
    (u) => {
      const plot = chart(context, [0, 2], [-1.2, 1.2], "Decision step", "Possible state");
      plot.line([[0, 0], [1, .5], [2, 1]], cyan, 1 + 5 * u);
      plot.line([[0, 0], [1, -.5], [2, -1]], violet, 1 + 5 * (1 - u));
      return [u, "The two curves are stipulated outcomes of a model. Line weight shows the assigned probabilities.", `Upper branch ${format(u)} · lower branch ${format(1 - u)}.`];
    },
    (u) => {
      const plot = chart(context, [0, 8], [0, 1], "Time (model units)", "Probability");
      const transfer = (t) => Math.sin(u * t) ** 2;
      plot.line(sampled(0, 8, transfer), cyan);
      plot.line(sampled(0, 8, (t) => 1 - transfer(t)), violet);
      return [u, "Cyan shows population of the second level. Violet shows survival in the starting level.",
        u === 0 ? "Both levels are in the model. Transfer remains zero when the coupling is off." : `Population of the second level at time 8 is ${format(transfer(8))}.`];
    },
    (u) => {
      const tilt = 1.6 * (u - .5);
      const potential = (q) => (q * q - 1) ** 2 + tilt * q;
      const plot = chart(context, [-1.6, 1.6], [-1.3, 4.4], "Configuration q", "Effective potential");
      plot.line(sampled(-1.6, 1.6, potential), cyan);
      plot.dot(-1, potential(-1), violet);
      plot.dot(1, potential(1), violet);
      return [tilt, "The wells illustrate candidate configurations. Dots mark fixed comparison points, not the moving minima.",
        `At q = −1, V = ${format(potential(-1))} · at q = +1, V = ${format(potential(1))}.`];
    },
    (u) => {
      const probability = u / 2;
      const chance = (k) => (1 - (1 - 2 * probability) ** k) / 2;
      chart(context, [0, 16], [0, 1], "Transition step", "Probability of state B")
        .line(sampled(0, 16, chance, 16), cyan);
      return [probability, "Each step uses the same symmetric rule for A → B and B → A.", `Probability of being in B after 16 steps ${format(chance(16))}.`];
    },
    (u) => {
      const rate = 2 * u;
      const plot = chart(context, [0, 5], [0, 1], "Time (model units)", "State");
      plot.line(sampled(0, 5, (t) => Math.exp(-t)), cyan);
      plot.line(sampled(0, 5, (t) => Math.exp(-rate * t)), violet, 2, [6, 4]);
      return [rate, "The two models start at the same observed value. The cyan reference has rate 1.",
        `At time 2, the predictions differ by ${format(Math.abs(Math.exp(-2) - Math.exp(-2 * rate)))}.`];
    },
    (u) => {
      const plot = chart(context, [-1, 1], [-1, 1], "Underlying state x", "Readout y");
      plot.line([[-1, -u], [1, u]], cyan);
      plot.dot(-1, -u, violet);
      plot.dot(1, u, violet);
      return [u, "Violet markers are distinct underlying states. At zero gain they share one readout.",
        u === 0 ? "One readout for every state. The underlying state space still spans an interval." : `Readout separation for the two marked states ${format(2 * u)}.`];
    },
  ];

  let selected = 0;
  const settings = [50, 64, 65, 77, 87, 65, 0, 65, 25, 25, 0];
  const draw = () => {
    settings[selected] = Number(slider.value);
    const [value, description, result] = stages[selected](settings[selected] / 100);
    output.value = format(value);
    slider.setAttribute("aria-valuetext", output.value);
    if (caption.textContent !== description) caption.textContent = description;
    readout.textContent = result;
  };
  const select = (index) => {
    selected = index;
    buttons.forEach((button, position) => button.setAttribute("aria-pressed", position === selected));
    panels.forEach((panel, position) => { panel.hidden = position !== selected; });
    label.textContent = panels[selected].dataset.tourLabel;
    slider.value = settings[selected];
    draw();
  };
  slider.addEventListener("input", draw);
  buttons.forEach((button, position) => button.addEventListener("click", () => select(position)));
  dimensionTour.hidden = false;
  select(0);
}
