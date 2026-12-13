"use strict";

const element = (id) => document.getElementById(id);
const percent = (fraction) => `${(fraction * 100).toFixed(1)}%`;
const systems = {
  source: ["Prepare two independent resources", "One source supplies the entangled pair. A second supplies the heralded input photon.", "Measure pair quality, input preparation and unwanted multi-pair events."],
  analyzer: ["Interfere input and local resource photon", "A passive optical analyzer resolves two Bell outcomes in this design. Time-tag the detector pattern.", "Characterize temporal overlap and verify the acceptance rule before integrating the receiver."],
  receiver: ["Keep the output available for correction", "Delay the remote photon long enough to receive the Bell label and switch the polarization correction.", "Measure delay, attenuation, timing jitter and modulator latency on the assembled link."],
  verify: ["Score the output independently", "Use calibrated polarization analysis and blinded input labels. Tie every measurement to its trial record.", "Report acceptance, fidelity by input, and uncertainty with the prespecified analysis."],
};
const configs = {
  lab: ["Bench research configuration", "A pair of laboratory endpoints can test one photonic qubit with a measured delay and active feed-forward."],
  node: ["Single-node packaging concept", "Study integrated timing, control and independent metrology with inert test articles. Reconstructing geometry is a separate task."],
  network: ["Dual-node network concept", "Separate the classical and quantum link budgets. Reserve decisions about memories or repeaters for independently measured link constraints."],
};

function writeDetail(container, lines) {
  container.replaceChildren(...lines.map((line, index) => {
    const node = document.createElement(index === 0 ? "strong" : "p");
    node.textContent = line;
    return node;
  }));
}

const subsystemButtons = [...document.querySelectorAll("[data-system]")];
function selectSubsystem(active) {
  subsystemButtons.forEach((button) => button.setAttribute("aria-pressed", button === active));
  writeDetail(element("system-detail"), systems[active.dataset.system]);
}
subsystemButtons.forEach((button) => button.addEventListener("click", () => selectSubsystem(button)));
selectSubsystem(subsystemButtons[0]);

const configuration = element("system-configuration");
function drawConfiguration() {
  writeDetail(element("configuration-detail"), configs[configuration.value]);
}
configuration.addEventListener("input", drawConfiguration);
drawConfiguration();

const inputs = [
  {label: "+X", mask: 2}, {label: "−X", mask: 2},
  {label: "+Y", mask: 3}, {label: "−Y", mask: 3},
  {label: "+Z", mask: 1}, {label: "−Z", mask: 1},
];
const outcomes = ["Φ+", "Ψ+", "Φ−", "Ψ−"];
const paulis = ["I", "X", "Z", "XZ"];
const table = element("bench-matrix").tBodies[0];
const cellButtons = [];
const analyzer = element("bench-analyzer");
const decoder = element("bench-decoder");
const visibilityControl = element("bench-visibility");
let selected = 1;

function correction(outcome, mode) {
  if (mode === "off") return 0;
  if (mode === "swap") return ((outcome & 1) << 1) | ((outcome & 2) >> 1);
  return outcome;
}

function result(input, outcome, visibility, mode) {
  const applied = correction(outcome, mode);
  const residual = outcome ^ applied;
  const check = residual & input.mask;
  const sign = check === 1 || check === 2 ? -1 : 1;
  return {applied, residual, fidelity: (1 + sign * visibility) / 2};
}

inputs.forEach((input, row) => {
  const tr = table.insertRow();
  const heading = document.createElement("th");
  heading.scope = "row";
  heading.textContent = input.label;
  tr.append(heading);
  outcomes.forEach((_, outcome) => {
    const cell = tr.insertCell();
    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click", () => {
      selected = row * outcomes.length + outcome;
      drawMatrix();
    });
    cell.append(button);
    cellButtons.push(button);
  });
});

function drawMatrix() {
  const visibility = Number(visibilityControl.value);
  const accepted = (outcome) => analyzer.value === "full" || Boolean(outcome & 1);
  document.querySelector('output[for="bench-visibility"]').value = percent(visibility);
  let total = 0;
  let count = 0;
  cellButtons.forEach((button, index) => {
    const input = inputs[Math.floor(index / outcomes.length)];
    const outcome = index % outcomes.length;
    const included = accepted(outcome);
    const {fidelity} = result(input, outcome, visibility, decoder.value);
    button.dataset.rejected = String(!included);
    button.textContent = included ? percent(fidelity) : "Skip";
    button.setAttribute("aria-pressed", index === selected);
    button.setAttribute("aria-label", `${input.label}, ${outcomes[outcome]}, ${included ? percent(fidelity) : "rejected"}`);
    if (included) {
      total += fidelity;
      count += 1;
    }
  });
  const input = inputs[Math.floor(selected / outcomes.length)];
  const outcome = selected % outcomes.length;
  const {applied, residual, fidelity} = result(input, outcome, visibility, decoder.value);
  element("bench-summary").textContent = `Bell acceptance ${percent(count / cellButtons.length)} · Mean accepted fidelity ${percent(total / count)}.`;
  element("bench-cell").textContent = accepted(outcome)
    ? `${input.label} · ${outcomes[outcome]}. Apply ${paulis[applied]}, leaving residual ${paulis[residual]}. Fidelity ${percent(fidelity)}.`
    : `${input.label} · ${outcomes[outcome]}. The selected analyzer rejects this outcome.`;
}
[analyzer, decoder, visibilityControl].forEach((control) => control.addEventListener("input", drawMatrix));
drawMatrix();

