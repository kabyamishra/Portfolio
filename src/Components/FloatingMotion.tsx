import flowerAnim from "../assets/flower-anim.mp4";

export default function FloatingMotion() {
  return (
    <div className="hero-motion-wrap" aria-hidden="true">
      <video
        className="hero-motion-video"
        src={flowerAnim}
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
}