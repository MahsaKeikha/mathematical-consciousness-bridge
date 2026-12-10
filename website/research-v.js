const get = (id) => document.getElementById(id);

function initializeExhibits() {
  const tablist = document.querySelector("[data-tablist]");
  const tabs = [...tablist.querySelectorAll("a")];
  const panels = tabs.map((tab) => get(tab.hash.slice(1)));
  tablist.setAttribute("role", "tablist");

  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.id = panel.id + "-tab";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(index);
      if (location.hash !== tab.hash) history.pushState(null, "", tab.hash);
    });
    tab.addEventListener("keydown", (event) => {
      const navigation = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (event.key === " ") {
        event.preventDefault();
        tab.click();
      } else if (Object.hasOwn(navigation, event.key)) {
        event.preventDefault();
        const next = (navigation[event.key] + tabs.length) % tabs.length;
        select(next, true);
        history.replaceState(null, "", tabs[next].hash);
      }
    });
  });
  const followHash = () => {
    const index = tabs.findIndex((tab) => tab.hash === location.hash);
    if (index >= 0) select(index);
  };
  select(Math.max(0, tabs.findIndex((tab) => tab.hash === location.hash)));
  window.addEventListener("hashchange", followHash);
  window.addEventListener("popstate", followHash);
}

const vertices = [[-105, -45, 48], [88, -64, 32], [62, 82, 45], [-34, 75, -96]];
const weightedEdges = [[0, 1, 90], [1, 2, 85], [2, 3, 80], [0, 3, 75], [0, 2, 55], [1, 3, 35]];
const possibleFaces = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
const cyan = "#81e5f5";
const violet = "#bfb3ff";

function filtration(threshold) {
  const edges = weightedEdges.filter(([, , weight]) => weight >= threshold);
  const components = vertices.map((_, i) => i);
  for (const [a, b] of edges) {
    const old = components[b];
    const replacement = components[a];
    components.forEach((label, i) => {
      if (label === old) components[i] = replacement;
    });
  }
  const beta0 = new Set(components).size;

  const faces = [];
  const basis = edges.map(() => 0);
  for (const face of possibleFaces) {
    const boundary = edges.reduce((mask, [a, b], index) =>
      face.includes(a) && face.includes(b) ? mask | (1 << index) : mask, 0);
    if (boundary.toString(2).replaceAll("0", "").length !== 3) continue;
    faces.push(face);
    let row = boundary;
    for (let i = edges.length - 1; i >= 0; i--) {
      if (!(row & (1 << i))) continue;
      if (!basis[i]) {
        basis[i] = row;
        break;
      }
      row ^= basis[i];
    }
  }
  const rank = basis.filter(Boolean).length;
  return { edges, faces, rank, beta0, beta1: edges.length - vertices.length + beta0 - rank };
}

function instrumentStage(name) {
  const grid = Array.from({ length: 13 }, (_, i) => {
    const s = i * 38;
    return `M${s - 125} 344l195 -178 M${s - 12} 344l-195 -178`;
  }).join(" ");
  return `<defs>
    <radialGradient id="${name}-field" cx=".54" cy=".4" r=".68">
      <stop stop-color="#172e47"/><stop offset="1" stop-color="#060c17"/>
    </radialGradient>
    <linearGradient id="${name}-metal" x2=".24" y2="1">
      <stop stop-color="#e7eef6"/><stop offset=".27" stop-color="#7c96ae"/>
      <stop offset=".52" stop-color="#c5d2df"/><stop offset=".58" stop-color="#51667f"/>
      <stop offset="1" stop-color="#192b43"/>
    </linearGradient>
    <linearGradient id="${name}-glass" x2=".55" y2="1">
      <stop stop-color="#99eafa" stop-opacity=".55"/>
      <stop offset="1" stop-color="#655dcc" stop-opacity=".17"/>
    </linearGradient>
    <radialGradient id="${name}-node">
      <stop stop-color="#fff"/><stop offset=".32" stop-color="#9fedff"/>
      <stop offset="1" stop-color="#297a95"/>
    </radialGradient>
  </defs>
  <rect width="460" height="344" fill="url(#${name}-field)"/>
  <path d="${grid}" fill="none" stroke="#6291b4" stroke-opacity=".14"/>
  <path d="M18 55V18h35 M407 18h35v37 M18 291v35h35 M407 326h35v-35"
    stroke="#52718d" stroke-opacity=".66" fill="none"/>`;
}

