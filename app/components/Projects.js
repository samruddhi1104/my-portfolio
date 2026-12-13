"use client";

import { useState } from "react";
import { projects } from "../data";

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="py-20">
      <h2 className="font-heading text-4xl font-extrabold">Featured projects</h2>

      <div className="mt-8 flex flex-col gap-3 md:h-96 md:flex-row">
        {projects.map((p, i) => {
          const open = i === active;
          return (
            <div key={p.name} onMouseEnter={() => setActive(i)}
              style={p.image ? { backgroundImage: `linear-gradient(#050507bb, #050507ee), url(${p.image})` } : undefined}
              className={`relative overflow-hidden rounded-3xl border bg-slate bg-cover bg-center transition-all duration-500 ${
                open ? "min-h-72 border-sand shadow-lg shadow-sand/30 md:flex-[6]" : "h-20 border-white/10 md:h-auto md:flex-1"}`}>
              {open ? (
                <div className="rise flex h-full flex-col justify-center p-8">
                  <h3 className="font-heading text-2xl font-bold">{p.name}</h3>
                  <p className="mt-3 text-white/70">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tools.split(", ").map((t) => (
                      <span key={t} className="rounded-full bg-sand/15 px-3 py-1 text-sm text-sand">{t}</span>
                    ))}
                  </div>
                  <a href={p.github} className="mt-6 w-fit rounded-full border border-white/20 px-5 py-2">View code</a>
                </div>
              ) : (
                <button onClick={() => setActive(i)} onFocus={() => setActive(i)}
                  className="absolute inset-0 cursor-pointer font-heading font-bold md:[writing-mode:vertical-rl]">
                  {p.name}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}