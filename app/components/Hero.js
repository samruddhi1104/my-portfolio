import Image from "next/image";
import Typing from "./Typing";
import { me } from "../data";

export default function Hero() {
  const [first, ...rest] = me.name.split(" ");
  const button = "rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold transition hover:border-sand lg:px-7 lg:py-3 lg:text-base";

  return (
    <section className="relative flex flex-col justify-center gap-8 py-10 lg:h-[calc(100vh-80px)] lg:min-h-[640px] lg:flex-row lg:items-center lg:justify-between lg:py-0">
      <p aria-hidden="true" className="absolute inset-x-0 bottom-4 text-center font-heading text-[15vw] font-extrabold uppercase text-white/10 lg:bottom-auto lg:top-[8%] lg:text-[8rem] lg:text-white/5">
         Portfolio
      </p>
      
      <div className="rise relative z-10 max-w-md">
        <p className="flex items-center gap-2 text-sm uppercase tracking-widest text-white/60">
          <span className="size-2 animate-pulse rounded-full bg-sand" /> Open to internships
        </p>
        <p className="mt-6 text-2xl text-white/70 lg:text-3xl">Hello, I&apos;m</p>
        <h1 className="mt-1 font-heading text-5xl font-extrabold text-sand lg:text-7xl">{first}</h1>
        <p className="font-heading text-4xl font-extrabold lg:text-5xl">
           {rest.join(" ")}
        </p>
        {/* <p className="font-heading text-4xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_white] lg:text-5xl">
          {rest.join(" ")}
        </p> */}
        <Typing />
        <p className="mt-4 leading-7 text-white/60">{me.pitch}</p>
        <div className="mt-7 flex flex-wrap gap-4">
          <a href="/resume.pdf" className={`${button} bg-sand text-white`}>View resume</a>
          <a href="#projects" className={button}>View projects</a>
        </div>
      </div>

      <div className="rise pointer-events-none relative lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-center">
        <Image src="/hands.jpg" alt="" width={736} height={415} priority
          className="mx-auto w-full max-w-md opacity-80 mix-blend-screen invert [mask-image:radial-gradient(closest-side,black_55%,transparent)] lg:max-w-xl" />
      </div>

      <div className="rise relative z-10 lg:text-right">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-sand">Full-stack</p>
        <p className="mt-2 font-heading text-5xl font-extrabold uppercase leading-[0.95] lg:text-6xl">
          Web<br />Developer
        </p>
        <div className="mt-5 flex flex-wrap gap-2 lg:justify-end">
          {["Web apps", "AI features", "Clean UI"].map((tag) => (
            <span key={tag} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/60">{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
}



// // import Image from "next/image";
// import Typing from "./Typing";
// import { me } from "../data";

// export default function Hero() {
//   const [first, ...rest] = me.name.split(" ");
//   const button = "rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold transition hover:border-sand lg:px-7 lg:py-3 lg:text-base";

//   return (
//     <section className="relative flex flex-col justify-center gap-6 py-10 lg:h-[calc(100vh-80px)] lg:min-h-[640px] lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-0">
//       <p aria-hidden="true" className="absolute inset-x-0 top-[22%] text-center font-heading text-[11vw] font-extrabold uppercase text-white/5 lg:text-[8rem]">
//         {first}
//       </p>

//       <div className="rise relative z-10 max-w-md">
//         <p className="text-3xl font-semibold lg:text-5xl">Hello, I&apos;m</p>
//         <h1 className="mt-2 font-heading text-5xl font-extrabold text-sand lg:text-7xl">{first}</h1>
//         <p className="mt-2 font-heading text-4xl font-bold">{rest.join(" ")}</p>
//         <Typing />
//         <p className="mt-4 leading-7 text-white/60">{me.pitch}</p>
//         <div className="mt-7 flex flex-wrap gap-4">
//           <a href="/resume.pdf" className={button}>View resume</a>
//           <a href="#projects" className={button}>View projects</a>
//         </div>
//       </div>

//       <div className="rise pointer-events-none relative flex justify-center py-6 lg:absolute lg:inset-0 lg:items-center lg:py-0">
//   <div className="relative size-64 lg:size-[26rem]">
//     <div className="orb absolute inset-[22%]" />
//     <div className="orbit absolute inset-0">
//       {["React", "Next.js", "Node.js", "AI", "MongoDB", "Tailwind"].map((tech, i) => {
//         const angle = (i * 60 * Math.PI) / 180;
//         return (
//           <span key={tech} className="absolute -translate-x-1/2 -translate-y-1/2"
//             style={{ left: `${50 + 46 * Math.sin(angle)}%`, top: `${50 - 46 * Math.cos(angle)}%` }}>
//             <span className="orbit-chip block rounded-full border border-white/20 bg-navy/80 px-4 py-1.5 text-sm backdrop-blur">
//               {tech}
//             </span>
//           </span>
//         );
//       })}
//     </div>
//   </div>
// </div>

// //       {/* <div className="rise relative flex justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[82%]">
// //         <div className="absolute top-0 hidden aspect-square h-full max-w-full rounded-full bg-sand/25 blur-3xl lg:block" />
// //         <Image src="/cutout.png" alt={me.name} width={900} height={950} priority
// //           className="relative h-auto w-full max-w-xs opacity-85 [mask-image:linear-gradient(black_55%,transparent_98%)] lg:h-full lg:w-auto lg:max-w-none" />
// //       </div> */}

// //       <div className="rise relative z-10 text-center font-heading uppercase lg:translate-y-20 lg:text-right">
// //         <p className="text-3xl font-bold tracking-wider text-sand">Full-stack</p>
// //         <p className="mt-3 text-5xl font-extrabold leading-tight lg:text-6xl">Web<br />Developer</p>
// //       </div>
// //     </section>
// //   );
// // }




// // import Image from "next/image";
// // import { me } from "../data";

// // export default function Hero() {
// //   const [first, ...rest] = me.name.split(" ");
// //   const button = "rounded-full border border-white/15 px-8 py-4 font-semibold transition hover:border-sand";

// //   return (
// //     <section className="relative flex flex-col justify-center gap-10 overflow-hidden py-10 lg:h-[calc(100vh-80px)] lg:min-h-[620px] lg:flex-row lg:items-center lg:justify-between lg:py-0">
// //       <p aria-hidden="true" className="absolute inset-x-0 top-[12%] text-center font-heading text-[12vw] font-extrabold uppercase text-white/5 lg:text-[9rem]">
// //         {first}
// //       </p>

// //       <div className="rise relative z-10 max-w-md">
// //         <p className="text-4xl font-semibold lg:text-5xl">Hello, I&apos;m</p>
// //         <h1 className="mt-3 font-heading text-5xl font-extrabold text-sand drop-shadow-[0_0_25px_#9b7bff66] lg:text-7xl">{first}</h1>
// //         <p className="mt-4 font-heading text-4xl font-bold lg:text-5xl">{rest.join(" ")}</p>
// //         <p className="mt-8 leading-8 text-white/60">{me.pitch}</p>
// //         <div className="mt-10 flex flex-wrap gap-5">
// //           <a href="/resume.pdf" className={button}>View resume</a>
// //           <a href="#projects" className={button}>View projects</a>
// //         </div>
// //       </div>

// //       <div className="rise relative flex justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[82%]">
// //         <div className="absolute top-0 aspect-square h-full max-w-full rounded-full bg-sand/25 blur-3xl" />
// //         <Image src="/cutout.png" alt={me.name} width={900} height={950} priority id="hero-photo"
// //           className="relative h-auto w-full max-w-md opacity-85 [mask-image:linear-gradient(black_55%,transparent_98%)] lg:h-full lg:w-auto lg:max-w-none" />
// //       </div>

// //       <div className="rise relative z-10 text-center font-heading uppercase lg:translate-y-24 lg:text-right">
// //         <p className="text-3xl font-bold tracking-wider text-sand">Full-stack</p>
// //         <p className="mt-3 text-5xl font-extrabold leading-tight lg:text-6xl">Web<br />Developer</p>
// //       </div>

// //       <a href="#projects" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce text-xs uppercase tracking-widest text-white/60 lg:block">
// //         Scroll down
// //       </a>
// //     </section>
// //   );
// // }