function drawBetti(threshold) {
  const x = (weight) => 40 + 3.85 * weight;
  const y = (beta) => 98 - 18 * beta;
  const curve = (key) => {
    let path = `M${x(0)} ${y(filtration(0)[key])}`;
    for (const weight of weightedEdges.map((edge) => edge[2]).reverse()) {
      path += `H${x(weight)}V${y(filtration(weight + 1)[key])}`;
    }
    return path + `H${x(100)}`;
  };
  const ticks = [0, 25, 50, 75, 100].map((weight) =>
    `<text x="${x(weight)}" y="119" text-anchor="middle">${weight}</text>`).join("");
  const levels = [0, 1, 2, 3, 4].map((beta) =>
    `<text x="25" y="${y(beta) + 4}" text-anchor="middle">${beta}</text>`).join("");
  const { beta0, beta1 } = filtration(threshold);
  get("betti").innerHTML = `
    <path d="M40 21V98H425" fill="none" stroke="#566d86"/>
    <path d="${curve("beta0")}" fill="none" stroke="${cyan}" stroke-width="3"/>
    <path d="${curve("beta1")}" fill="none" stroke="${violet}" stroke-width="3" stroke-dasharray="5 3"/>
    <path d="M${x(threshold)} 19V104" stroke="#eff5ff" stroke-opacity=".65" stroke-dasharray="3 4"/>
    <circle cx="${x(threshold)}" cy="${y(beta0)}" r="4" fill="${cyan}"/>
    <circle cx="${x(threshold)}" cy="${y(beta1)}" r="4" fill="${violet}"/>
    <g fill="#afc0d4" font-size="12">${ticks}${levels}<text x="232" y="135" text-anchor="middle">Edge weight threshold</text></g>`;
}

function drawTopology() {
  const threshold = Number(get("threshold").value);
  const { edges, faces, rank, beta0, beta1 } = filtration(threshold);
  const angle = Number(get("view-angle").value) * Math.PI / 180;
  const projected = vertices.map(([x, y, z]) => {
    const horizontal = x * Math.cos(angle) + z * Math.sin(angle);
    const depth = z * Math.cos(angle) - x * Math.sin(angle);
    return [230 + horizontal * 1.38, 161 + y * 1.18 + depth * .36, depth];
  });
  const point = (index) => projected[index].slice(0, 2).join(",");
  const depth = (face) => face.reduce((sum, index) => sum + projected[index][2], 0);
  const polygons = [...faces].sort((left, right) => depth(left) - depth(right)).map((face) =>
    `<polygon points="${face.map(point).join(" ")}" fill="url(#complex-glass)" stroke="#7788e9" stroke-width=".8"/>`);
  const lines = weightedEdges.map(([a, b, weight]) => {
    const [x1, y1] = projected[a];
    const [x2, y2] = projected[b];
    const active = weight >= threshold;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${active ? cyan : "#54718c"}"
      stroke-width="${active ? 2.1 : 1}" ${active ? "" : 'stroke-dasharray="3 6"'}/>
      <text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 7}" text-anchor="middle"
        fill="${active ? "#d6f6ff" : "#a9bdd1"}" stroke="#101d30" stroke-width="4" paint-order="stroke">${weight}</text>`;
  });
  const nodes = projected.map(([x, y], i) => `
    <circle cx="${x}" cy="${y}" r="14" fill="#75dafa" fill-opacity=".11" stroke="#84dcef" stroke-opacity=".46"/>
    <circle cx="${x}" cy="${y}" r="7" fill="url(#complex-node)"/>
    <text x="${x + 13}" y="${y - 14}" fill="#edf4ff" stroke="#101d30" stroke-width="4" paint-order="stroke">${"ABCD"[i]}</text>`);
  get("graph").innerHTML = instrumentStage("complex") + `
    <g font-family="monospace" font-size="13">${[...polygons, ...lines, ...nodes].join("")}</g>
    <g font-family="monospace" letter-spacing="1.15" font-size="12" fill="#c4d7e8">
      <text x="31" y="41">FLAG COMPLEX</text>
      <text x="429" y="41" text-anchor="end">τ ${threshold}</text>
      <text x="31" y="310">${edges.length} / 6 EDGES</text>
      <text x="429" y="310" text-anchor="end">RANK ∂₂  ${rank}</text>
    </g>`;
  get("view-angle-value").value = get("view-angle").value + "°";
  get("threshold-value").value = threshold;
  get("topology-equation").textContent = `β₁ = ${edges.length} − ${vertices.length} + ${beta0} − ${rank} = ${beta1}`;
  get("metrics").textContent = `β₀ = ${beta0} · β₁ = ${beta1} · ${edges.length} edges · ${faces.length} faces${edges.length === 6 ? " · 1 tetrahedron" : ""}`;
  drawBetti(threshold);
}

