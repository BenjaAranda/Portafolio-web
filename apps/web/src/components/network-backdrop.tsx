'use client';

import { useEffect, useRef } from 'react';

/*
 * One continuous network of nodes and lines drawn behind the sections from
 * Proyectos to Stack. The canvas is only as big as the viewport (it sticks while
 * the stage scrolls past) and draws the part of the network that is on screen,
 * so it stays sharp at any pixel ratio without a huge bitmap.
 */

type Node = { x: number; y: number; r: number; phase: number; far: boolean };
type Edge = [number, number];

let CELL = 150; // average spacing between nodes, in CSS px (smaller on phones)
const FAR_PARALLAX = 0.55; // the blurred back layer moves slower than the page

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function build(width: number, height: number, viewport: number) {
  const rand = seeded(20261214);
  const nodes: Node[] = [];
  const cols = Math.ceil(width / CELL) + 1;
  const rows = Math.ceil(height / CELL) + 1;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      // Some cells stay empty, some get two nodes: uneven clusters like a real mesh.
      const count = rand() < 0.22 ? 0 : rand() < 0.3 ? 2 : 1;
      for (let i = 0; i < count; i += 1) {
        nodes.push({
          x: (col + rand()) * CELL - CELL / 2,
          y: (row + rand()) * CELL - CELL / 2,
          r: 1.1 + rand() * 1.5,
          phase: rand() * Math.PI * 2,
          far: false,
        });
      }
    }
  }
  const near = nodes.length;
  // Back layer: fewer, bigger, softer points (the out-of-focus depth).
  const farCount = Math.round(near * 0.35);
  for (let i = 0; i < farCount; i += 1) {
    nodes.push({
      x: rand() * width,
      // Spread so the slower layer still covers the screen at every scroll point.
      y: rand() * (height * FAR_PARALLAX + viewport) - viewport * FAR_PARALLAX,
      r: 3 + rand() * 5,
      phase: rand() * Math.PI * 2,
      far: true,
    });
  }

  const edges: Edge[] = [];
  const seen = new Set<string>();
  const link = (from: number, to: number) => {
    const key = from < to ? `${from}-${to}` : `${to}-${from}`;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push([from, to]);
  };
  const connect = (start: number, end: number, maxDistance: number, perNode: number) => {
    for (let i = start; i < end; i += 1) {
      const a = nodes[i];
      const nearest: { index: number; d: number }[] = [];
      for (let j = start; j < end; j += 1) {
        if (i === j) continue;
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        if (Math.abs(dx) > maxDistance || Math.abs(dy) > maxDistance) continue;
        const d = Math.hypot(dx, dy);
        if (d < maxDistance) nearest.push({ index: j, d });
      }
      nearest.sort((p, q) => p.d - q.d);
      nearest.slice(0, perNode).forEach(({ index }) => link(i, index));
    }
  };
  connect(0, near, CELL * 1.7, 3);
  connect(near, nodes.length, CELL * 2.6, 2);
  return { nodes, edges, near };
}

export function NetworkBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !stage || !context) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let network = build(1, 1, 1);
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let line = '';
    let dot = '';
    let glow = '';

    const readColors = () => {
      const styles = getComputedStyle(canvas);
      line = styles.getPropertyValue('--network-line').trim() || '64 150 255';
      dot = styles.getPropertyValue('--network-dot').trim() || '190 225 255';
      glow = styles.getPropertyValue('--network-glow').trim() || '40 120 255';
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      CELL = width < 760 ? 105 : 150;
      network = build(width, stage.offsetHeight + height, height);
      readColors();
    };

    const draw = (time: number) => {
      const stageTop = stage.getBoundingClientRect().top;
      const t = still.matches ? 0 : time / 1000;
      const { nodes, edges, near } = network;
      const points = nodes.map((node, index) => {
        const drift = still.matches ? 0 : node.far ? 10 : 5;
        const shift = index < near ? stageTop : stageTop * FAR_PARALLAX;
        return {
          x: node.x + Math.sin(t * 0.35 + node.phase) * drift,
          y: node.y + shift + Math.cos(t * 0.28 + node.phase) * drift,
        };
      });
      const onScreen = (y: number) => y > -CELL * 2 && y < height + CELL * 2;

      context.clearRect(0, 0, width, height);
      context.lineCap = 'round';

      // Back layer first: soft wide lines and blurred dots.
      for (const [from, to] of edges) {
        if (from < near) continue;
        const a = points[from];
        const b = points[to];
        if (!onScreen(a.y) && !onScreen(b.y)) continue;
        context.strokeStyle = `rgb(${glow} / 0.18)`;
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
      for (let i = near; i < nodes.length; i += 1) {
        const p = points[i];
        if (!onScreen(p.y)) continue;
        const radius = nodes[i].r * 2.2;
        const blur = context.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        blur.addColorStop(0, `rgb(${glow} / 0.45)`);
        blur.addColorStop(1, `rgb(${glow} / 0)`);
        context.fillStyle = blur;
        context.beginPath();
        context.arc(p.x, p.y, radius, 0, Math.PI * 2);
        context.fill();
      }

      // Sharp layer: thin lines, bright nodes with a small halo.
      context.lineWidth = 0.9;
      for (const [from, to] of edges) {
        if (from >= near) continue;
        const a = points[from];
        const b = points[to];
        if (!onScreen(a.y) && !onScreen(b.y)) continue;
        context.strokeStyle = `rgb(${line} / 0.55)`;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
      for (let i = 0; i < near; i += 1) {
        const p = points[i];
        if (!onScreen(p.y)) continue;
        const { r, phase } = nodes[i];
        const pulse = still.matches ? 1 : 0.75 + 0.25 * Math.sin(t * 1.1 + phase);
        const halo = context.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
        halo.addColorStop(0, `rgb(${glow} / ${0.5 * pulse})`);
        halo.addColorStop(1, `rgb(${glow} / 0)`);
        context.fillStyle = halo;
        context.beginPath();
        context.arc(p.x, p.y, r * 5, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = `rgb(${dot} / ${0.95 * pulse})`;
        context.beginPath();
        context.arc(p.x, p.y, r, 0, Math.PI * 2);
        context.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = visible && !still.matches ? requestAnimationFrame(loop) : 0;
    };
    const request = () => {
      if (!frame && visible) frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    observer.observe(stage);

    const sizeObserver = new ResizeObserver(() => {
      resize();
      request();
    });
    sizeObserver.observe(stage);

    const themeObserver = new MutationObserver(() => {
      readColors();
      request();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // With reduced motion the network does not move by itself, but it still
    // has to follow the page when it scrolls.
    const onScroll = () => request();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    resize();
    request();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="network-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
