import heroTransparent from "../assets/hero-transparent.webm";

export default function FloatingMotion() {
  return (
    <div className="hero-motion-wrap" aria-hidden="true">
      <video
        className="hero-motion-video"
        src={heroTransparent}
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
}