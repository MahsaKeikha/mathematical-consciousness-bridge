"use strict";

const radians = (degrees) => degrees * Math.PI / 180;
const percentage = (probability) => `${(probability * 100).toFixed(1)}%`;
const element = (id) => document.getElementById(id);
const number = (id) => Number(element(id).value);

function blochVector(theta, phi) {
  return [Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta)];
}

function receiverState(input, visibility, outcome, stage) {
  if (stage === 0) return [0, 0, 0];
  const xSign = outcome & 2 ? -1 : 1;
  const zSign = outcome & 1 ? -1 : 1;
  const signs = stage === 1 ? [xSign, xSign * zSign, zSign] : [1, 1, 1];
  return input.map((coordinate, index) => coordinate * visibility * signs[index]);
}

function drawBloch(context, input, receiver) {
  const {width, height} = context.canvas;
  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#132743");
  background.addColorStop(1, "#171630");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  const sphere = (vector, cx, color, label) => {
    const cy = 206;
    const radius = 115;
    const projection = ([x, y, z]) => [
      cx + radius * (Math.cos(.5) * x + Math.sin(.5) * y),
      cy - radius * (Math.cos(.32) * z + Math.sin(.32) * (-Math.sin(.5) * x + Math.cos(.5) * y)),
    ];
    const outline = (rx, ry) => {
      context.beginPath();
      context.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      context.stroke();
    };
    const line = (from, to) => {
      context.beginPath();
      context.moveTo(...from);
      context.lineTo(...to);
      context.stroke();
    };
    context.strokeStyle = "#526888";
    context.lineWidth = 1.5;
    outline(radius, radius);
    outline(radius, radius * Math.sin(.32));
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((axis, index) => {
      const endpoint = projection(axis);
      line(projection(axis.map((value) => -value)), endpoint);
      context.fillStyle = "#b7c7df";
      context.font = "16px system-ui";
      context.fillText("xyz"[index], endpoint[0] + 8, endpoint[1] - 6);
    });

    const endpoint = projection(vector);
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = 4;
    line([cx, cy], endpoint);
    context.beginPath();
    context.arc(...endpoint, 7, 0, 2 * Math.PI);
    context.fill();
    context.font = "600 19px system-ui";
    context.textAlign = "center";
    context.fillText(label, cx, 365);
    context.textAlign = "start";
  };

  sphere(input, 190, "#8debf3", "Input qubit");
  sphere(receiver, 570, "#c7a9ff", "Receiver qubit");
}

const plot = element("teleportation-bloch").getContext("2d");
const protocolControls = ["teleportation-theta", "teleportation-phi", "teleportation-visibility", "teleportation-outcome"];
const accessControls = ["access-angle", "access-visibility", "access-lapse"];
const stepButtons = [...document.querySelectorAll("[data-teleport-step]")];
const accessButtons = [...document.querySelectorAll("[data-access-bits]")];
let stage = 0;
let corrected = false;

function updateOutputs(ids) {
  ids.forEach((id) => {
    const output = document.querySelector(`output[for="${id}"]`);
    if (!output) return;
    output.value = id.endsWith("theta") || id.endsWith("phi") || id.endsWith("angle")
      ? `${number(id)}°` : percentage(number(id));
  });
}

function updateProtocol() {
  updateOutputs(protocolControls);
  const input = blochVector(radians(number("teleportation-theta")), radians(number("teleportation-phi")));
  const visibility = number("teleportation-visibility");
  const outcome = number("teleportation-outcome");
  const bob = receiverState(input, visibility, outcome, stage);
  const fidelity = (1 + input.reduce((dot, value, index) => dot + value * bob[index], 0)) / 2;
  const coordinates = bob.map((coordinate) => coordinate.toFixed(2)).join(", ");
  drawBloch(plot, input, bob);

  const bits = outcome.toString(2).padStart(2, "0");
  const descriptions = [
    "Bob has the maximally mixed state. Averaging all four unavailable outcomes erases input dependence.",
    `Conditioning on outcome ${bits} identifies the Pauli correction Bob should apply.`,
    `With the correction for ${bits}, average pure-input fidelity is ${percentage((1 + visibility) / 2)}.`,
  ];
  element("teleportation-readout").textContent = `${descriptions[stage]} Receiver vector (${coordinates}). Fidelity with this input ${percentage(fidelity)}.`;
  const benchmark = element("teleportation-benchmark");
  benchmark.hidden = stage !== 2;
  if (stage === 2) {
    const average = (1 + visibility) / 2;
    benchmark.querySelector("span").style.width = percentage(average);
    element("teleportation-comparison").value = average > 2 / 3
      ? "Above the classical benchmark" : "Within the classical benchmark";
  }
}

