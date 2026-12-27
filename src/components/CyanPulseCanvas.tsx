import { useEffect, useRef } from 'react';

export function CyanPulseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0.65;
    let mouseY = 0.35;
    let targetMouseX = 0.65;
    let targetMouseY = 0.35;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouseX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      targetMouseY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00045;
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Base profunda en #111E26
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#0a1217');
      bgGrad.addColorStop(0.55, '#111E26');
      bgGrad.addColorStop(1, '#0c161d');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Halo interactivo sutil (#DBFE01 + #FF2801)
      const glowX = width * mouseX;
      const glowY = height * mouseY;
      const radial = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.55);
      radial.addColorStop(0, 'rgba(219, 254, 1, 0.14)');
      radial.addColorStop(0.4, 'rgba(255, 40, 1, 0.08)');
      radial.addColorStop(1, 'rgba(17, 30, 38, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Haces luminosos diagonales con degradé #DBFE01 -> #FF2801 -> #111E26
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 4; i++) {
        const phase = t + i * 1.15;
        const yBase = height * (0.14 + i * 0.16) + Math.sin(phase) * 28;
        const beamGrad = ctx.createLinearGradient(0, yBase - 120, width, yBase + 160);
        beamGrad.addColorStop(0, 'rgba(17, 30, 38, 0)');
        beamGrad.addColorStop(0.35, `rgba(219, 254, 1, ${0.09 - i * 0.015})`);
        beamGrad.addColorStop(0.65, `rgba(255, 40, 1, ${0.11 - i * 0.018})`);
        beamGrad.addColorStop(1, 'rgba(17, 30, 38, 0)');

        ctx.beginPath();
        ctx.moveTo(-80, yBase - 90 + Math.cos(phase * 0.8) * 24);
        ctx.bezierCurveTo(
          width * 0.35,
          yBase - 40 + Math.sin(phase) * 45,
          width * 0.68,
          yBase + 85 + Math.cos(phase * 1.2) * 35,
          width + 100,
          yBase + 150,
        );
        ctx.lineWidth = 44 - i * 6;
        ctx.strokeStyle = beamGrad;
        ctx.stroke();
      }
      ctx.restore();

      // Grilla sutil sobre #111E26
      const spacing = 58;
      ctx.strokeStyle = 'rgba(237, 242, 246, 0.035)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Puntos reactivos en #DBFE01 cerca del cursor
      for (let x = spacing; x < width; x += spacing * 2) {
        for (let y = spacing; y < height; y += spacing * 2) {
          const dx = x - glowX;
          const dy = y - glowY;
          const dist = Math.hypot(dx, dy);
          const proximity = Math.max(0, 1 - dist / 260);
          const pulse = (Math.sin(t * 2.2 + x * 0.02 + y * 0.02) + 1) * 0.5;
          const alpha = 0.06 + proximity * 0.5 + pulse * 0.06;
          ctx.fillStyle = `rgba(219, 254, 1, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.2 + proximity * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame(1200);
    } else {
      animationId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