const armInputs = ["target-x", "target-y", "bias", "compensate"];
const linkLength = 100;

function drawArm() {
  const x = Number(get("target-x").value);
  const y = Number(get("target-y").value);
  const biasDegrees = Number(get("bias").value);
  const bias = biasDegrees * Math.PI / 180;
  const elbow = Math.acos((x * x + y * y) / (2 * linkLength ** 2) - 1);
  const shoulder = Math.atan2(y, x) - Math.atan2(Math.sin(elbow), 1 + Math.cos(elbow));
  const actualShoulder = shoulder + (get("compensate").checked ? 0 : bias);
  const jointX = linkLength * Math.cos(actualShoulder);
  const jointY = linkLength * Math.sin(actualShoulder);
  const endX = jointX + linkLength * Math.cos(actualShoulder + elbow);
  const endY = jointY + linkLength * Math.sin(actualShoulder + elbow);
  const project = (px, py) => [122 + px * 1.38 + py * .20, 213 - py * .73 - px * .22];
  const point = (px, py) => project(px, py).join(",");
  const workspace = Array.from({ length: 73 }, (_, i) => {
    const theta = i * Math.PI / 36;
    return point(2 * linkLength * Math.cos(theta), 2 * linkLength * Math.sin(theta));
  }).join(" ");
  const base = project(0, 0);
  const joint = project(jointX, jointY);
  const endpoint = project(endX, endY);
  const links = [[base, joint], [joint, endpoint]];
  const shells = links.map(([[ax, ay], [bx, by]]) => {
    const angle = Math.atan2(by - ay, bx - ax) * 180 / Math.PI;
    const length = Math.hypot(bx - ax, by - ay);
    return `<g transform="translate(${ax} ${ay}) rotate(${angle})">
      <path d="M7 -14H${length - 21}l15 6v16l-15 6H7L0 7V-7Z"
        fill="url(#drive-metal)" stroke="#b5c6d8" stroke-width=".9"/>
      <path d="M23 -7H${length - 25}l8 7-8 7H23l-7-7Z" fill="#16263a" stroke="#536c85"/>
      <path d="M27 -3H${length - 28}" stroke="#7bd4e8" stroke-width="1.4"/>
      <path d="M12 13C25 26 ${length - 24} 25 ${length - 4} 9" fill="none" stroke="#08101c" stroke-width="5"/>
      <path d="M12 13C25 26 ${length - 24} 25 ${length - 4} 9" fill="none" stroke="#889db4" stroke-width="1"/>
    </g>`;
  }).join("");
  const encoders = [base, joint].map(([cx, cy], index) => {
    const screws = Array.from({ length: 6 }, (_, i) => {
      const theta = i * Math.PI / 3;
      return `<circle cx="${13 * Math.cos(theta)}" cy="${13 * Math.sin(theta)}" r="1.65" fill="#253448"/>`;
    }).join("");
    return `<g transform="translate(${cx} ${cy})">
      <circle cy="5" r="18" fill="#080f1b" stroke="#516582"/>
      <circle r="18" fill="url(#drive-metal)" stroke="#c6d4df"/>
      <circle r="9" fill="#1b3047" stroke="#a7bdcf"/>
      <path d="M-5 2A5 5 0 0 1 5 -2" fill="none" stroke="${cyan}" stroke-width="1.6"/>
      ${screws}<text x="-23" y="29" fill="#ccdeed">J${index + 1}</text>
    </g>`;
  }).join("");
  const [tx, ty] = project(x, y);
  const [ex, ey] = endpoint;
  const error = Math.hypot(endX - x, endY - y);
  const biasArc = Array.from({ length: 21 }, (_, i) => {
    const theta = i * bias / 20;
    return point(x * Math.cos(theta) - y * Math.sin(theta), x * Math.sin(theta) + y * Math.cos(theta));
  }).join(" ");
  get("arm").innerHTML = instrumentStage("drive") + `
    <defs><clipPath id="drive-view"><rect x="20" y="53" width="420" height="244"/></clipPath></defs>
    <g clip-path="url(#drive-view)">
      <polygon points="${workspace}" fill="#59b3d3" fill-opacity=".035" stroke="#669ab7" stroke-dasharray="4 6"/>
      <path d="M${point(-80, 0)}L${point(215, 0)} M${point(0, -90)}L${point(0, 128)}" stroke="#61829b" stroke-dasharray="5 6"/>
      <path d="M${base[0] - 31} ${base[1] + 13}l55 -5 20 13-57 8Z" fill="url(#drive-metal)" stroke="#6a849b"/>
      <polyline points="${biasArc}" fill="none" stroke="${violet}" stroke-width="1.7" stroke-dasharray="3 4"/>
      ${shells}${encoders}
      <path d="M${ex - 11} ${ey - 4}h14m-6 -5v18" stroke="#cbd7e1" stroke-width="5"/>
      <circle cx="${tx}" cy="${ty}" r="12" fill="none" stroke="${cyan}" stroke-width="1.5"/>
      <path d="M${tx - 19} ${ty}h10m18 0h10 M${tx} ${ty - 19}v10m0 18v10" stroke="${cyan}"/>
      <circle cx="${ex}" cy="${ey}" r="4" fill="#fff" stroke="#30516e" stroke-width="1"/>
    </g>
    <g fill="#cae0f1" font-family="monospace" font-size="12" letter-spacing="1.05">
      <text x="31" y="41">MANIPULATOR / IK</text>
      <text x="429" y="41" text-anchor="end">LIVE MODEL</text>
      <text x="31" y="309">X ${x}   Y ${y}</text>
      <text x="429" y="309" text-anchor="end">ERROR ${error.toFixed(2)}</text>
    </g>`;
  get("target-x-value").value = x;
  get("target-y-value").value = y;
  get("bias-value").value = biasDegrees + "°";
  const uncompensatedError = 2 * Math.hypot(x, y) * Math.abs(Math.sin(bias / 2));
  get("arm-reference").textContent = `Uncompensated reference · ${uncompensatedError.toFixed(2)} model units`;
  get("arm-metrics").textContent = `Endpoint error · ${error.toFixed(2)} model units`;
}

