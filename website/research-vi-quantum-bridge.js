"use strict";

const element = (id) => document.getElementById(id);
const fault = element("bridge-fault");
const advance = element("bridge-advance");
const stages = [
  {node: "a", message: "Ready. Check the instruments and identify the attempt."},
  {node: "a", message: "Shared resource heralded. Prepare the input and arm the Bell measurement."},
  {node: "a", message: "Bell outcome recorded. The input has been measured. The receiver needs the outcome before correction."},
  {node: "link", message: "Classical outcome received and checked. The receiver can apply the corresponding correction."},
  {node: "b", message: "Correction applied. Log the attempt and score the output with a calibrated readout."},
];
const failures = {
  "no-herald": {stage: 1, message: "Trial stopped before input measurement. The resource herald was missing."},
  "packet-loss": {stage: 3, message: "Trial invalidated after input measurement. The receiver did not obtain the correction bits."},
};
let stage = 0;

function drawCycle() {
  const failure = failures[fault.value];
  const stopped = failure?.stage === stage;
  const current = stages[stage];
  ["a", "link", "b"].forEach((node) => {
    const station = element(`bridge-node-${node}`);
    station.classList.toggle("active", node === current.node);
    if (node === current.node) station.setAttribute("aria-current", "step");
    else station.removeAttribute("aria-current");
  });
  element("bridge-cycle-readout").textContent = stopped ? failure.message : current.message;
  advance.disabled = stopped || stage === stages.length - 1;
}

function resetCycle() {
  stage = 0;
  drawCycle();
}

function runTo(target) {
  const stop = failures[fault.value]?.stage ?? stages.length - 1;
  stage = Math.min(target, stop);
  drawCycle();
}

advance.addEventListener("click", () => runTo(stage + 1));
document.querySelectorAll("[data-bridge-stage]").forEach((button) => {
  button.addEventListener("click", () => runTo(Number(button.dataset.bridgeStage)));
});
element("bridge-reset").addEventListener("click", resetCycle);
fault.addEventListener("change", resetCycle);
drawCycle();

const distanceControl = element("bridge-distance");
const attenuationControl = element("bridge-attenuation");
const memoryControl = element("bridge-memory");

function budget(length, attenuation, coherence) {
  const transmission = 10 ** (-(attenuation * length + .5) / 10);
  const rate = 1000 * .10 * .50 * transmission;
  const delay = .20 + length / 200;
  const visibility = .95 * Math.exp(-delay / coherence);
  return {transmission, rate, delay, fidelity: (1 + visibility) / 2};
}

function output(control, value) {
  document.querySelector(`output[for="${control.id}"]`).value = value;
}

function drawTrend(distance, attenuation, memory) {
  const context = element("bridge-trend").getContext("2d");
  const {width, height} = context.canvas;
  const x = (length) => 55 + length * (width - 79) / 200;
  const y = (fraction) => height - 49 - fraction * (height - 74);
  const line = (points, color, thickness = 1) => {
    context.beginPath();
    context.moveTo(...points[0]);
    points.slice(1).forEach((point) => context.lineTo(...point));
    context.strokeStyle = color;
    context.lineWidth = thickness;
    context.stroke();
  };
  context.fillStyle = "#0b1527";
  context.fillRect(0, 0, width, height);
  context.font = "15px system-ui";
  context.fillStyle = "#b6c5d9";
  for (const fraction of [0, .25, .5, .75, 1]) {
    line([[x(0), y(fraction)], [x(200), y(fraction)]], "#354567");
    context.fillText(`${fraction * 100}%`, 5, y(fraction) + 5);
  }
  for (const length of [0, 50, 100, 150, 200]) {
    context.fillText(String(length), x(length) - 9, height - 27);
  }
  context.fillText("Fiber length (km)", width / 2 - 50, height - 6);
  line([[x(distance), y(0)], [x(distance), y(1)]], "#7185a7");
  for (const [metric, color] of [["fidelity", "#95f1f1"], ["transmission", "#c6acff"]]) {
    const points = Array.from({length: 101}, (_, index) => {
      const length = 2 * index;
      return [x(length), y(budget(length, attenuation, memory)[metric])];
    });
    line(points, color, 3);
    context.beginPath();
    context.arc(x(distance), y(budget(distance, attenuation, memory)[metric]), 5, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
  }
}

function drawBudget() {
  const distance = Number(distanceControl.value);
  const attenuation = Number(attenuationControl.value);
  const memory = Number(memoryControl.value);
  const result = budget(distance, attenuation, memory);
  drawTrend(distance, attenuation, memory);
  output(distanceControl, `${distance} km`);
  output(attenuationControl, `${attenuation.toFixed(2)} dB/km`);
  output(memoryControl, `${memory.toFixed(2)} ms`);
  element("bridge-rate").textContent = result.rate.toFixed(3);
  element("bridge-fidelity").textContent = `${(100 * result.fidelity).toFixed(1)}%`;
  element("bridge-transmission").textContent = `${(100 * result.transmission).toPrecision(3)}%`;
  element("bridge-delay").textContent = `${result.delay.toFixed(2)} ms`;
  element("bridge-budget-status").textContent = result.fidelity > 2 / 3
    ? "Modeled fidelity exceeds the 2/3 deterministic reference. Certification requires a matched acceptance rule."
    : "Modeled fidelity is within the 2/3 deterministic reference.";
}

[distanceControl, attenuationControl, memoryControl].forEach((control) => control.addEventListener("input", drawBudget));
document.querySelectorAll("[data-bridge-distance]").forEach((button) => {
  button.addEventListener("click", () => {
    distanceControl.value = button.dataset.bridgeDistance;
    drawBudget();
  });
});
drawBudget();

const architecture = element("bridge-architecture");
const designs = {
  state: "The destination already has a physical carrier. Shared entanglement and a classical message allow it to reproduce the input state. Verify the output on blind test inputs.",
  replica: "A source sends measurements, and the destination uses local feedstock to fabricate an approximation. Verify geometry and function on inert objects. Those comparisons use different observables from quantum fidelity.",
  spacetime: "A proposed shortcut would carry the original object along a worldline. It needs a physically admissible geometry and stress-energy source, plus checks for stability, tidal forces and causality. No demonstrated apparatus supplies these requirements.",
};

function drawArchitecture() {
  element("bridge-architecture-readout").textContent = designs[architecture.value];
}
architecture.addEventListener("input", drawArchitecture);
drawArchitecture();
