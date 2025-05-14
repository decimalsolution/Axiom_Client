import React, { useRef, useEffect } from "react";

const DOTS = 300;
const DOT_RADIUS = 2.2;
const LINE_DISTANCE = 120;
const DOT_SPEED = 0.5;

const random = (min: number, max: number) => Math.random() * (max - min) + min;

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number; // For parallax
}

const ConnectingDotsBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number>();
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const gradientStep = useRef(0);
  const parentSize = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Get parent element
    const parent = canvas.parentElement;
    if (!parent) return;

    // Helper to set canvas size to parent size
    const setCanvasSize = () => {
      const rect = parent.getBoundingClientRect();
      parentSize.current = { width: rect.width, height: rect.height };
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    setCanvasSize();

    // Use ResizeObserver for parent size changes
    const resizeObserver = new window.ResizeObserver(() => {
      setCanvasSize();
    });
    resizeObserver.observe(parent);

    let width = parentSize.current.width;
    let height = parentSize.current.height;
    // Dots array must be recreated on resize
    let dots: Dot[] = Array.from({ length: DOTS }, () => ({
      x: random(0, width),
      y: random(0, height),
      vx: random(-DOT_SPEED, DOT_SPEED),
      vy: random(-DOT_SPEED, DOT_SPEED),
      depth: random(0.5, 1.5),
    }));

    // Recreate dots on parent resize
    const handleResize = () => {
      width = parentSize.current.width;
      height = parentSize.current.height;
      canvas.width = width;
      canvas.height = height;
      // Optionally, reposition dots to fit new size
      dots = Array.from({ length: DOTS }, () => ({
        x: random(0, width),
        y: random(0, height),
        vx: random(-DOT_SPEED, DOT_SPEED),
        vy: random(-DOT_SPEED, DOT_SPEED),
        depth: random(0.5, 1.5),
      }));
    };

    // Listen for mouse events
    const handleMouseMove = (e: MouseEvent) => {
      // Mouse position relative to canvas
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleMouseLeave = () => {
      mouse.current = null;
    };
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    function drawBackground() {
      if (!ctx) return;
      gradientStep.current += 0.002;
      const t = Math.sin(gradientStep.current) * 0.5 + 0.5;
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, `#032450`);
      grad.addColorStop(Math.max(0.15, t * 0.3), `#032450`);
      grad.addColorStop(Math.max(0.45, t * 0.6), `#16253a`);
      grad.addColorStop(1, `#000814`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    function draw() {
      if (!ctx) return;
      drawBackground();
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, DOT_RADIUS * dot.depth, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(100, 180, 255, 0.85)";
        ctx.shadowColor = "#3b82f6";
        ctx.shadowBlur = 6 * dot.depth;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINE_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            const avgDepth = (dots[i].depth + dots[j].depth) / 2;
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.13 + 0.18 * avgDepth * (1 - dist / LINE_DISTANCE)})`;
            ctx.lineWidth = 1.1 * avgDepth;
            ctx.stroke();
          }
        }
      }
      if (mouse.current) {
        for (const dot of dots) {
          const dx = dot.x - mouse.current.x;
          const dy = dot.y - mouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINE_DISTANCE * 1.1) {
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(mouse.current.x, mouse.current.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.22 + 0.28 * (1 - dist / (LINE_DISTANCE * 1.1))})`;
            ctx.lineWidth = 1.2 * dot.depth;
            ctx.stroke();
          }
        }
      }
    }

    function update() {
      for (const dot of dots) {
        dot.x += dot.vx * dot.depth;
        dot.y += dot.vy * dot.depth;
        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;
        if (mouse.current) {
          const dx = dot.x - mouse.current.x;
          const dy = dot.y - mouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            const force = ((90 - dist) / 90) * 0.7 * dot.depth;
            dot.vx += (dx / dist) * force;
            dot.vy += (dy / dist) * force;
            dot.vx = Math.max(Math.min(dot.vx, DOT_SPEED * 2), -DOT_SPEED * 2);
            dot.vy = Math.max(Math.min(dot.vy, DOT_SPEED * 2), -DOT_SPEED * 2);
          }
        }
      }
    }

    function animate() {
      width = parentSize.current.width;
      height = parentSize.current.height;
      if (canvas) {
        canvas.width = width;
        canvas.height = height;
      }
      update();
      draw();
      animationRef.current = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      const cleanupCanvas = canvasRef.current;
      resizeObserver.disconnect();
      if (cleanupCanvas) {
        cleanupCanvas.removeEventListener("mousemove", handleMouseMove);
        cleanupCanvas.removeEventListener("mouseleave", handleMouseLeave);
      }
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
};

export default ConnectingDotsBackground;
