import { Code, Globe, Database, Cloud, Wand, GitBranch, Bot } from "lucide-react";
import { skills } from "../data";

const icons = [Code, Globe, Database, Cloud, Wand, GitBranch, Bot];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <h2 className="font-heading text-4xl font-extrabold md:text-5xl">Skills &amp; Technologies</h2>

      <div className="mt-12 grid gap-7 md:grid-cols-2">
        {Object.entries(skills).map(([group, items], i) => {
          const Icon = icons[i];
          return (
            <div key={group} className="rounded-3xl border border-white/10 bg-slate p-9 transition hover:-translate-y-1 hover:border-sand md:last:col-span-2">
              <h3 className="flex items-center gap-3 font-heading text-lg font-bold">
                <Icon className="size-6 text-sand" />
                {group}
              </h3>
              <ul className="mt-6 flex flex-wrap gap-3">
                {items.map((item) => (
                  <li key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}