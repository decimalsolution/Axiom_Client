import React, { useRef, useEffect } from "react";

const DOTS = 200;
const DOT_RADIUS = 2.2;
const LINE_DISTANCE = 120;
const DOT_SPEED = 0.5;

const random = (min: number, max: number) => Math.random() * (max - min) + min;

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const ConnectingDotsBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number>();
  const mouse = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let dots: Dot[] = Array.from({ length: DOTS }, () => ({
      x: random(0, width),
      y: random(0, height),
      vx: random(-DOT_SPEED, DOT_SPEED),
      vy: random(-DOT_SPEED, DOT_SPEED),
    }));

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    const handleMouseLeave = () => {
      mouse.current = null;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      // Draw dots
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(100, 180, 255, 0.85)";
        ctx.shadowColor = "#3b82f6";
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      // Draw lines
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINE_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.18 + 0.22 * (1 - dist / LINE_DISTANCE)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }
      // Draw lines to mouse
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
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }
    }

    function update() {
      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;
      }
    }

    function animate() {
      update();
      draw();
      animationRef.current = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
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
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        background: "linear-gradient(to bottom, #0f172a 0%, #000 100%)",
      }}
      aria-hidden="true"
    />
  );
};

export default ConnectingDotsBackground;
