import Image from "next/image";
import { me } from "../data";

export default function Hero() {
  const [first, ...rest] = me.name.split(" ");
  const button = "rounded-full border border-white/15 px-8 py-4 font-semibold transition hover:border-sand";

  return (
    <section className="relative flex flex-col justify-center gap-10 overflow-hidden py-10 lg:h-[calc(100vh-80px)] lg:min-h-[620px] lg:flex-row lg:items-center lg:justify-between lg:py-0">
      <p aria-hidden="true" className="absolute inset-x-0 top-[12%] text-center font-heading text-[12vw] font-extrabold uppercase text-white/5 lg:text-[9rem]">
        {first}
      </p>

      <div className="rise relative z-10 max-w-md">
        <p className="text-4xl font-semibold lg:text-5xl">Hello, I&apos;m</p>
        <h1 className="mt-3 font-heading text-5xl font-extrabold text-sand drop-shadow-[0_0_25px_#9b7bff66] lg:text-7xl">{first}</h1>
        <p className="mt-4 font-heading text-4xl font-bold lg:text-5xl">{rest.join(" ")}</p>
        <p className="mt-8 leading-8 text-white/60">{me.pitch}</p>
        <div className="mt-10 flex flex-wrap gap-5">
          <a href="/resume.pdf" className={button}>View resume</a>
          <a href="#projects" className={button}>View projects</a>
        </div>
      </div>

      <div className="rise relative flex justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[82%]">
        <div className="absolute top-0 aspect-square h-full max-w-full rounded-full bg-sand/25 blur-3xl" />
        <Image src="/cutout.png" alt={me.name} width={900} height={950} priority id="hero-photo"
          className="relative h-auto w-full max-w-md opacity-85 [mask-image:linear-gradient(black_55%,transparent_98%)] lg:h-full lg:w-auto lg:max-w-none" />
      </div>

      <div className="rise relative z-10 text-center font-heading uppercase lg:translate-y-24 lg:text-right">
        <p className="text-3xl font-bold tracking-wider text-sand">Full-stack</p>
        <p className="mt-3 text-5xl font-extrabold leading-tight lg:text-6xl">Web<br />Developer</p>
      </div>

      <a href="#projects" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce text-xs uppercase tracking-widest text-white/60 lg:block">
        Scroll down
      </a>
    </section>
  );
}