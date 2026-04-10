<template>
  <canvas
    ref="canvasRef"
    class="absolute inset-0 w-full h-full pointer-events-auto"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';

interface Props {
  particleCount?: number;
  color?: string;
  lineColor?: string;
  maxDistance?: number;
  speed?: number;
  particleSize?: number;
  mouseRadius?: number;
}

const props = withDefaults(defineProps<Props>(), {
  particleCount: 60,
  color: 'rgba(59,130,246,0.5)',
  lineColor: 'rgba(59,130,246,0.12)',
  maxDistance: 140,
  speed: 0.4,
  particleSize: 2,
  mouseRadius: 180,
});

interface Particle {
  x: number; y: number; vx: number; vy: number; size: number; opacity: number;
}

const canvasRef = ref<HTMLCanvasElement | null>(null);
let ctx: CanvasRenderingContext2D | null = null;
let particles: Particle[] = [];
let animId = 0;
let mouse = { x: -1000, y: -1000 };
let dpr = 1;
let w = 0;
let h = 0;

function initParticles() {
  particles = [];
  for (let i = 0; i < props.particleCount; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * props.speed,
      vy: (Math.random() - 0.5) * props.speed,
      size: Math.random() * props.particleSize + 0.5,
      opacity: Math.random() * 0.5 + 0.3,
    });
  }
}

function resize() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const rect = canvas.parentElement?.getBoundingClientRect() ?? canvas.getBoundingClientRect();
  dpr = window.devicePixelRatio || 1;
  w = rect.width;
  h = rect.height;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  ctx = canvas.getContext('2d');
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  initParticles();
}

function draw() {
  if (!ctx) return;
  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = w;
    if (p.x > w) p.x = 0;
    if (p.y < 0) p.y = h;
    if (p.y > h) p.y = 0;

    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // gentle attraction then repulsion at close range
    if (dist < props.mouseRadius && dist > 0) {
      const force = (props.mouseRadius - dist) / props.mouseRadius;
      if (dist < props.mouseRadius * 0.3) {
        p.vx += (dx / dist) * force * 0.4;
        p.vy += (dy / dist) * force * 0.4;
      } else {
        p.vx -= (dx / dist) * force * 0.08;
        p.vy -= (dy / dist) * force * 0.08;
      }
    }

    p.vx *= 0.985;
    p.vy *= 0.985;
    const maxV = props.speed * 2;
    p.vx = Math.max(-maxV, Math.min(maxV, p.vx));
    p.vy = Math.max(-maxV, Math.min(maxV, p.vy));

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = props.color;
    ctx.globalAlpha = p.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const ddx = p.x - p2.x;
      const ddy = p.y - p2.y;
      const d = Math.sqrt(ddx * ddx + ddy * ddy);
      if (d < props.maxDistance) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = props.lineColor;
        ctx.globalAlpha = 1 - d / props.maxDistance;
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    if (dist < props.mouseRadius * 1.5) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle = props.lineColor;
      ctx.globalAlpha = Math.max(0, (1 - dist / (props.mouseRadius * 1.5)) * 0.7);
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  animId = requestAnimationFrame(draw);
}

function onMouseMove(e: MouseEvent) {
  const rect = canvasRef.value?.getBoundingClientRect();
  if (!rect) return;
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
}

function onMouseLeave() {
  mouse.x = -1000;
  mouse.y = -1000;
}

onMounted(() => {
  resize();
  draw();
  window.addEventListener('resize', resize);
});

onUnmounted(() => {
  cancelAnimationFrame(animId);
  window.removeEventListener('resize', resize);
});

watch(() => props.particleCount, () => { resize(); });
</script>
