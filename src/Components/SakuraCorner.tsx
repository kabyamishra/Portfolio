import sakuraImg from "../assets/sakura.gif";

export default function SakuraCorner() {
  return (
    <div className="sakura-top-right" aria-hidden="true">
      <img
        src={sakuraImg}
        alt="Sakura blossom"
        className="sakura-gif"
      />
    </div>
  );
}