initializeExhibits();
get("threshold").addEventListener("input", drawTopology);
get("view-angle").addEventListener("input", drawTopology);
get("reset").addEventListener("click", () => {
  get("threshold").value = get("threshold").defaultValue;
  get("view-angle").value = get("view-angle").defaultValue;
  drawTopology();
});
for (const id of armInputs) get(id).addEventListener("input", drawArm);
get("arm-reset").addEventListener("click", () => {
  for (const id of armInputs) get(id).value = get(id).defaultValue;
  get("compensate").checked = get("compensate").defaultChecked;
  drawArm();
});
drawTopology();
drawArm();

const probeInputs = ["probe-body", "probe-world", "probe-offset", "probe-noise"];
const probeSigns = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

function drawProbeExperiment() {
  const [body, world, offset, noise] = probeInputs.map((id) => {
    const value = Number(get(id).value);
    get(id + "-value").value = value.toFixed(2);
    return value;
  });
  const intention = 0.6;
  probeSigns.forEach(([u, v], index) => {
    get("probe-" + index).value = (intention + u * body + v * world + offset).toFixed(2);
  });

  const passive = Math.hypot(body + world + offset, noise / 2);
  const factorial = Math.hypot(offset, noise / 2);
  get("passive-error").value = passive.toFixed(3);
  get("factorial-error").value = factorial.toFixed(3);
  get("passive-bar").style.width = passive * 50 + "%";
  get("factorial-bar").style.width = factorial * 50 + "%";
  get("probe-note").textContent = offset === 0
    ? "Calibrated sensor · balanced estimate " + intention.toFixed(2)
    : "Offset aliases intention · balanced estimate " + (intention + offset).toFixed(2);
}

