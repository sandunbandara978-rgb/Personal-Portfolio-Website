import { useEffect, useRef } from 'react';

// ── Light Galaxy Canvas Engine ────────────────────────────────
// Renders: soft light nebula clouds, floating pastel cosmos particles,
// orbital constellation lines, shooting star sparkles — on a pure white background

export default function GalaxyCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let width, height;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Cosmic Star / Particle Pool (Vibrant / Darker particles for light BG) ──
    const STAR_COUNT = 240;
    const stars = Array.from({ length: STAR_COUNT }, () => createStar(width, height));

    function createStar(w, h) {
      const layers = [
        { r: () => Math.random() * 1.0 + 0.5, speed: 0.15 },
        { r: () => Math.random() * 1.8 + 0.8, speed: 0.35 },
        { r: () => Math.random() * 2.8 + 1.2, speed: 0.6 },
      ];
      const layer = layers[Math.floor(Math.random() * 3)];
      // Hues: indigo, purple, electric blue, magenta, cyan
      const hue = [250, 270, 210, 320, 190][Math.floor(Math.random() * 5)];
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: layer.r(),
        speed: layer.speed,
        opacity: Math.random() * 0.55 + 0.15,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.008 + Math.random() * 0.02,
        color: `hsl(${hue}, 85%, 55%)`,
      };
    }

    // ── Shooting Star Sparkles ────────────────────────────────
    const shooters = [];
    function spawnShooter() {
      return {
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.5,
        speed: 6 + Math.random() * 8,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        opacity: 0.85,
        hue: [260, 210, 320][Math.floor(Math.random() * 3)],
        tail: [],
      };
    }
    let shooterTimer = 0;

    // ── Vibrant Light Nebulae (Pastel cosmic clouds behind text) ──
    const nebulae = [
      { cx: 0.50, cy: 0.40, r: 0.42, h: 260, s: 85, l: 65, alpha: 0.28 }, // Vivid Purple-Indigo centerpiece
      { cx: 0.25, cy: 0.30, r: 0.35, h: 210, s: 90, l: 60, alpha: 0.22 }, // Electric Blue left
      { cx: 0.75, cy: 0.45, r: 0.38, h: 320, s: 85, l: 65, alpha: 0.20 }, // Pink Magenta right
      { cx: 0.35, cy: 0.65, r: 0.30, h: 185, s: 85, l: 55, alpha: 0.18 }, // Cyan bottom-left
      { cx: 0.65, cy: 0.20, r: 0.28, h: 280, s: 80, l: 68, alpha: 0.22 }, // Violet top-right
    ];

    // ── Floating Light Dust ──────────────────────────────────
    const DUST_COUNT = 60;
    const dust = Array.from({ length: DUST_COUNT }, () => ({
      x: Math.random() * 1,
      y: Math.random() * 1,
      r: Math.random() * 2.0 + 0.8,
      opacity: Math.random() * 0.35 + 0.1,
      drift: (Math.random() - 0.5) * 0.0004,
      vy: -0.0001 - Math.random() * 0.00015,
      hue: [250, 210, 310][Math.floor(Math.random() * 3)],
    }));

    // ── Main Render Loop ─────────────────────────────────────
    let frame = 0;
    function draw() {
      animId = requestAnimationFrame(draw);
      frame++;

      // Pure white base background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      // Subtle radial light gradient
      const bgGrd = ctx.createRadialGradient(
        width * 0.5, height * 0.4, 0,
        width * 0.5, height * 0.4, Math.max(width, height) * 0.75
      );
      bgGrd.addColorStop(0, '#FAFAFF');
      bgGrd.addColorStop(0.5, '#F5F5FE');
      bgGrd.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = bgGrd;
      ctx.fillRect(0, 0, width, height);

      // ── Draw Vibrant Light Nebulae Blobs ──
      nebulae.forEach((n) => {
        // Slow movement oscillation
        const ox = Math.sin(frame * 0.005 + n.h) * 15;
        const oy = Math.cos(frame * 0.006 + n.h) * 12;
        const cx = n.cx * width + ox;
        const cy = n.cy * height + oy;
        const radius = n.r * Math.max(width, height);

        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grd.addColorStop(0, `hsla(${n.h}, ${n.s}%, ${n.l}%, ${n.alpha})`);
        grd.addColorStop(0.5, `hsla(${n.h}, ${n.s}%, ${n.l}%, ${n.alpha * 0.4})`);
        grd.addColorStop(1, `hsla(${n.h}, ${n.s}%, ${n.l}%, 0)`);

        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── Pulsing Center Aura (Behind Name) ──
      const cx = width / 2;
      const cy = height / 2 - 30;
      const pulse = 0.9 + 0.1 * Math.sin(frame * 0.015);
      const auraRadius = width * 0.32 * pulse;
      const auraGrd = ctx.createRadialGradient(cx, cy, 0, cx, cy, auraRadius);
      auraGrd.addColorStop(0, 'rgba(120, 80, 255, 0.28)');
      auraGrd.addColorStop(0.35, 'rgba(0, 150, 255, 0.16)');
      auraGrd.addColorStop(0.7, 'rgba(230, 100, 255, 0.08)');
      auraGrd.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = auraGrd;
      ctx.beginPath();
      ctx.arc(cx, cy, auraRadius, 0, Math.PI * 2);
      ctx.fill();

      // ── Draw Dust Particles ──
      dust.forEach((d) => {
        d.x += d.drift;
        d.y += d.vy;
        if (d.y < -0.02) {
          d.y = 1.02;
          d.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${d.hue}, 80%, 55%, ${d.opacity})`;
        ctx.fill();
      });

      // ── Draw Celestial Stars / Sparkles ──
      stars.forEach((star) => {
        star.twinklePhase += star.twinkleSpeed;
        const twinkle = 0.4 + 0.6 * Math.sin(star.twinklePhase);
        const alpha = star.opacity * twinkle;

        // Glow ring around particle
        const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.r * 3);
        glow.addColorStop(0, star.color.replace('hsl', 'hsla').replace(')', `,${alpha * 0.6})`));
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r * 3, 0, Math.PI * 2);
        ctx.fill();

        // Particle Core
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.color.replace('hsl', 'hsla').replace(')', `,${alpha})`);
        ctx.fill();
      });

      // ── Shooting Stars ──
      shooterTimer++;
      if (shooterTimer > 80 + Math.random() * 100) {
        shooters.push(spawnShooter());
        shooterTimer = 0;
      }

      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i];
        s.tail.push({ x: s.x, y: s.y });
        if (s.tail.length > 15) s.tail.shift();

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity -= 0.02;

        if (s.opacity <= 0 || s.x > width + 50 || s.y > height + 50) {
          shooters.splice(i, 1);
          continue;
        }

        // Tail
        for (let j = 0; j < s.tail.length; j++) {
          const t = s.tail[j];
          const a = (j / s.tail.length) * s.opacity * 0.7;
          ctx.beginPath();
          ctx.arc(t.x, t.y, (j / s.tail.length) * 2, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${s.hue}, 85%, 55%, ${a})`;
          ctx.fill();
        }

        // Head
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue}, 90%, 50%, ${s.opacity})`;
        ctx.fill();
      }
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}
