import { skills } from "../data";

export default function Marquee() {
  const items = Object.values(skills).flat();

  return (
    <div className="overflow-hidden border-y border-white/10 py-5">
      <div className="marquee">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="whitespace-nowrap pr-10 font-heading text-xl text-white/50">
            {item} <span className="text-sand">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}