for (const id of probeInputs) get(id).addEventListener("input", drawProbeExperiment);
get("probe-offset-case").addEventListener("click", () => {
  get("probe-offset").value = 0.25;
  drawProbeExperiment();
});
get("probe-reset").addEventListener("click", () => {
  for (const id of probeInputs) get(id).value = get(id).defaultValue;
  drawProbeExperiment();
});
drawProbeExperiment();

const calibrationInputs = ["calibration-budget", "calibration-cycles", "calibration-noise", "calibration-mismatch"];
let bestCalibrationCycles = 1;

function drawCalibration() {
  const budget = Number(get("calibration-budget").value);
  const cycleControl = get("calibration-cycles");
  const maxCycles = Math.floor((budget - 1) / 4);
  cycleControl.max = maxCycles;
  const cycles = Number(cycleControl.value);
  const noise = Number(get("calibration-noise").value);
  const mismatch = Number(get("calibration-mismatch").value);
  get("calibration-budget-value").value = budget;
  get("calibration-cycles-value").value = cycles;
  get("calibration-noise-value").value = noise.toFixed(2);
  get("calibration-mismatch-value").value = mismatch.toFixed(2);

  const allocations = Array.from({ length: maxCycles }, (_, index) => {
    const motion = (index + 1) * 4;
    const reference = budget - motion;
    const variance = 0.12 ** 2 / motion + noise ** 2 / reference;
    return { motion, reference, matched: Math.sqrt(variance), actual: Math.sqrt(variance + mismatch ** 2) };
  });
  const best = allocations.reduce((minimum, row) => row.actual < minimum.actual ? row : minimum);
  bestCalibrationCycles = best.motion / 4;
  const selected = allocations[cycles - 1];
  get("calibration-result").textContent =
    `${selected.motion} motion · ${selected.reference} reference · RMSE ${selected.actual.toFixed(4)} · best ${best.actual.toFixed(4)}`;

  const x = (motion) => 58 + 410 * motion / budget;
  const maximum = Math.max(...allocations.map((row) => row.actual));
  const tick = maximum <= 0.15 ? 0.03 : maximum <= 0.25 ? 0.05 : 0.1;
  const y = (error) => 198 - 155 * error / (tick * 5);
  const lines = Array.from({ length: 6 }, (_, index) => index * tick).map((error) =>
    `<path d="M58 ${y(error)}H468" stroke="#2b4158"/><text x="48" y="${y(error) + 4}" text-anchor="end">${error.toFixed(2)}</text>`);
  const series = (key, color, dash) =>
    `<polyline points="${allocations.map((row) => [x(row.motion), y(row[key])].join(",")).join(" ")}" fill="none"
      stroke="${color}" stroke-width="2.8" stroke-dasharray="${dash}"/>`;
  get("calibration-plot").innerHTML = `
    <g fill="#b5c9dc" font-size="13" font-family="system-ui">
      <text x="58" y="23">Expected intention RMSE</text>${lines.join("")}
      <text x="58" y="219" text-anchor="middle">0</text>
      <text x="468" y="219" text-anchor="middle">${budget}</text>
      <text x="263" y="244" text-anchor="middle">Readings allocated to motion probes</text>
    </g>
    ${series("matched", cyan, "none")}${mismatch === 0 ? "" : series("actual", violet, "6 4")}
    <circle cx="${x(best.motion)}" cy="${y(best.actual)}" r="8" fill="none" stroke="#def7ff" stroke-width="1.5"/>
    <circle cx="${x(selected.motion)}" cy="${y(selected.actual)}" r="4" fill="#fff"/>`;
  get("calibration-plot").setAttribute("aria-label",
    "Expected intention error. The ring indicates the best split and the white dot indicates the selected split.");
}

for (const id of calibrationInputs) get(id).addEventListener("input", drawCalibration);
get("calibration-optimize").addEventListener("click", () => {
  get("calibration-cycles").value = bestCalibrationCycles;
  drawCalibration();
});
drawCalibration();
