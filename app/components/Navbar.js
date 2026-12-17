"use client";

import { useEffect, useState } from "react";

const links = [["Home", "top"], ["Projects", "projects"], ["About", "about"], ["Skills", "skills"], ["Journey", "journey"], ["Contact", "contact"]];

export default function Navbar() {
  const [active, setActive] = useState("top");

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

  return (
    <nav id="top" className="sticky top-0 z-20 flex flex-wrap items-center justify-center gap-x-1 gap-y-1 bg-navy/80 py-4 text-sm backdrop-blur md:text-base">
      {links.map(([label, id]) => (
        <a key={id} href={id === "top" ? "#" : `#${id}`}
          className={`px-3 py-1 transition hover:text-white ${active === id ? "text-white" : "text-white/40"}`}>
          {label}
        </a>
      ))}
      <a href="/resume.pdf" className="ml-2 rounded-full border border-white/20 px-4 py-1 hover:border-sand">Resume</a>
    </nav>
  );
}