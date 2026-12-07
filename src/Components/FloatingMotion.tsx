import { useEffect, useRef } from "react";
import flowerAnim from "../assets/flower-anim.mp4";

export function FloatingMotion() {
  const mediaRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updatePosition = () => {
      const el = mediaRef.current;
      if (!el) return;

      const scrollY = window.scrollY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const x = Math.min(Math.max(vw * 0.68 - scrollY * 0.12, 24), vw - 210);
      const y = Math.min(
        Math.max(vh * 0.18 + Math.sin(scrollY * 0.004) * 45, 80),
        vh - 210
      );
      const rot = Math.sin(scrollY * 0.003) * 8;

      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
      rafId = window.requestAnimationFrame(updatePosition);
    };

    rafId = window.requestAnimationFrame(updatePosition);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="bee-layer" aria-hidden="true">
      <video
        ref={mediaRef}
        className="bee-artwork"
        src={flowerAnim}
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
}