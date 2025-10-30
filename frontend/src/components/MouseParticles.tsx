import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  lineWidth: number;
  segments: { start: number; end: number }[];
}

export default function MouseParticles({ count = 100 }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    type Particle = {
      x: number;
      y: number;
      r: number;
      dx: number;
      dy: number;
    };

    const particles: Particle[] = [];
    const ripples: Ripple[] = [];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 4 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5
      });
    }

    const mouse = { x: null as number | null, y: null as number | null, radius: 100 };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // update particles
      for (const p of particles) {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > width) p.dx = -p.dx;
        if (p.y < 0 || p.y > height) p.dy = -p.dy;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const angle = Math.atan2(dy, dx);
            const force = (mouse.radius - dist) / mouse.radius;
            p.dx += Math.cos(angle) * force;
            p.dy += Math.sin(angle) * force;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#0b5ed7cc";
        ctx.fill();
      }

      // create ripple at mouse
      if (mouse.x !== null && mouse.y !== null) {
        ripples.push({
          x: mouse.x,
          y: mouse.y,
          radius: 0,
          alpha: 0.6,
          lineWidth: 2 + Math.random() * 2,
          segments: [
            { start: Math.random() * Math.PI * 2, end: Math.random() * Math.PI * 2 },
            { start: Math.random() * Math.PI * 2, end: Math.random() * Math.PI * 2 },
            { start: Math.random() * Math.PI * 2, end: Math.random() * Math.PI * 2 },
          ],
        });
      }

      // draw ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        ctx.strokeStyle = `rgba(11, 94, 215, ${r.alpha})`;
        ctx.lineWidth = r.lineWidth;

        for (const seg of r.segments) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, seg.start, seg.end);
          ctx.stroke();
        }

        r.radius += 2;
        r.alpha -= 0.01;

        if (r.alpha <= 0) ripples.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [count]);
  const customCursor =
  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 64 64\"><path fill=\"%239c34c2\" d=\"M53.116,52.306l-3.792,3.792c-1.172,1.172-3.071,1.172-4.243,0L23.612,34.629 c-1.172-1.172-1.172-3.071,0-4.243l3.792-3.792c1.172-1.172,3.071-1.172,4.243,0l21.469,21.469 C54.288,49.235,54.288,51.135,53.116,52.306z\"/><path fill=\"%2337d0ee\" d=\"M49.111,27.889L24.906,52.094c-1.818,1.818-4.916,1.052-5.678-1.403L8.162,15.419 c-0.815-2.626,1.649-5.09,4.275-4.275l35.271,11.066C50.163,22.972,50.929,26.071,49.111,27.889z\"/><path fill=\"%23fff\" d=\"M31.933,17.261l-19.496-6.117c-2.626-0.815-5.09,1.649-4.275,4.275l6.414,20.444l0,0 c2.491-1.245,3.847-4.439,3.013-7.096l-3.173-10.115c-0.242-0.771,0.483-1.495,1.254-1.253l9.995,3.136 C28.303,21.365,31.106,19.895,31.933,17.261z\" opacity=\".3\"/><path d=\"M24.906,52.094l24.205-24.205c0.539-0.539,0.845-1.19,0.953-1.86 c-1.96-1.511-4.776-1.39-6.572,0.407L23.471,46.458c-1.801,1.801-1.92,4.622-0.398,6.584C23.733,52.93,24.375,52.625,24.906,52.094 z\" opacity=\".15\"/><ellipse cx=\"32\" cy=\"61\" opacity=\".3\" rx=\"24.5\" ry=\"3\"/><line x1=\"13.012\" x2=\"16.979\" y1=\"14.989\" y2=\"16.234\" fill=\"none\" stroke=\"%23fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-miterlimit=\"10\" stroke-width=\"3\"/></svg>') 0 0, auto";
  const handCursor = 
  "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 256 256\"><g fill=\"%235cb1fa\" fill-rule=\"nonzero\" stroke=\"none\" stroke-width=\"1\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-dasharray=\"\" stroke-dashoffset=\"0\" font-family=\"none\" font-weight=\"none\" font-size=\"none\" text-anchor=\"none\" style=\"mix-blend-mode:normal\"><g transform=\"scale(4,4)\"><path d=\"M31,33c-0.552,0 -1,0.448 -1,1c0,0.186 0,7.814 0,8c0,0.552 0.448,1 1,1c0.552,0 1,-0.448 1,-1c0,-0.186 0,-7.814 0,-8c0,-0.552 -0.448,-1 -1,-1zM37,33c-0.552,0 -1,0.448 -1,1c0,0.186 0,7.814 0,8c0,0.552 0.448,1 1,1c0.552,0 1,-0.448 1,-1c0,-0.186 0,-7.814 0,-8c0,-0.552 -0.448,-1 -1,-1zM43,33c-0.552,0 -1,0.448 -1,1c0,0.186 0,7.814 0,8c0,0.552 0.448,1 1,1c0.552,0 1,-0.448 1,-1c0,-0.186 0,-7.814 0,-8c0,-0.552 -0.448,-1 -1,-1zM51.779,20.384c2.379,0.849 3.221,3.179 3.221,6.085c0,0.27 -0.004,4.13 -0.004,5.014c0,11.377 -5.996,11.597 -5.996,17.543c0,1.576 -0.143,3.502 -0.641,4.037c-0.628,0.675 -0.814,0.937 -2.28,0.937c-0.125,0 -1.979,0 -2.117,0c-2.962,0 -4.582,-2.913 -4.582,-2.913c0,0 -2.036,2.913 -4.03,2.913c-0.925,0 -6.688,0 -8.191,0c-0.364,0 -1.795,-0.206 -2.325,-1.289c-0.575,-1.175 0.209,-2.529 -0.539,-4.144c-0.842,-1.819 -5.754,-4.669 -8.113,-9.472c-3.237,-6.591 -6.588,-8.649 -6.645,-11.453c-0.07,-3.465 2.658,-4.561 4.516,-4.561c3.615,0 7.061,4.358 7.061,4.358c0,0 -2.935,-11.352 -3.273,-13.363c-0.714,-4.247 -0.209,-6.599 2.581,-7.579c3.565,-1.253 5.773,1.846 7.082,5.047c0.824,2.016 2.364,6.744 2.364,6.744c0,0 1.912,-1.496 3.942,-1.366c3.044,0.195 4.236,1.881 4.236,1.881c0,0 2.119,-1.931 5.241,-1.275c2.849,0.599 3.933,3.121 3.933,3.121c0,0 2.153,-1.124 4.559,-0.265z\"></path></g></g></svg>') 0 0, pointer";

  return (
    <>
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
    <style>
      {`
        body {
          cursor: ${customCursor};
        }
        button,
        .btn,
        a,
        [role="button"],
        input[type="button"],
        input[type="submit"],
        input[type="reset"],
        label,
        select {
          cursor: ${handCursor} !important;
        }
      `}
    </style>
    </>
  );
}
