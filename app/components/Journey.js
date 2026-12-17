import { journey, interests } from "../data";

export default function Journey() {
  return (
    <section id="journey" className="py-24">
      <h2 className="font-heading text-4xl font-extrabold md:text-5xl">My journey</h2>

      <ol className="relative ml-3 mt-12 border-l border-white/15">
        {journey.map((item) => (
          <li key={item.title} className="group relative mb-10 pl-8">
            <span className="absolute -left-[7px] top-2 size-3 rounded-full bg-sand shadow-[0_0_14px_#ef4444] transition group-hover:scale-150" />
            <p className="text-sm font-bold uppercase tracking-widest text-sand">{item.year}</p>
            <h3 className="mt-1 font-heading text-xl font-bold">{item.title}</h3>
            <p className="mt-2 max-w-xl text-white/60">{item.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-white/50">Beyond the code:</span>
        {interests.map((item) => (
          <span key={item.title} className="rounded-full border border-white/15 px-4 py-1.5 transition hover:border-sand hover:text-sand">
            {item.title}
          </span>
        ))}
      </div>
    </section>
  );
}