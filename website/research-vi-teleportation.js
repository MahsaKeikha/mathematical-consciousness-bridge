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
