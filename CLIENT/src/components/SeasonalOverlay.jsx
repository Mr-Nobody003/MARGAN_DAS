import { useEffect, useRef, useState } from "react";
import Snowfall from "react-snowfall";

const createParticle = (w, h, type, colors, randomY = true) => {
  const color = colors[Math.floor(Math.random() * colors.length)];
  const base = {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -20,
    color,
    alpha: 0.4 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    sway: 0.3 + Math.random() * 0.9,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.03,
  };

  switch (type) {
    case "embers":
    case "sparkle":
      return {
        ...base,
        y: randomY ? Math.random() * h : h + 15,
        size: 1.5 + Math.random() * 2.8,
        vy: -(0.45 + Math.random() * 1.1),
        vx: (Math.random() - 0.5) * 0.45,
      };
    case "petals":
      return {
        ...base,
        size: 4 + Math.random() * 4.5,
        vy: 0.7 + Math.random() * 0.9,
        vx: 0.3 + Math.random() * 0.6,
      };
    case "halloween":
      return {
        ...base,
        isBat: Math.random() < 0.25,
        size: 2 + Math.random() * 3.5,
        vy: -(0.35 + Math.random() * 0.8),
        vx: (Math.random() - 0.5) * 0.8,
      };
    default:
      return { ...base, size: 2, vy: 1, vx: 0 };
  }
};

const drawBat = (ctx, x, y, size, flap) => {
  const w = size * 2.6;
  const h = size * 1.1;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x - w * 0.5, y - h * flap, x - w, y + h * 0.3);
  ctx.quadraticCurveTo(x - w * 0.45, y + h * 0.5, x, y + h * 0.25);
  ctx.quadraticCurveTo(x + w * 0.45, y + h * 0.5, x + w, y + h * 0.3);
  ctx.quadraticCurveTo(x + w * 0.5, y - h * flap, x, y);
  ctx.fill();
};

const SeasonalOverlay = ({ theme }) => {
  const canvasRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const particleCfg = theme?.particle;
    const canvas = canvasRef.current;
    if (!particleCfg || particleCfg.type === "snow" || !canvas || reducedMotion) {
      return;
    }

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = isMobile
      ? Math.round(particleCfg.count * 0.55)
      : particleCfg.count;

    let particles = Array.from({ length: count }, () =>
      createParticle(width, height, particleCfg.type, particleCfg.colors, true)
    );

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let rafId;
    let t = 0;

    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(t * p.sway + p.phase) * 0.35;
        p.y += p.vy;
        p.rot += p.rotSpeed;

        if (p.vy > 0 && p.y > height + 24) {
          particles[i] = createParticle(
            width,
            height,
            particleCfg.type,
            particleCfg.colors,
            false
          );
          continue;
        }
        if (p.vy < 0 && p.y < -24) {
          particles[i] = createParticle(
            width,
            height,
            particleCfg.type,
            particleCfg.colors,
            false
          );
          continue;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (particleCfg.type === "sparkle" || particleCfg.type === "embers") {
          const twinkle = 0.55 + 0.45 * Math.sin(t * 3.5 + p.phase);
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (particleCfg.type === "petals") {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (particleCfg.type === "halloween") {
          if (p.isBat) {
            const flap = 0.7 + Math.sin(t * 8 + p.phase) * 0.8;
            drawBat(ctx, p.x, p.y, p.size * 1.4, flap);
          } else {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [theme, isMobile, reducedMotion]);

  if (!theme) return null;

  const isSnowTheme = theme.particle?.type === "snow";

  return (
    <>
      {/* Subtle seasonal ambient tint */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 80% 10%, ${theme.ambientTop}, transparent 45%), radial-gradient(circle at 15% 85%, ${theme.ambientBottom}, transparent 45%)`,
        }}
        aria-hidden="true"
      />

      {/* Subtle Christmas festive string lights along very top edge */}
      {theme.festiveLights && (
        <div
          className="fixed top-0 left-0 right-0 flex justify-around px-3 sm:px-6 pointer-events-none z-[55]"
          aria-hidden="true"
        >
          {Array.from({ length: isMobile ? 8 : 18 }).map((_, idx) => {
            const color = theme.festiveLights[idx % theme.festiveLights.length];
            return (
              <span
                key={idx}
                className={`w-1.5 h-2 rounded-b-full opacity-80 ${isMobile ? "" : "animate-pulse"}`}
                style={{
                  backgroundColor: color,
                  boxShadow: isMobile ? "none" : `0 2px 10px ${color}`,
                  animationDelay: `${(idx % 5) * 0.35}s`,
                  animationDuration: "2.4s",
                }}
              />
            );
          })}
        </div>
      )}

      {/* react-snowfall for Christmas */}
      {isSnowTheme && !reducedMotion && (
        <div
          className="fixed inset-0 pointer-events-none z-[55]"
          aria-hidden="true"
        >
          <Snowfall
            color="#e0f2fe"
            snowflakeCount={isMobile ? 26 : 95}
            radius={[0.8, 3.0]}
            speed={[0.5, 1.8]}
            wind={[-0.4, 0.9]}
            style={{
              position: "fixed",
              width: "100vw",
              height: "100vh",
              pointerEvents: "none",
            }}
          />
        </div>
      )}

      {/* Custom Canvas for other seasonal particle themes */}
      {theme.particle && !isSnowTheme && !reducedMotion && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-[55]"
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default SeasonalOverlay;
