import { me } from "../data";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-navy/80 py-4 backdrop-blur">
      <a href="#" className="font-heading text-xl font-bold">{me.name.split(" ")[0]}<span className="text-sand">.</span></a>
      <div className="flex gap-1 text-sm">
        {["Projects", "Skills", "About", "Interest", "Contact"].map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}
            className="rounded-full px-3 py-2 transition hover:bg-sand/15 hover:text-sand">{link}</a>
        ))}
      </div>
      <a href="/resume.pdf" className="rounded-full border border-white/15 px-5 py-2 text-sm">Resume</a>
    </nav>
  );
}