const bitsControl = element("scale-bits");
const rateControl = element("scale-rate");
function formatDuration(seconds) {
  const units = [[31557600, "yr"], [3600, "h"], [60, "min"], [1, "s"]];
  const [scale, symbol] = units.find(([size]) => seconds >= size) ?? [1, "s"];
  const value = seconds / scale;
  return `${value < .01 || value >= 10000 ? value.toExponential(2) : value.toFixed(2)} ${symbol}`;
}

function drawScale() {
  const bits = 10 ** Number(bitsControl.value);
  const rate = 10 ** Number(rateControl.value);
  const heat = bits * 1.380649e-23 * 310 * Math.LN2;
  document.querySelector('output[for="scale-bits"]').value = `10^${bitsControl.value} bits`;
  document.querySelector('output[for="scale-rate"]').value = `10^${rateControl.value} bit/s`;
  element("scale-time").textContent = formatDuration(bits / rate);
  element("scale-heat").textContent = heat < 1e6 ? `${heat.toExponential(2)} J` : `${(heat / 3.6e9).toPrecision(3)} MWh`;
}

[bitsControl, rateControl].forEach((control) => control.addEventListener("input", drawScale));
drawScale();

const commissionSelectors = [...document.querySelectorAll("[data-commission-stage]")];
const commissionPanels = [...document.querySelectorAll("[data-commission-panel]")];
const commissionInputs = [...document.querySelectorAll(".commission input")];
const inputLabels = ["+X", "−X", "+Y", "−Y", "+Z", "−Z"];
const stateBars = element("commission-state-bars");
const bars = inputLabels.map((label) => {
  const item = document.createElement("div");
  const name = document.createElement("span");
  const meter = document.createElement("span");
  const count = document.createElement("span");
  name.textContent = label;
  meter.className = "commission-state-fill";
  meter.setAttribute("aria-hidden", "true");
  item.append(name, meter, count);
  stateBars.append(item);
  return {meter, count};
});
const commissionValue = (id) => Number(element(`commission-${id}`).value);
const signed = (value) => `${value > 0 ? "+" : ""}${value}`;

function showCommissionStage(index) {
  commissionSelectors.forEach((button, position) => button.setAttribute("aria-pressed", position === index));
  commissionPanels.forEach((panel, position) => { panel.hidden = position !== index; });
}

function wilsonLower(hits, trials) {
  const z = 1.6448536269514722;
  const rate = hits / trials;
  const adjustment = z ** 2 / trials;
  return Math.max(0, (rate + adjustment / 2 - z * Math.sqrt((rate * (1 - rate) + adjustment / 4) / trials)) / (1 + adjustment));
}

function updateCommission() {
  commissionInputs.forEach((control) => {
    const output = document.querySelector(`output[for="${control.id}"]`);
    const unit = ["commission-arrival", "commission-latency", "commission-guard"].includes(control.id) ? " ns" : "";
    output.value = `${control.value}${control.id === "commission-correct" ? "%" : unit}`;
  });
  const reference = commissionValue("reference");
  const visibility = 1 - commissionValue("dip") / reference;
  const overlapPass = 100 * commissionValue("dip") <= 15 * reference;
  element("commission-visibility").value = percent(visibility);
  element("commission-overlap-bar").style.width = percent(Math.max(0, visibility));
  element("commission-overlap-result").textContent = overlapPass
    ? "Meets the 85% visibility target in this scenario."
    : "Below the 85% target. Recheck overlap and accidental counts.";

  const arrival = commissionValue("arrival");
  const ready = commissionValue("latency") + commissionValue("guard");
  const margin = arrival - ready;
  const timingPass = margin > 0;
  element("commission-margin").value = `${signed(margin)} ns`;
  element("commission-arrival-marker").style.left = percent(arrival / 1250);
  element("commission-ready-marker").style.left = percent(ready / 1250);
  element("commission-timing-result").textContent = timingPass
    ? `Correction ready by ${ready} ns. Photon arrives at ${arrival} ns.`
    : `Correction budget requires ${ready} ns. Photon arrives at ${arrival} ns. Reject this timing configuration.`;

  const normal = commissionValue("accepted");
  const special = commissionValue("special");
  const accepted = 5 * normal + special;
  const correct = Math.round(accepted * commissionValue("correct") / 100);
  const lower = wilsonLower(correct, accepted);
  const spread = Math.abs(normal - special);
  const scorePass = spread <= 5 && lower > 2 / 3;
  element("commission-fidelity").value = percent(correct / accepted);
  bars.forEach(({meter, count}, index) => {
    const kept = index === 5 ? special : normal;
    meter.style.setProperty("--kept", `${kept}%`);
    count.textContent = `${kept}/100`;
  });
  const summary = spread > 5 ? "Review input-dependent acceptance."
    : lower > 2 / 3 ? "Clears the illustrative score check." : "Lower bound does not clear the illustrative reference.";
  element("commission-scoring-result").textContent = `${correct}/${accepted} correct · ${accepted}/600 accepted · Approximate lower bound ${percent(lower)}. ${summary}`;

  const met = [overlapPass, timingPass, scorePass].filter(Boolean).length;
  element("commission-overview").textContent = `${met} of 3 modeled checks met.`;
}

commissionInputs.forEach((input) => input.addEventListener("input", updateCommission));
commissionSelectors.forEach((button, index) => button.addEventListener("click", () => showCommissionStage(index)));
document.querySelectorAll("[data-commission-preset]").forEach((button) => {
  button.addEventListener("click", () => {
    for (const [id, value] of new URLSearchParams(button.dataset.commissionPreset)) element(id).value = value;
    updateCommission();
  });
});
showCommissionStage(0);
updateCommission();
