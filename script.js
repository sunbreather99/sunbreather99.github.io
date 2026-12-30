// ===== Interactive Dice Chart Tabs =====
const chartData = {
  dropout: {
    aLabel: "Without modality dropout",
    aVal: 46.2,
    bLabel: "With modality dropout",
    bVal: 74.7,
    caption: "Incomplete-modality HD95 also dropped from ~259 mm to 30 mm.",
  },
  all: {
    aLabel: "MoME+ (All 4 modalities)",
    aVal: 88.9,
    bLabel: "Our UNETR++-based model",
    bVal: 89.2,
    caption: "3.7× fewer parameters, 97.2% fewer GFLOPs/patch, 18.4× lower latency (0.57 s vs 10.5 s).",
  },
  incomplete: {
    aLabel: "MoME+ (Incomplete inputs)",
    aVal: 82.3,
    bLabel: "Our UNETR++-based model",
    bVal: 76.7,
    caption: "Zero-shot BraTS-Africa trade-off: 66.6% vs 74.8% Dice across all 15 subsets.",
  },
};

const tabs = document.querySelectorAll(".chart-tab");
const barALabel = document.getElementById("bar-a-label");
const barAVal = document.getElementById("bar-a-val");
const barAFill = document.getElementById("bar-a-fill");
const barBLabel = document.getElementById("bar-b-label");
const barBVal = document.getElementById("bar-b-val");
const barBFill = document.getElementById("bar-b-fill");
const chartCaption = document.getElementById("chart-caption");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const mode = tab.dataset.mode;
    const data = chartData[mode];
    if (!data) return;

    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    barALabel.textContent = data.aLabel;
    barAVal.textContent = `${data.aVal.toFixed(1)}%`;
    barAFill.style.width = `${data.aVal}%`;

    barBLabel.textContent = data.bLabel;
    barBVal.textContent = `${data.bVal.toFixed(1)}%`;
    barBFill.style.width = `${data.bVal}%`;

    chartCaption.textContent = data.caption;
  });
});

// ===== 3D Dotted Torus-Knot Canvas =====
const canvas = document.getElementById("particle-canvas");
const toggleBtn = document.getElementById("toggle-motion");

if (canvas) {
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = prefersReduced;
  let angle = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const count = 420;
  const points = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const p = 2;
    const q = 3;
    const r = Math.cos(q * t) + 2.15;
    points.push({
      x: r * Math.cos(p * t),
      y: r * Math.sin(p * t),
      z: -Math.sin(q * t) * 1.15,
      hue: i / count,
    });
  }

  function draw() {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.min(w, h) * 0.14;
    const cosY = Math.cos(angle);
    const sinY = Math.sin(angle);
    const cosX = Math.cos(angle * 0.45);
    const sinX = Math.sin(angle * 0.45);

    const projected = points.map((pt) => {
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;
      const depth = 6 / (6 - z2);
      return {
        sx: cx + x1 * scale * depth,
        sy: cy + y2 * scale * depth,
        depth,
        z: z2,
        hue: pt.hue,
      };
    });

    projected.sort((a, b) => a.z - b.z);

    for (const pt of projected) {
      const alpha = Math.min(0.95, Math.max(0.18, 0.25 + (pt.depth - 0.6) * 0.9));
      const radius = Math.max(1.2, pt.depth * 2.2);
      const r = Math.round(145 - pt.hue * 65);
      const g = Math.round(125 + pt.hue * 105);
      const b = 255;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
      ctx.fill();
    }
  }

  function animate() {
    draw();
    if (!paused) {
      angle += 0.0065;
    }
    requestAnimationFrame(animate);
  }

  if (toggleBtn) {
    const updateBtn = () => {
      toggleBtn.setAttribute("aria-pressed", String(paused));
      toggleBtn.innerHTML = paused
        ? '<span class="motion-icon" aria-hidden="true">▷</span> PLAY MOTION'
        : '<span class="motion-icon" aria-hidden="true">Ⅱ</span> PAUSE MOTION';
    };
    updateBtn();
    toggleBtn.addEventListener("click", () => {
      paused = !paused;
      updateBtn();
    });
  }

  animate();
}