function updateAccess() {
  updateOutputs(accessControls);
  const separation = radians(number("access-angle"));
  const visibility = corrected ? number("access-visibility") : 0;
  const lapse = number("access-lapse");
  const optimal = (1 + visibility * Math.sin(separation / 2)) / 2;
  const report = optimal * (1 - lapse) + lapse / 2;
  element("access-optimal").textContent = percentage(optimal);
  element("access-report").textContent = percentage(report);
  element("access-meter").style.width = `${100 * report}%`;
  element("access-readout").textContent = corrected
    ? "The corrected states can support better-than-chance decoding when they differ. The random-response model reduces report accuracy."
    : "Before the classical record arrives, both targets give the same receiver state. Best decoding is at chance.";
}

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    stage = Number(button.dataset.teleportStep);
    stepButtons.forEach((item) => item.setAttribute("aria-pressed", item === button));
    updateProtocol();
  });
});
accessButtons.forEach((button) => {
  button.addEventListener("click", () => {
    corrected = button.dataset.accessBits === "1";
    accessButtons.forEach((item) => item.setAttribute("aria-pressed", item === button));
    updateAccess();
  });
});
protocolControls.forEach((id) => element(id).addEventListener("input", updateProtocol));
accessControls.forEach((id) => element(id).addEventListener("input", updateAccess));
updateProtocol();
updateAccess();

const speedControl = element("time-speed");
const yearsControl = element("time-years");
const timePlot = element("time-worldlines").getContext("2d");
const timeRule = element("time-loop-rule");

function drawWorldlines(beta) {
  const {width, height} = timePlot.canvas;
  const origin = 245;
  const bottom = 310;
  const top = 64;
  const midpoint = (bottom + top) / 2;
  const turn = origin + 285 * beta;
  const path = (points, color, weight, dash = []) => {
    timePlot.beginPath();
    timePlot.moveTo(...points[0]);
    points.slice(1).forEach((point) => timePlot.lineTo(...point));
    timePlot.strokeStyle = color;
    timePlot.lineWidth = weight;
    timePlot.setLineDash(dash);
    timePlot.stroke();
    timePlot.setLineDash([]);
  };
  const label = (words, x, y, color = "#c4d0e5") => {
    timePlot.fillStyle = color;
    timePlot.font = "600 17px system-ui";
    timePlot.fillText(words, x, y);
  };

  const background = timePlot.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#152841");
  background.addColorStop(1, "#131a32");
  timePlot.fillStyle = background;
  timePlot.fillRect(0, 0, width, height);
  path([[105, bottom], [620, bottom]], "#596982", 1);
  path([[origin, bottom], [origin + 285, midpoint], [origin, top]], "#6f7896", 1, [5, 6]);
  path([[origin, bottom], [origin, top]], "#95f1f1", 5);
  if (beta > 0) path([[origin, bottom], [turn, midpoint], [origin, top]], "#c6acff", 5);
  const events = [[origin, bottom], [origin, top]];
  if (beta > 0) events.push([turn, midpoint]);
  events.forEach(([x, y]) => {
    timePlot.beginPath();
    timePlot.arc(x, y, 6, 0, Math.PI * 2);
    timePlot.fillStyle = "#f3efff";
    timePlot.fill();
  });
  label("Reunion", origin - 98, top + 6);
  label("Departure", origin - 106, bottom + 6);
  label("Home clock", origin - 135, midpoint, "#95f1f1");
  if (beta > 0) label("Turnaround", turn + 14, midpoint - 12, "#c6acff");
  label("Position in home frame →", 375, 349);
  label("Home-frame time ↑", 95, 32);
}

