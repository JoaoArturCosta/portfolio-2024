type Fleck = { x: number; y: number; size: number; phase: number; speed: number };

export function paintPortrait(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const target = canvas.getContext("2d");
  if (!target) return;
  const ctx = target;
  const print = document.createElement("canvas");
  const plate = print.getContext("2d")!;
  const sample = document.createElement("canvas");
  const scan = sample.getContext("2d", { willReadFrequently: true })!;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const owner = canvas.parentElement!;
  const flecks: Fleck[] = [];
  let unit = 1;
  let frame = 0;
  let visible = false;
  let pointer: { x: number; y: number } | null = null;
  let last = 0;

  function prepare() {
    const width = canvas.clientWidth;
    if (!width) return;
    const px = Math.min(2, 2400 / width);
    unit = px;
    const w = Math.round(width * px);
    const step = Math.max(2.15, width / 298);
    const n = Math.round(width / step);
    print.width = canvas.width = w;
    print.height = canvas.height = w;
    sample.width = sample.height = n;
    scan.drawImage(image, 0, 0, n, n);
    const data = scan.getImageData(0, 0, n, n).data;
    flecks.length = 0;
    let seed = 63;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pitch = w / n;

    // Offset every other row, like an angled halftone screen.
    plate.fillStyle = "#181816";
    for (let row = 0; row < n; row++) {
      const v = row / n;
      for (let col = 0; col < n; col++) {
        const u = col / n;
        const ink = (250 - data[4 * (row * n + col)]) / 238;
        if (ink <= 0.01) continue;
        const edge = u + 0.07 * Math.sin(v * 8) - 0.037 * Math.sin(v * 21);
        const falloff = Math.max(0, (edge - 0.583) * 2.85);
        const scatter = falloff * falloff * Math.min(1, Math.max(0, (0.78 - v) * 6));
        const size = pitch * Math.min(0.82, 0.63 * ink + 0.13 * Math.sqrt(ink)) * (0.88 + 0.24 * random());
        const push = scatter * random() ** 3;
        const x = (col + (row % 2) / 2 + 0.25) * pitch + push * w * 0.64;
        const y = (row + 0.5) * pitch + push * (random() - 0.62) * w * 0.33;
        if (y < 0 || x > w * 1.01 || random() < scatter * 0.47) continue;
        if (scatter > 0.003 && (random() < falloff * 0.32 || push > 0.12)) {
          flecks.push({ x, y, size, phase: random() * 6.28, speed: 0.3 + random() });
          continue;
        }
        plate.beginPath();
        plate.arc(x, y, size, 0, 2 * Math.PI);
        plate.fill();
      }
    }
    draw(0);
    canvas.dataset.ready = "true";
    schedule();
  }

  function draw(time: number) {
    const w = canvas.width;
    ctx.clearRect(0, 0, w, w);
    ctx.drawImage(print, 0, 0);
    ctx.fillStyle = "#181816";
    const pulse = owner.dataset.active === "true" ? 11 : 1;
    for (const dot of flecks) {
      const wave = time * dot.speed + dot.phase;
      const offset = unit * (3 + dot.speed * 5) * pulse;
      let x = dot.x + Math.cos(wave) * offset;
      let y = dot.y + Math.sin(wave) * offset * 0.66;
      if (pointer) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const force = Math.max(0, 1 - (dx * dx + dy * dy) / (w * w * 0.034));
        x += dx * force;
        y += dy * force;
      }
      ctx.fillRect(x - dot.size, y - dot.size, dot.size * 1.8, dot.size * 1.8);
    }

    if (pointer) {
      ctx.save();
      const { x, y } = pointer;
      const r = w * 0.18;
      const lens = ctx.createRadialGradient(x, y, 0, x, y, r);
      lens.addColorStop(0, "#000");
      lens.addColorStop(0.5, "#000b");
      lens.addColorStop(1, "#0000");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = lens;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.restore();
    }
  }

  function tick(now: number) {
    frame = 0;
    if (now - last > (pointer ? 15 : 40)) {
      draw(now / 1000);
      last = now;
    }
    schedule();
  }

  function schedule() {
    if (visible && owner.dataset.ink === "true" && !reduce.matches && !frame) {
      frame = requestAnimationFrame(tick);
    }
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "touch" || reduce.matches) return;
    const rect = canvas.getBoundingClientRect();
    pointer = { x: (event.clientX - rect.x) * unit, y: (event.clientY - rect.y) * unit };
    owner.style.setProperty("--lens", `${event.clientX - rect.x}px ${event.clientY - rect.y}px`);
    owner.dataset.hover = "true";
  }
  function leave() {
    pointer = null;
    delete owner.dataset.hover;
  }
  const resize = new ResizeObserver(prepare);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  const switchEffect = new MutationObserver(schedule);
  resize.observe(canvas);
  visibility.observe(canvas);
  switchEffect.observe(owner, { attributes: true, attributeFilter: ["data-ink"] });
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", leave);
  reduce.addEventListener("change", schedule);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    visibility.disconnect();
    switchEffect.disconnect();
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", leave);
    reduce.removeEventListener("change", schedule);
  };
}
