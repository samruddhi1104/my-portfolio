import { ChefHat, BookOpen, Mountain, PenTool } from "lucide-react";
import { interests } from "../data";

const icons = [ChefHat, BookOpen, Mountain, PenTool];

export default function Interests() {
  return (
    <section id="interests" className="py-24">
      <h2 className="font-heading text-4xl font-extrabold md:text-5xl">Beyond the code</h2>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((item, i) => {
          const Icon = icons[i];
          return (
            <div key={item.title} className="group rounded-3xl border border-white/10 bg-slate p-8 transition hover:-translate-y-2 hover:border-sand hover:shadow-lg hover:shadow-sand/20">
              <Icon className="size-10 text-sand transition group-hover:-rotate-12 group-hover:scale-125" />
              <h3 className="mt-6 font-heading text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-white/60">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}