function updateClocks() {
  const beta = Number(speedControl.value) / 100;
  const home = Number(yearsControl.value);
  const travel = home * Math.sqrt(1 - beta ** 2);
  speedControl.labels[0].querySelector("output").value = `${beta.toFixed(2)}c`;
  yearsControl.labels[0].querySelector("output").value = `${home} yr`;
  drawWorldlines(beta);
  element("time-clock-readout").textContent = `At reunion · Home ${home.toFixed(2)} yr · Traveler ${travel.toFixed(2)} yr · Difference ${(home - travel).toFixed(2)} yr.`;
}

function updateLoop() {
  const outputs = {copy: [0, 1], flip: [1, 0], reset: [0, 0]}[timeRule.value];
  const results = [...document.querySelectorAll("[data-time-consistency]")];
  document.querySelectorAll("[data-time-output]").forEach((cell, input) => {
    cell.textContent = outputs[input];
    const consistent = outputs[input] === input;
    results[input].textContent = consistent ? "Yes" : "No";
    results[input].classList.toggle("time-consistent", consistent);
  });
  const conclusion = {
    copy: "Both bits are consistent. The rule leaves the loop’s initial value undetermined.",
    flip: "Neither bit is consistent. A fair probability distribution is invariant, even though neither individual bit is fixed.",
    reset: "Only 0 is consistent. The rule selects a unique deterministic history.",
  };
  element("time-loop-readout").textContent = conclusion[timeRule.value];
}

[speedControl, yearsControl].forEach((control) => control.addEventListener("input", updateClocks));
document.querySelectorAll("[data-time-speed]").forEach((button) => {
  button.addEventListener("click", () => {
    speedControl.value = button.dataset.timeSpeed;
    updateClocks();
  });
});
timeRule.addEventListener("input", updateLoop);
updateClocks();
updateLoop();

const jumpButtons = [...document.querySelectorAll("[data-jump-filter]")];
let targetOnly = false;

function updateJump() {
  updateOutputs(["jump-angle", "jump-visibility"]);
  const visibility = number("jump-visibility");
  const theta = radians(number("jump-angle"));
  const target = (1 - visibility * Math.cos(theta)) / 2;
  const retained = targetOnly ? target : 1;
  element("jump-target").textContent = percentage(target);
  element("jump-retained").textContent = retained === 0
    ? "Undefined" : percentage(targetOnly ? 1 : target);
  element("jump-meter").style.width = percentage(target);
  element("jump-readout").textContent = `Retained fraction of all trials ${percentage(retained)}. ${retained === 0
    ? "The selected record is empty." : "The bar shows the target probability across all trials."}`;
}

jumpButtons.forEach((button) => button.addEventListener("click", () => {
  targetOnly = button.dataset.jumpFilter === "1";
  jumpButtons.forEach((item) => item.setAttribute("aria-pressed", item === button));
  updateJump();
}));

function updateFutures() {
  const turns = number("futures-turns");
  const risk = number("futures-risk");
  document.querySelector('output[for="futures-turns"]').value = turns;
  document.querySelector('output[for="futures-risk"]').value = percentage(risk);
  const cautious = (value) => .25 + .75 * value;
  const faster = (value) => .55 + (.45 - risk) * value;
  let cautiousOnly = 0;
  let fasterOnly = 0;
  let best = 0;
  let firstAction;
  for (let turn = 1; turn <= turns; turn += 1) {
    cautiousOnly = cautious(cautiousOnly);
    fasterOnly = faster(fasterOnly);
    const safe = cautious(best);
    const fast = faster(best);
    firstAction = safe >= fast ? "cautious" : "faster";
    best = Math.max(safe, fast);
  }
  const results = [cautiousOnly, fasterOnly, best];
  document.querySelectorAll("[data-futures-score]").forEach((output, index) => {
    const value = percentage(results[index]);
    output.value = value;
    output.previousElementSibling.querySelector("span").style.width = value;
  });
  element("futures-readout").textContent = `The adaptive strategy starts with the ${firstAction} action. With one attempt left, the faster action has the higher immediate success probability.`;
}

["jump-angle", "jump-visibility"].forEach((id) => element(id).addEventListener("input", updateJump));
["futures-turns", "futures-risk"].forEach((id) => element(id).addEventListener("input", updateFutures));
updateJump();
updateFutures();
