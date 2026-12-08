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

const vertices = [[112, 62], [350, 62], [350, 220], [112, 220]];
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

function grid(id, width, height) {
  return `<defs><pattern id="${id}" width="23" height="23" patternUnits="userSpaceOnUse">
    <path d="M23 0H0V23" fill="none" stroke="#1f3249"/>
  </pattern></defs><rect width="${width}" height="${height}" fill="url(#${id})"/>`;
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
  const polygons = faces.map((face) =>
    `<polygon points="${face.map((i) => vertices[i].join(",")).join(" ")}" fill="#48bdd6" fill-opacity=".14"/>`);
  const lines = weightedEdges.map(([a, b, weight]) => {
    const [x1, y1] = vertices[a];
    const [x2, y2] = vertices[b];
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
      stroke="${weight >= threshold ? cyan : "#435872"}" stroke-width="${weight >= threshold ? 3 : 1.5}"
      ${weight >= threshold ? "" : 'stroke-dasharray="5 6"'}/>`;
  });
  const nodes = vertices.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="17" fill="#132b40" stroke="${cyan}" stroke-width="2"/>
    <text x="${x}" y="${y + 5}" text-anchor="middle" fill="#edf4ff" font-size="14">${"ABCD"[i]}</text>`);
  get("graph").innerHTML = grid("complex-grid", 460, 275) + [...polygons, ...lines, ...nodes].join("");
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
  const originX = 114;
  const originY = 167;
  const point = (px, py) => `${originX + px},${originY - py}`;
  const links = [point(0, 0), point(jointX, jointY), point(endX, endY)].join(" ");
  get("arm").innerHTML = grid("arm-grid", 460, 320) + `
    <path d="M30 ${originY}H425 M${originX} 24V295" stroke="#506681" stroke-dasharray="5 6"/>
    <text x="428" y="${originY + 4}" fill="#afc0d4" font-size="13">X</text>
    <text x="${originX - 5}" y="19" fill="#afc0d4" font-size="13">Y</text>
    <rect x="${originX - 27}" y="${originY + 14}" width="54" height="12" rx="4" fill="#324b66"/>
    <polyline points="${links}" fill="none" stroke="#25394d" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="${links}" fill="none" stroke="#91a9bf" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${originX}" cy="${originY}" r="12" fill="#152941" stroke="#b4c5d8" stroke-width="3"/>
    <circle cx="${originX + jointX}" cy="${originY - jointY}" r="10" fill="#152941" stroke="#b4c5d8" stroke-width="3"/>
    <polyline points="${point(x, y)} ${point(endX, endY)}" fill="none" stroke="${violet}" stroke-dasharray="4 4" stroke-width="2"/>
    <circle cx="${originX + x}" cy="${originY - y}" r="10" fill="none" stroke="${cyan}" stroke-width="2"/>
    <circle cx="${originX + endX}" cy="${originY - endY}" r="4" fill="#fff"/>`;
  get("target-x-value").value = x;
  get("target-y-value").value = y;
  get("bias-value").value = biasDegrees + "°";
  get("arm-metrics").textContent = `Endpoint error · ${Math.hypot(endX - x, endY - y).toFixed(2)} model units`;
}

initializeExhibits();
get("threshold").addEventListener("input", drawTopology);
get("reset").addEventListener("click", () => {
  get("threshold").value = get("threshold").defaultValue;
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
