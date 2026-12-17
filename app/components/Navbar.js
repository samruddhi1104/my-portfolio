"use client";

import { useEffect, useState } from "react";
import { me } from "../data";

const links = [["Home", "top"], ["Projects", "projects"], ["About", "about"], ["Skills", "skills"], ["Journey", "journey"], ["Contact", "contact"]];

export default function Navbar() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.slice(1).forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const top = () => window.scrollY < 300 && setActive("top");
    window.addEventListener("scroll", top);
    return () => { observer.disconnect(); window.removeEventListener("scroll", top); };
  }, []);

  const link = (id) =>
    `px-3 py-2 transition hover:text-white ${active === id ? "text-white" : "text-white/50"}`;

  return (
    <nav id="top" className="sticky top-0 z-20 bg-navy/90 backdrop-blur">
      <div className="flex items-center justify-between py-4">
        <a href="#" className="font-heading text-xl font-bold">
          {me.name.split(" ")[0]}<span className="text-sand">.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={id === "top" ? "#" : `#${id}`} className={link(id)}>{label}</a>
          ))}
          <a href="/resume.pdf" className="ml-2 rounded-full border border-white/20 px-4 py-1.5 hover:border-sand">Resume</a>
        </div>

        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
          className="flex size-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-white/20 md:hidden">
          <span className={`h-0.5 w-5 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="flex flex-col border-t border-white/10 pb-4 md:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={id === "top" ? "#" : `#${id}`} onClick={() => setOpen(false)}
              className={`${link(id)} text-lg`}>{label}</a>
          ))}
          <a href="/resume.pdf" onClick={() => setOpen(false)}
            className="mt-3 w-fit rounded-full bg-sand px-6 py-2 font-semibold text-white">Resume</a>
        </div>
      )}
    </nav>
  );
}



// "use client";

// import { useEffect, useState } from "react";

// const links = [["Home", "top"], ["Projects", "projects"], ["About", "about"], ["Skills", "skills"], ["Journey", "journey"], ["Contact", "contact"]];

// export default function Navbar() {
//   const [active, setActive] = useState("top");

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
//       { rootMargin: "-45% 0px -50% 0px" }
//     );
//     links.slice(1).forEach(([, id]) => {
//       const el = document.getElementById(id);
//       if (el) observer.observe(el);
//     });
//     const top = () => window.scrollY < 300 && setActive("top");
//     window.addEventListener("scroll", top);
//     return () => { observer.disconnect(); window.removeEventListener("scroll", top); };
//   }, []);

//   return (
//     <nav id="top" className="sticky top-0 z-20 flex flex-wrap items-center justify-center gap-x-1 gap-y-1 bg-navy/80 py-4 text-sm backdrop-blur md:text-base">
//       {links.map(([label, id]) => (
//         <a key={id} href={id === "top" ? "#" : `#${id}`}
//           className={`px-3 py-1 transition hover:text-white ${active === id ? "text-white" : "text-white/40"}`}>
//           {label}
//         </a>
//       ))}
//       <a href="/resume.pdf" className="ml-2 rounded-full border border-white/20 px-4 py-1 hover:border-sand">Resume</a>
//     </nav>
//   );
// }