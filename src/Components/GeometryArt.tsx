import { useEffect, useRef } from "react";
import beeImage from "../assets/bee-sketch.png";

export default function GeometryArt() {
  const beeRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const bee = beeRef.current;
    if (!bee) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let startTime = 0;
    let smoothFast = 0;
    let smoothPage = 0;
    let heroCenterX = window.innerWidth * 0.5;
    let heroCenterY = 230;
    let prevX = heroCenterX;
    let prevY = heroCenterY;

    const measureHero = () => {
      const heroArt = document.querySelector<HTMLElement>(".hero-art");
      if (heroArt) {
        const rect = heroArt.getBoundingClientRect();
        heroCenterX = rect.left + rect.width * 0.5;
        heroCenterY = rect.top + window.scrollY + rect.height * 0.5;
      } else {
        const isMobile = window.innerWidth <= 760;
        heroCenterX = window.innerWidth * 0.5;
        heroCenterY = isMobile ? 176 : 248;
      }
    };

    measureHero();
    prevX = heroCenterX;
    prevY = heroCenterY;

    const handleResize = () => {
      measureHero();
    };

    window.addEventListener("resize", handleResize);

    const animate = (time: number) => {
      if (!startTime) startTime = time;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w <= 760;
      const scrollY = Math.max(0, window.scrollY);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - h
      );

      const fastTarget = Math.min(1, scrollY / (isMobile ? 180 : 260));
      const pageTarget = Math.min(1, scrollY / maxScroll);

      smoothFast += (fastTarget - smoothFast) * 0.14;
      smoothPage += (pageTarget - smoothPage) * 0.1;

      const t = (time - startTime) * 0.001;
      const reduced = motionQuery.matches;

      const startX = heroCenterX;
      const startY = Math.max(115, Math.min(heroCenterY, h * 0.55));

      const rightLaneX = isMobile
        ? w - 34
        : w - Math.min(86, Math.max(48, w * 0.055));

      const endY = h - (isMobile ? 64 : 78);

      const laneBlend = Math.pow(smoothFast, 0.85);
      const baseX = startX + (rightLaneX - startX) * laneBlend;
      const baseY =
        startY +
        (Math.max(105, h * 0.22) - startY) * laneBlend +
        (endY - Math.max(105, h * 0.22)) * smoothPage;

      const landProgress = Math.max(0, Math.min(1, (smoothPage - 0.82) / 0.18));
      const landEase = landProgress * landProgress * (3 - 2 * landProgress);
      const flightFactor = 1 - landEase;

      const swayX =
        -Math.sin(smoothPage * Math.PI * 2.5) *
        (isMobile ? 8 : 24) *
        smoothFast *
        flightFactor;
      const swayY =
        Math.sin(smoothPage * Math.PI * 3) *
        (isMobile ? 12 : 22) *
        smoothFast *
        flightFactor;

      const hoverAmp = reduced ? 0 : (1 - smoothFast * 0.65) * flightFactor;
      const hoverX =
        (Math.sin(t * 2.2) * (isMobile ? 6 : 11) +
          Math.cos(t * 4.4) * 2.5) *
        hoverAmp;
      const hoverY =
        (Math.sin(t * 3.8) * (isMobile ? 6 : 9) +
          Math.sin(t * 7.6) * 2) *
        hoverAmp;

      const padX = isMobile ? 26 : 42;
      let targetX = Math.max(
        padX,
        Math.min(w - padX, baseX + swayX + hoverX)
      );
      let targetY = Math.max(82, Math.min(h - 38, baseY + swayY + hoverY));

      const landingSpot = document.querySelector<HTMLElement>(
        "[data-bee-landing]"
      );
      if (landingSpot && landEase > 0.001) {
        const rect = landingSpot.getBoundingClientRect();
        const landX = rect.left + rect.width * 0.5;
        const landY = rect.top + rect.height * 0.5;
        const restBob = reduced ? 0 : Math.sin(t * 2.4) * 1.4 * landEase;

        targetX = targetX + (landX - targetX) * landEase;
        targetY = targetY + (landY + restBob - targetY) * landEase;
      }

      const x = Math.max(20, Math.min(w - 20, targetX));
      const y = Math.max(82, Math.min(h - 16, targetY));

      const vx = x - prevX;
      const vy = y - prevY;
      prevX = x;
      prevY = y;

      const bankTilt =
        Math.max(-20, Math.min(20, vx * 1.5 + vy * 0.45)) * flightFactor;
      const hoverTilt = reduced
        ? 0
        : (Math.sin(t * 3.1) * 4.5 + Math.cos(t * 6.2) * 1.8) * hoverAmp;
      const sitTilt = -6 * landEase;
      const rotation = bankTilt + hoverTilt + sitTilt;

      const minScrollScale = isMobile ? 0.34 : 0.36;
      const finalScale = isMobile ? 0.28 : 0.3;
      const fastShrink = 1 - (1 - minScrollScale) * smoothFast;
      const endShrink = (minScrollScale - finalScale) * smoothPage * smoothFast;
      const baseScale = fastShrink - endShrink;

      const wingFlutter = reduced
        ? 0
        : Math.sin(t * 16) * 0.016 * (hoverAmp + landEase * 0.15);
      const scaleX = baseScale * (1 + wingFlutter);
      const scaleY = baseScale * (1 - wingFlutter);

      bee.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
        2
      )}px, 0) translate(-50%, -50%) rotate(${rotation.toFixed(
        2
      )}deg) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="bee-layer" aria-hidden="true">
      <img
        ref={beeRef}
        className="bee-artwork"
        src={beeImage}
        alt=""
        draggable={false}
      />
    </div>
  );
}